# Chapter 9: Branch Prediction and Speculative Execution


Roughly one in five instructions in a typical program is a branch. Conditional branches make decisions (if-then-else, loop continuation, switch dispatch); unconditional branches and function calls transfer control unconditionally. A pipelined CPU cannot know what to fetch next after a branch until the branch has resolved, and as we saw in Chapter 8, the resolution may not happen until many stages into the pipeline.


If the CPU simply stalled at every branch, it would lose the throughput advantage of pipelining entirely. With 20% of instructions being branches and a 15-cycle mispredict penalty, blindly stalling would cost 3 cycles per instruction, dropping IPC from 4 to under 1.


The solution is **branch prediction**: at instruction-fetch time, the CPU guesses the branch's direction and target and continues fetching down the predicted path. When the branch eventually resolves, the CPU either continues (if the prediction was right) or squashes the speculatively-executed work and refetches from the correct path (if the prediction was wrong).


This chapter traces branch prediction from the simplest static schemes through the modern TAGE predictor that powers most 2026 CPUs, and into the Spectre and Meltdown side channels that exposed speculation as a security concern. The state of the art reaches 99% accuracy on most code, but the 1% that misses dominates branch-heavy workloads, and the architectural decisions around speculation continue to shape the security landscape.


## 9.1 Why prediction matters


Recall from Chapter 8 that a modern pipeline is 14-19 stages deep, with branches typically resolving around stage 9-12. The mispredict penalty is therefore on the order of 12-15 cycles of in-flight speculative work that must be squashed when the branch's actual direction is finally known — the lower end (12) for cores where the branch resolves earlier, the upper end (15) for deeper pipelines or when the squash work overlaps with refetch latency. We use **15 cycles** as the working number in this chapter's examples.


Let's quantify the cost. For a workload with:


- 20% branch instructions
- A pipeline mispredict penalty of 15 cycles
- Branch predictor accuracy of P (the fraction of branches predicted correctly)


The fraction of branches that mispredict is (1 - P). Each mispredict costs 15 cycles. The penalty per instruction is:


$\text{CPI penalty} = 0.20 \times (1 - P) \times 15$← PreviousPipelining and HazardsNext →Out-of-Order Execution and Superscalar•*Random branches slow the microbenchmark by three and a half times — next chapter we meet the real hero behind IPC equal to four: out-of-order execution and Tomasulo's algorithm.

Download FreeSocratopia · No reading required · No language barrier