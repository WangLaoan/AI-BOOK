# Chapter 3: The Process API — fork, exec, and wait


At the end of Chapter 2 we had a precise definition of what a process is, but we did not yet have a way to *make one*. In a living operating system, processes are created all the time: every time you open a terminal, every time that terminal runs a command, every time a web browser opens a helper for a sandboxed PDF, every time `make` compiles a source file, a new process comes into existence. How? Who asks the kernel? What does the API look like?


There are only two interesting traditions. Windows offers a single function, `CreateProcess`, which takes about a dozen parameters and does everything — allocate a PCB, load a program, set up handles, launch. Unix offers two very small functions that together do the same work: `fork()`, which duplicates the current process, and `exec()`, which replaces the current process's program with a different one. `fork()` by itself does not run a new program; `exec()` by itself does not make a new process. You need both.


At first the Unix design looks bizarre. Why create an identical copy of the current process only to immediately throw away its program text and replace it with something else? The answer is a beautiful bit of engineering: the gap between `fork()` and `exec()` is the only place where the shell can reach in and configure the child process before the new program starts running. That configuration is what makes pipes, redirection, and every piece of environmental fine-tuning in Unix possible. Keep reading — by the end of this chapter, you will agree that "fork then exec" is the better design.


## 3.1 The Problem Before the Solution


Imagine we had no process API. A terminal wants to run `ls /home`. What must it do?


It must somehow ask the kernel: *please create a new process, load `/bin/ls` into it, set its first argument to `/home`, set its standard output to my pipe's write end, set its working directory to the same as mine, inherit all of my environment variables except `PATH`, and begin execution*.


A single kernel call to do all of that would need every parameter at once: program path, argument vector, environment, open files to inherit, ignored signals, starting working directory, user and group IDs, ulimits, cgroup, namespaces, and more. `CreateProcess` on Windows has indeed grown to roughly this shape — about a dozen parameters, and even those are insufficient, so there are about five different `CreateProcess` variants (`CreateProcessAsUser`, `CreateProcessWithLogonW`, `CreateProcessWithTokenW`, ...). Every time someone wants to add a new piece of per-process state, the kernel API must grow.


Unix answered the same problem very differently. It split the creation of a process from the loading of a program. `fork()` duplicates the current process — no new state to specify, because the child inherits exactly the parent's state. Then the child, running in user space, configures whatever it wants before finally calling `exec()` to load the new program. Every piece of process configuration happens in *user code* between `fork` and `exec`, not through a growing parameter list to the kernel.


We will see over this chapter why that split is so good. First, the primitives.


## 3.2 fork()


```
#include &#x3C;unistd.h>
pid_t fork(void);
```


`fork()` creates a new process that is a copy of the calling process. Both processes — the **parent** (which called `fork`) and the **child** (the newly created one) — continue running after the call. Both see the call return. The parent sees a positive integer, the PID of the new child. The child sees `0`. On error, only the parent sees `-1` and no child was created.


Consider:


```
#include &#x3C;stdio.h>
#include &#x3C;unistd.h>

int main(void) {
    printf("Hello\n");
    pid_t rc = fork();
    if (rc &#x3C; 0) {
        fprintf(stderr, "fork failed\n");
        return 1;
    } else if (rc == 0) {
        printf("child: my PID is %d\n", (int)getpid());
    } else {
        printf("parent: I created child with PID %d\n", (int)rc);
    }
    return 0;
}
```


What happens when you run this? First the parent prints `Hello`. Then `fork()` returns, and suddenly there are *two* processes continuing from that line. One process sees `rc = 0` (it is the child); the other sees `rc = some positive integer` (it is the parent). Each takes a different branch of the `if`. The order in which the two prints appear is *not defined*. Both outcomes are correct:


```
Hello
parent: I created child with PID 42901
child: my PID is 42901
```


or


```
Hello
child: my PID is 42901
parent: I created child with PID 42901
```


The scheduler (Chapter 5) decides which process runs first; the writer of the program must not assume either order.


### Why does the child see the same code, the same variables, the same open files?


Because `fork()` duplicates everything. The child gets:


- A copy of the parent's address space — same text, same data, same heap contents, same stack contents. In Chapter 14 we will learn this is done lazily via **copy-on-write** to avoid the expense of literally copying every byte, but conceptually the child has its own independent memory.
- A copy of the parent's register state, *including* the program counter that points at the instruction *after* the `fork()` call. That is why both processes continue executing at the same place.
- A copy of the parent's file descriptor table. If the parent had `fd 3` pointing to `/tmp/foo.txt` at offset 1024, the child also has `fd 3` pointing to the same file. Critically — for reasons we will exploit in Section 3.5 — these two descriptors **share the underlying open-file structure** (on Linux, `struct file`), including the file position. If the child reads 512 bytes, the position advances to 1536 *in both parent and child*.
- A copy of the parent's environment variables, working directory, signal handlers, and other per-process state.


The only thing the parent and child differ on is the PID (they have distinct ones) and the return value of `fork()`. Every other bit of their state is, at the moment of fork, identical.


### Common Misconception


> *After `fork()`, the parent and child share their memory; a write by one is seen by the other.*


No. They share their *initial contents* — the child starts with the same values — but the memory is *private* from that point on. If the parent modifies a variable, the child does not see the change, and vice versa. Internally, the kernel uses copy-on-write tricks to delay the actual copy until a write occurs (Chapter 14), but from the user program's perspective, the two processes have independent memory.


The one exception is file descriptors. Those genuinely are shared: if parent and child both have the same fd and both read from it, they consume the same bytes from the same position. This matters. Section 3.5 will walk through the consequences.


## 3.3 exec()


```
#include &#x3C;unistd.h>
int execv(const char *path, char *const argv[]);
int execvp(const char *file, char *const argv[]);
int execve(const char *path, char *const argv[], char *const envp[]);
// ... and four more variants ...
```


`exec()` does not create a new process. It *replaces* the program text in the current process with a new program loaded from disk. The memory layout is thrown away (text, data, heap, stack — all reset). A fresh stack is set up, arguments and environment are placed on it, and execution begins at the new program's entry point.


Here is the key sentence: **after a successful `exec()`, nothing of the old program remains.** The PID is the same. The PCB is the same. The file descriptor table (mostly — see Section 3.5) is the same. But the code that is running is different, and the memory the code operates on is different. It is as if the process went to sleep, had its entire body replaced with a new program, and woke up.


A successful `exec()` does not return; execution has moved to the new program. If `exec()` returns, the exec failed (bad path, no permission, out of memory, etc.) and the old program continues.


```
char *args[] = { "/bin/ls", "-l", "/home", NULL };
execv(args[0], args);
// We get here ONLY if exec failed.
fprintf(stderr, "exec failed: %s\n", strerror(errno));
exit(1);
```


There are seven variants of `exec` in the standard C library — `execv`, `execvp`, `execl`, `execlp`, `execvpe`, `execle`, `execve` — differing in how they take arguments (list vs array, with or without environment, with or without PATH search). They all call the same underlying system call (`execve` on Linux). The variety is pure convenience; pick the one that matches how you want to pass arguments.


## 3.4 wait()


```
#include &#x3C;sys/wait.h>
pid_t wait(int *status);
pid_t waitpid(pid_t pid, int *status, int options);
```


A process that has forked a child usually wants to know when the child finishes. `wait()` blocks the caller until any child terminates, and returns that child's PID. The exit status — what the child passed to `exit()` — is written into the pointer argument. `waitpid()` is a more specific version that waits for a particular child and allows options (e.g., "don't block if no child is ready").


Why must the parent call `wait()`? Recall the *zombie* state from Chapter 2. When a child terminates, its PCB is not freed immediately — the exit status is kept alive until the parent collects it. `wait()` is the collection. A parent that never calls `wait()` leaves zombie PCBs accumulating, slowly eating kernel memory until the system runs out of PIDs.


The shell is the canonical user of `wait()`. When you type `ls`, the shell forks, the child execs `ls`, and the shell calls `wait()` — blocking until `ls` finishes. The shell then prints the next prompt. Without the `wait()`, the shell would print the prompt immediately, and the output from `ls` would scroll past mixed with your next command.


## 3.5 Why fork-then-exec Is a Brilliant Design


Now we can answer the opening question. Why doesn't Unix just have `fork_and_exec(program, args, ...)`? Why split them?


Because the gap between `fork()` and `exec()` is the perfect place to configure the child. In that gap, the child is still running its own user code (copied from the parent), but it has not yet become the new program. Anything it does in that window — changing its working directory, redirecting its file descriptors, masking signals, setting its environment, dropping privileges, joining a cgroup — will be inherited by the new program the moment `exec()` succeeds.


Let us make this concrete with the single most important example: **output redirection**.


### Redirecting stdout to a file


Suppose you type `ls > output.txt` at a shell. The shell wants to run `ls`, but with `ls`'s standard output (file descriptor 1) pointing to `output.txt` instead of the terminal. How?


With `fork_and_exec`, you would need a parameter: "please set file descriptor 1 in the new process to open(output.txt)." This is one of many possible configurations. Every possible piece of per-process state would become a parameter.


With fork-then-exec, the shell does this:


```
pid_t rc = fork();
if (rc == 0) {
    // Child. Reconfigure stdout before exec'ing.
    close(STDOUT_FILENO);              // close fd 1
    open("output.txt", O_CREAT | O_WRONLY | O_TRUNC, 0644);
    // open() returns the lowest unused fd — which is 1, since we just closed it.
    // Now fd 1 points to output.txt.

    char *args[] = { "/bin/ls", NULL };
    execv(args[0], args);
    exit(1);                           // only reached on exec failure
} else {
    // Parent. Wait for child.
    wait(NULL);
}
```


The child, still running shell code, closes its standard output and then opens `output.txt`. Because `open()` returns the lowest available descriptor, and 1 was just freed, the newly opened file takes fd 1. Then the child `exec`s `ls`. The new program `ls` inherits a file descriptor table where fd 1 is `output.txt`. When `ls` writes to stdout, it writes to the file. `ls` has no idea this is happening — it thinks stdout is just stdout.


Now the elegance. *Any* configuration can be done this way. Want to redirect stderr too? Close fd 2, open another file. Want to pipe to another program? Create a pipe, dup its read end onto fd 0 in one child, dup its write end onto fd 1 in another, fork and exec each child. Want to drop privileges before running a user command? `setuid()` before `exec()`. Want to run the child in a different directory? `chdir()` before `exec()`. Every one of these is done by user-level code in the child between `fork()` and `exec()`. The kernel does not need to know about any of them. The `fork()` and `exec()` kernel calls are each tiny — `fork()` duplicates state, `exec()` loads a program — and all the complexity is composed by the user.


This is the design's triumph: a near-infinite space of "how I want the new process to start" configurations is expressible in ordinary user code between two small kernel calls. Windows, by comparison, keeps adding `CreateProcess*` variants and keeps adding fields to them, because user code cannot configure a process that does not yet exist. The Unix design makes the process exist first (as a copy of the shell), then lets user code configure it, then replaces its program.


### Pipes


A pipe (`|` in the shell) is the most-cited example. `cmd1 | cmd2` wants `cmd1`'s stdout to be `cmd2`'s stdin. Here is the shell's logic, in sketch form:


1. Create a pipe: `int fds[2]; pipe(fds);`. Now `fds[0]` is the read end and `fds[1]` is the write end.
2. Fork a child for `cmd1`. In that child: close `fds[0]` (we do not read from this end), dup2 `fds[1]` onto stdout (fd 1), close the original `fds[1]`, and exec `cmd1`. `cmd1` now writes its output into the pipe.
3. Fork another child for `cmd2`. In that child: close `fds[1]` (we do not write to this end), dup2 `fds[0]` onto stdin (fd 0), close the original `fds[0]`, and exec `cmd2`. `cmd2` now reads its input from the pipe.
4. In the parent shell: close both `fds[0]` and `fds[1]` (the shell does not use either end itself). Call `wait()` twice to reap both children.


At no point did the kernel know what "a pipeline" is. The pipe is a kernel object; the fork/exec/close dance is user code that arranges for two programs to share it. Composing more pipes — `cmd1 | cmd2 | cmd3` — just repeats the pattern. This is how `|` has worked in every Unix shell since 1972.


## 3.6 A Shell Is Just a fork/exec/wait Loop


Now we can sketch a minimal Unix shell:


```
while (1) {
    printf("$ ");
    char *line = read_a_line();
    if (line == NULL) break;                // EOF
    char **argv = parse_arguments(line);

    pid_t rc = fork();
    if (rc &#x3C; 0) { perror("fork"); continue; }
    if (rc == 0) {
        // Child: apply any redirections parsed from the line, then exec.
        apply_redirections(argv);
        execvp(argv[0], argv);
        perror("execvp");
        exit(1);
    } else {
        // Parent: wait for child to finish.
        int status;
        waitpid(rc, &#x26;status, 0);
    }
}
```


That's a shell. Complete, functional. All of `bash`, `zsh`, `fish`, `sh` is this loop, wrapped in syntactic niceties (globbing, history, tab completion, variables, control flow) and richer redirection logic. The core is fork, exec, wait. Every time you type a command, this loop runs.


There is something almost poetic about the fact that the two simplest primitives compose into every program-launching mechanism in the operating system.


## 3.7 Zombies and Orphans


A child process always ends in one of two ways: it either exits with a status, or it is terminated by a signal. In either case, its PCB hangs around in the **zombie** state until the parent calls `wait()` (or its more specific cousin `waitpid()`). The parent reads the exit status, the kernel frees the PCB. End of child.


What if the parent dies before the child does? The child is now an **orphan** — it still has a PID, still runs, but has no one to report its exit status to when it eventually dies. Unix handles this by reassigning orphaned children to `init` (PID 1, or on modern Linux systems, a subreaper process). `init` calls `wait()` in a loop, perpetually. Any orphaned child is eventually reaped by `init`, so orphans do not become permanent zombies.


What if the parent stays alive but never calls `wait()`? The child becomes a zombie and stays one. The PCB is not freed. The process table slowly fills with zombie entries. Eventually the system runs out of PIDs (there is a maximum — on Linux, tunable, commonly 32,768 or higher). A long-running server that forks children without waiting is a classic bug.


The two signal-handling idioms for avoiding zombies are:


- Install a SIGCHLD handler that calls `waitpid(-1, ..., WNOHANG)` in a loop until it returns `0`. The kernel delivers SIGCHLD every time a child terminates; the handler reaps all available zombies.
- Set SIGCHLD to SIG_IGN (with the Linux-specific `SA_NOCLDWAIT` flag). This tells the kernel: do not turn exiting children into zombies; just let them go.


Either works. The first is more portable and more explicit. The second is a nice shortcut on Linux.


## 3.8 The System Call Boundary


Stepping back: `fork`, `exec`, and `wait` are **system calls**. They are not ordinary function calls. When user code invokes them, a specific instruction (`syscall` on x86-64; `int 0x80` on older x86; `svc` on ARM) traps into the kernel. The kernel examines the call, does its privileged work, and returns.


We will not yet trace the mechanical details of the trap — Chapter 4 is devoted to it. For this chapter, the picture to carry is: `fork()` is a small user-library wrapper around a syscall instruction that signals the kernel, asks it to create a new process, and returns with either `0` (in the child) or the child's PID (in the parent). Everything else (argument parsing, error handling, manipulating file descriptors) is done in kernel mode where the required operations are privileged (allocating a PCB, duplicating page tables, touching the scheduler queue).


The syscall is also where the user/kernel mode switch from Chapter 1 happens. Before the syscall: user mode, restricted. During the syscall: kernel mode, unrestricted. After: user mode, restricted again. The mode flip is *the* reason system calls are expensive (hundreds to thousands of cycles, because the CPU must save and restore a lot of state and also flush security predictors). That cost is why, in high-performance code, we avoid making unnecessary syscalls, and why `fork()` in particular is one of the more expensive syscalls (it has to duplicate everything).


## 3.9 Common Pitfalls


A few mistakes are so common they deserve a catalog.


**Race between child exit and parent wait.** If the parent does some work before `wait()`, the child may exit in the meantime and sit as a zombie. That is fine — `wait()` will reap it regardless of whether the child has already exited. But a parent that exits without waiting leaks a zombie.


**Assuming a fork order.** After `fork()`, either the parent or the child may run first. Code that depends on one or the other running first is broken; the scheduler's choice is not your choice.


**Forgetting that fds are shared.** If parent forks a child and both read from the same file descriptor, they advance the same position. Some bytes go to the parent, some to the child, and neither gets the whole file. This is usually a bug, but in producer-consumer patterns (parent writes to a pipe, child reads from it), it is the whole point.


**Forgetting to close pipe ends.** In the pipeline example, the shell must close both ends of the pipe *in itself* after forking, because a pipe's reader gets EOF only when every write end is closed. If the shell keeps the write end open, the reader child blocks forever waiting for EOF that never comes.


**exec failure not handled.** If you write `execv(path, args);` without an `exit()` after it, and the exec fails, the child returns from `main()` back into whatever the parent would have done — which is to say, into confused, duplicated behavior. Always follow an `exec` call with something that handles exec failure (usually `perror` then `exit(1)`).


## 3.10 Windows: CreateProcess for Contrast


Before leaving the chapter, a brief look at the alternative.


```
BOOL CreateProcessA(
    LPCSTR                lpApplicationName,
    LPSTR                 lpCommandLine,
    LPSECURITY_ATTRIBUTES lpProcessAttributes,
    LPSECURITY_ATTRIBUTES lpThreadAttributes,
    BOOL                  bInheritHandles,
    DWORD                 dwCreationFlags,
    LPVOID                lpEnvironment,
    LPCSTR                lpCurrentDirectory,
    LPSTARTUPINFOA        lpStartupInfo,
    LPPROCESS_INFORMATION lpProcessInformation
);
```


Ten parameters. `STARTUPINFO` is itself a struct of 15 or so fields. And this does not cover: running the process as a different user (`CreateProcessAsUser`), running with an impersonation token (`CreateProcessWithTokenW`), running with a logon session (`CreateProcessWithLogonW`). Each added parameter is a possible per-process configuration that must be specified before the child exists, because user code cannot run in a not-yet-existing child.


The Unix design replaces *all of this* with two syscalls, each with two or three parameters, plus the user's ability to run arbitrary code in the child between them. It is strictly more expressive (any Windows option can be expressed via fork-then-exec; fork-then-exec has options — like arbitrary pre-exec custom code — that Windows cannot express without wrappers) at lower API complexity.


That said, `fork()` has its own problems. Duplicating an address space is expensive even with copy-on-write; forking a 4 GB process and immediately exec-ing a 10 MB binary is wasteful. On big servers with thousands of processes, the fork cost is measurable. Linux has added `posix_spawn()` and `vfork()` as specialized alternatives for the common fork-then-exec pattern. But the *model* of "create by copying" remains intellectually central, and the overwhelming majority of process creation in Unix still uses it.


## 3.11 Exercises


### Concept Check


**Q1.** What does `fork()` return in the parent? In the child? What does it return on error?


Hint
Section 3.2. Three distinct return values, all from one function call.


**Answer:** In the parent (the process that called `fork`), `fork()` returns the **PID of the newly created child** — a positive integer. In the child, `fork()` returns **0**. On error (e.g., system out of PIDs, out of memory), only the original caller sees the return, and it is **-1**, with `errno` set to describe the error. No child was created in that case.


**Q2.** After a successful `exec()` call, what happens to the calling process's memory? Its PID? Its open file descriptors?


**Answer:** The **memory** (text, data, heap, stack) is completely replaced by the new program's initial memory layout. **The PID stays the same** — the PCB is reused, only its contents change. Most **open file descriptors stay open** (so that the new program inherits stdin, stdout, stderr and any redirections the pre-exec code set up), except for any that were marked with the close-on-exec flag (`FD_CLOEXEC`), which are closed automatically.


**Q3.** What is a zombie process? What event removes a zombie from the system?


**Answer:** A **zombie** is a process that has exited (its code has finished running and it has called `exit` or been killed) but whose PCB is still present in the kernel because its parent has not yet collected its exit status. The zombie's memory and file descriptors have been released, but its PCB, its PID, and its exit status linger. The event that removes the zombie is the parent calling `wait()` (or `waitpid()`) and collecting the exit status, or the parent itself dying (in which case the zombie is reparented to `init`, which reaps it).


**Q4.** Explain, in one or two sentences, why Unix split process creation into `fork` and `exec` instead of providing a single `spawn` call.


**Answer:** Splitting creation from program loading gives the child a window — after `fork` but before `exec` — in which ordinary user code can configure the not-yet-started program: redirecting file descriptors, changing directory, dropping privileges, joining a cgroup, setting signals, and so on. With a single `spawn` call, every one of these configurations would have to be a parameter to the kernel API, making it complex and inflexible. The split lets the kernel stay simple while letting user programs express arbitrary pre-program configuration.


**Q5.** In the parent-child pipe example in Section 3.5, why must the shell close *both* ends of the pipe after forking the two children?


**Answer:** The shell does not use the pipe itself — the children do. If the shell keeps the write end of the pipe open, then even when the writer child exits, the pipe is still considered to have an open writer (the shell), and the reader child will block forever on `read()` waiting for EOF, which will never come. If the shell keeps the read end open, the kernel's EOF condition (which fires only when all read ends are closed — for SIGPIPE on the writer's side) cannot behave correctly. The shell must close both so that the pipe lifecycle depends only on the children's open ends.


**Q6.** The chapter claims `fork()` gives the child a copy of the file descriptor table but that parent and child **share** the underlying open-file structure. Why is this subtle distinction important?


**Answer:** Because the shared open-file structure holds the **file offset** (the current read/write position). A file descriptor in each process's table points to the same open-file structure. If the parent reads 512 bytes, the offset advances to 512 — and the child also sees the offset as 512, because both fds point to the same structure. This is what lets a shell redirect `ls` into a file via fork-then-exec: the shell opens the file (offset 0), forks, and the child's inherited fd keeps writing where the shell left off. If each fork duplicated the *open-file structure* and not just the *fd table entry*, the parent and child would have independent offsets, and shell redirection as we know it would not work. The design is deliberate. Chapter 23 returns to this.


### Application Problems


**Q1.** Trace the following program and give all possible outputs:


```
#include &#x3C;stdio.h>
#include &#x3C;unistd.h>
int main(void) {
    printf("A");
    pid_t rc = fork();
    if (rc == 0) printf("B");
    else         printf("C");
    return 0;
}
```


Assume stdout is line-buffered when connected to a terminal and fully buffered when connected to a file. How does the output differ in those two cases?


Hint
The buffering rule interacts with fork in a counter-intuitive way. Whatever was in the stdout buffer at the moment of fork is duplicated along with the rest of memory.


**Answer:** Consider what is in stdout's in-process buffer at the moment of `fork()`.


*Terminal (line-buffered).* The "A" is only flushed when a newline appears. There is no newline, so "A" sits in the in-process buffer when `fork()` is called. The buffer is duplicated: both parent and child have "A" buffered. Each then appends its own letter ("B" or "C"). On `return 0`, each process flushes its buffer. The terminal ends up with **AB** and **AC** in some order — so either "ABAC", "ACAB", possibly interleaved. Typical observed outputs: `ABAC`, `ACAB`, or scrambled variants.


Wait — re-examine. "Terminal is line-buffered" actually means `stdout` is flushed *on newline*. Since there is no newline, nothing gets flushed until exit. Actually, many modern stdlibs flush line-buffered stdout on program exit too. So on terminal, "A" is flushed eventually, but *after* `fork()` duplicated the buffer. Each process's buffer still contains "A"; both append their own letter and flush. Output: "AB" and "AC" in some interleaving. Four total characters.


*File (fully buffered).* No flushes happen at all until exit. Same reasoning: both parent and child have "A" buffered at fork; each appends its own letter; each flushes on exit. Same output: **AB** and **AC** across two processes, totaling four characters in the file.


So in both cases the output is four characters — the "A" appears **twice**. The lesson is that buffered I/O and fork interact surprisingly: any unflushed data is duplicated. Before forking a process that has written to stdout, it is wise to call `fflush(stdout)` to avoid duplicated output.


(If the program used `write(1, "A", 1)` instead of `printf`, the "A" would go straight to the kernel, and it would appear only once. `write` is unbuffered.)


**Q2.** Implement output redirection for a simple shell command. Write the child-side code, in C pseudocode, that, before calling `exec("/bin/ls", ...)`, redirects stdout to the file `"out.txt"`. Annotate each call with *why* it is needed.


Hint
`close`, `open`, and the fact that `open` returns the lowest free descriptor.


**Answer:**


```
// Running in the child, after fork, before exec.

// 1. Close file descriptor 1 (stdout). Why: fd 1 currently points to the
//    shell's terminal; we want it to point to our file instead.
close(STDOUT_FILENO);

// 2. Open the target file. Why: open() returns the lowest available fd,
//    and since we just closed fd 1, the returned fd will be 1. Flags:
//    O_CREAT (create if missing), O_WRONLY (we only write), O_TRUNC
//    (start fresh — this is > redirection; for >> it would be O_APPEND).
int fd = open("out.txt", O_CREAT | O_WRONLY | O_TRUNC, 0644);
if (fd &#x3C; 0) { perror("open"); exit(1); }
// Invariant: fd == 1 here. If not, something else was wrong.

// 3. Exec the target program. Why: now fd 1 points to "out.txt", so
//    when /bin/ls writes to stdout (fd 1), it writes to the file.
char *args[] = { "/bin/ls", NULL };
execv(args[0], args);
perror("execv"); exit(1);
```


Alternative: use `dup2(fd, 1)` after opening into some arbitrary fd. `dup2` atomically reassigns fd 1 to point at the open file, even if fd 1 was already open to something else. This is slightly more robust and is what real shells use.


**Q3.** A student claims: "`fork()` is slow because it copies every byte of the parent's memory. For a 1 GB process this takes hundreds of milliseconds, so fork-based shells are inefficient." Critique this claim.


**Answer:** The claim is wrong in practice for two reasons.


First, modern Unix kernels implement **copy-on-write** (COW) for fork. After `fork()`, the child's page tables reference the *same* physical frames as the parent's, marked read-only. When either writes to a page, a page fault triggers, and the kernel copies that single page to a new frame at that moment. So only pages that are actually modified after fork are copied — typically a small fraction of the parent's memory. The time complexity of fork is proportional to the number of page-table entries, not to the total memory. Chapter 14 will describe COW in detail.


Second, shells fork small programs, not giant ones. The shell itself is a few hundred KB; its fork takes microseconds. The expensive cases are applications like Chromium or the JVM that fork 4 GB processes just to exec a small helper — and precisely *these* applications often use `posix_spawn()` or manually-coded `vfork()` (which does not copy the address space at all) to avoid the wasted page-table work.


So the student's claim conflates two things: the naive model of fork (linear in memory size) and the optimized real implementation (linear in page-table size). In practice, fork is cheap for small processes and has efficient alternatives for the pathological cases.


**Q4.** Design an experiment you could run on your laptop to confirm that `fork()` uses copy-on-write. You may write pseudocode. What would you observe that distinguishes COW from a naive full copy?


**Answer:**


```
// Pseudocode.
char *big = malloc(1 GiB);
memset(big, 42, 1 GiB);       // touch it all, so it is actually allocated

struct timeval t1, t2;
gettimeofday(&#x26;t1, NULL);
pid_t rc = fork();
gettimeofday(&#x26;t2, NULL);

if (rc == 0) exit(0);         // child: just exit
wait(NULL);
// Report t2 - t1.
```


Measure the parent's observed time from "just before fork" to "just after fork." With a naive full copy, fork would take proportional to 1 GB of memory movement — roughly hundreds of milliseconds on current hardware (DRAM bandwidth around 20 GB/s; 1 GB / 20 GB/s = 50 ms, roughly). With copy-on-write, fork takes time proportional only to the page-table size — on x86-64 with 4 KB pages, 1 GB is 256K page-table entries across several levels, requiring the kernel to create copies of the last-level entries (the other levels are shared and marked read-only). This completes in well under 10 milliseconds on modern hardware, often closer to 1 ms.


Observing sub-10 ms fork times for a 1 GB process confirms that the kernel is not literally copying all of memory; COW is in action. To further confirm, the experiment could also measure what happens when the child actually *writes* to the big buffer: the first writes will be much slower than subsequent writes on the same page, because each first write triggers a page fault and a copy.


**Q5.** A shell wants to run `A | B | C` (three-stage pipeline). Extend the two-stage pipeline idea from Section 3.5: how many pipes are needed, and which file descriptors get dup2'ed in each of the three children?


**Answer:** Two pipes are needed — pipe1 between A and B, pipe2 between B and C.


```
pipe(pipe1);  // fds [0]=read, [1]=write
pipe(pipe2);

fork A:
  child: dup2(pipe1[1], 1)    // A's stdout -> pipe1 write end
         close all pipe fds (the originals)
         exec A

fork B:
  child: dup2(pipe1[0], 0)    // B's stdin  &#x3C;- pipe1 read end
         dup2(pipe2[1], 1)    // B's stdout -> pipe2 write end
         close all pipe fds (the originals)
         exec B

fork C:
  child: dup2(pipe2[0], 0)    // C's stdin  &#x3C;- pipe2 read end
         close all pipe fds (the originals)
         exec C

parent: close pipe1[0], pipe1[1], pipe2[0], pipe2[1]
        wait for A, B, C
```


Important: each child must close *both* ends of both pipes *after* dup2'ing, so that (i) EOF propagates correctly — pipe1 is considered "writer-closed" only when A exits (and the shell's write-end is closed), and (ii) every child has only its intended fd 0/1/2 pointing where it should, with no stray descriptors keeping pipe ends alive.


The general rule: for an N-stage pipeline, you need N-1 pipes. The first stage has only stdout-to-pipe1; the last stage has only pipe_{N-1}-to-stdin; middle stages have both. This generalizes cleanly, which is how real shells implement arbitrary-length pipelines with a loop.


### Think Deeper


**Q1.** Posix introduced `posix_spawn()`, a single function that combines fork and exec with a list of per-child "actions" (open, close, dup2, setenv, ...). Its argument list is structurally similar to Windows' `CreateProcess` but encoded as a vector of operations. Is this a retreat from the fork/exec philosophy, a clever compromise, or something else?


**Discussion:** `posix_spawn` is primarily a *performance* compromise. The fork/exec model is expressive but expensive for large processes, because fork must duplicate the parent's page tables (even with copy-on-write). For a 64 GB web-server process that wants to launch a 10 MB `ls`, this is wasted work — `exec` will immediately throw the page tables away. `posix_spawn` skips the duplication by going directly from "set up a new process" to "apply these actions" to "load this program." It is useful in systems programming where fork costs matter.


Philosophically, it is a mild retreat: by serializing a fixed set of actions instead of letting user code run arbitrarily between fork and exec, it loses some flexibility. You cannot, for example, run a custom computation that decides *based on the current state of the world* which file to redirect into. In practice, the supported action types (open, dup2, close, chdir, setuid, etc.) cover the vast majority of uses, and where they don't, fork/exec is still available.


Most of the Unix world still uses fork/exec. `posix_spawn` is a specialized tool, not a replacement — a honest acknowledgment that fork's cost is sometimes too high, paired with a carefully-designed alternative for the common cases.


**Q2.** The chapter argues the Unix design is elegant because the kernel stays simple while user code composes configurations. What principle of system design is this an example of, and where else in the book might you expect to see the same principle?


**Discussion:** The principle is often called **mechanism and policy separation**: the kernel provides minimal, general mechanisms (create-by-copy, replace-program), and user code composes them into policies (redirect, pipe, privilege drop). The kernel does not encode particular policies; it provides the primitives from which any policy can be built.


You will see this repeatedly:


- **Scheduling** (Chapters 5–7): the kernel provides context switching (mechanism); the scheduler chooses whom to run next (policy). Different kernels can plug in different scheduler policies without changing the switching mechanism.
- **Paging** (Chapters 11–15): the kernel provides the hardware-assisted translation mechanism; the page replacement algorithm is a separable policy layered on top.
- **File system** (Chapters 22–25): the kernel provides block I/O mechanisms; different file systems (ext4, XFS, btrfs, ZFS) implement different allocation policies on top.


The pattern recurs because it lets OS implementations evolve. If the policy is separable from the mechanism, a new policy can be introduced without a new mechanism, and vice versa. fork/exec is perhaps the most visible *user-facing* instance of this design principle, but the book is full of other instances. Keep an eye out.


## Chapter Summary


This chapter introduced the Unix **process API** — three system calls that, together, express every way a program can be started in the system. `fork()` duplicates the calling process, giving both parent and child a chance to run. `exec()` replaces the calling process's program with a new one loaded from disk. `wait()` collects a child's exit status and lets the kernel reclaim its PCB.


The power of the design comes from the gap between `fork` and `exec`: user code running in the child, after it is created but before its program is replaced, can perform arbitrary configuration that will be inherited by the new program. This is how shells implement redirection, pipes, privilege drops, cgroup placement, and every other "start program X in configuration Y" pattern — all without the kernel needing to know about any of them. The shell itself is a fork-exec-wait loop; every command you run passes through it.


We began **Threading Plan A** in Chapter 2 with one process; this chapter gave us the API to create more. But we have not yet seen how the kernel shares a CPU among these newly forked children — when one process calls `fork`, both processes exist, but only one CPU runs both of them. That is the subject of Chapter 4: **limited direct execution** and **context switching** — the mechanisms by which the kernel keeps control of a CPU it has briefly lent to user code. Chapter 4 will also finally explain, at the instruction level, what a system call like `fork` actually *does* when it enters the kernel, closing the abstraction gap we left open here.

© Socratopia — socratopia.app← PreviousProcesses — The Abstraction of a Running ProgramNext →Limited Direct Execution and Context Switching•*A shell is literally a fork/exec/wait loop — every command you type passes through it. Chapter 4 will unpack what actually happens at the instruction level when fork traps into the kernel. Want to trace it together?

Download FreeSocratopia · No reading required · No language barrier