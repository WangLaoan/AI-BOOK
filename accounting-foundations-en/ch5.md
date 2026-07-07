# Chapter 5: The Journal and the Ledger: Recording and Posting


In Chapter 4 we learned to turn any transaction into a pair of debits and credits by understanding the story and reading the equation. That is the *thinking*. This chapter is the *recording*: where those debits and credits actually live, in the two great books every business keeps. They are old, simple, and complementary, and once you see how they fit together you will understand the machinery underneath every accounting program ever written. (The software hides the journal and the ledger behind a friendly screen, but they are still in there, doing exactly what Pacioli's merchants did by hand.)


The puzzle they solve is this. When you record a transaction, you want two different things that pull in opposite directions. You want a record *in the order events happened*: a chronological diary you can audit ("what did the business do on March 10th?"). And you also want a record *gathered by account*, all the Cash activity in one place, so you can find the Cash balance ("how much cash do we have right now?"). One record can't be sorted both ways at once. So accounting keeps *both*, and connects them by an act called **posting**. The journal is the diary; the ledger is the by-account collection; posting copies each entry from the diary into the right accounts.


## 5.1 The journal: events in the order they happened


### Definition: The Journal


The **journal** (or *general journal*) is the chronological record of transactions. Each transaction is recorded as a **journal entry**: the date, the account(s) **debited** (written first, at the left margin), the account(s) **credited** (written second, indented), the amounts in debit and credit columns, and usually a short explanation. Recording a transaction in the journal is called **journalizing.**


In plain language, the journal is the business's diary: it lists what happened, in order, one transaction at a time, each shown as its balanced debit-and-credit pair. Because it preserves the sequence, it is the natural place to *audit*: to walk through the business's history event by event.


The format is a strict, useful convention. Here is the standard layout, recording the owner's opening investment:


```
Date     Account / Explanation              Debit      Credit
-------   --------------------------------   --------   --------
Mar 1    Cash                                30,000
              Common Stock                              30,000
         (Owner invested cash for stock)
```


Read the conventions off it, because you will follow them for every entry in this book:


- **Debits first, at the left margin.** The account(s) being debited are listed first and start at the left.
- **Credits second, indented.** The account(s) being credited are listed *below* the debits and *indented* to the right. This indentation is how a reader instantly sees which is which: the debit account hugs the left, the credit account is pushed right.
- **Amounts go in the matching column.** The debit amount sits in the Debit column on the debit account's line; the credit amount sits in the Credit column on the credit account's line.
- **A brief explanation** in parentheses underneath records *what happened*: Thread B, kept right in the books.
- **Debits must equal credits.** Every journal entry's debit total equals its credit total. If they don't, you have made an error; do not proceed.


### Compound entries


Some transactions touch more than two accounts; their journal entry has more than two lines but still balances overall. For example, suppose the business buys a 12,000 USD piece of equipment, paying 4,000 USD cash now and signing a note for the other 8,000 USD:


```
Mar 2    Equipment                           12,000
              Cash                                       4,000
              Notes Payable                              8,000
         (Bought equipment; part cash, part on note)
```


This is a **compound journal entry**: one debit (Equipment 12,000) balanced by *two* credits (Cash 4,000 + Notes Payable 8,000 = 12,000). The rule is unchanged: total debits (12,000) equal total credits (12,000). A journal entry can have any number of debit and credit lines as long as the two totals match. (Our running example in Chapter 6 will be mostly simple two-line entries, which is typical for a small service business.)


## 5.2 The ledger: everything gathered by account


The journal is wonderful for "what happened on March 10th" and useless for "how much cash do we have?" To answer the second, you would have to scan the entire diary and add up every line that mentions Cash. So we keep a second record, sorted the other way.


### Definition: The Ledger


The **ledger** (or *general ledger*) is the collection of all the business's accounts, each gathering *every* debit and credit that has touched it, so that each account's running **balance** can be read off directly. The ledger is organized **by account** (all the Cash activity together, all the Revenue together), not by date. Each account in the ledger is, conceptually, a **T-account** (Chapter 4).


In plain language, the ledger is the journal's information *re-sorted by account*. The same debits and credits, but now grouped so that each account's total is visible. The journal answers "what happened?"; the ledger answers "where do we stand?" They contain the *same facts* (every debit and credit appears in both), organized for two different questions.


The full list of accounts a business uses is its **chart of accounts**: Cash, Accounts Receivable, Supplies, Equipment, Accounts Payable, Common Stock, Tutoring Revenue, Wages Expense, and so on, each with its place in the equation (asset / liability / equity / revenue / expense) and therefore its known normal balance. The chart of accounts is just the roster of every T-account the business maintains.


## 5.3 Posting: copying the journal into the ledger


### Definition: Posting


**Posting** is the act of transferring each debit and credit from a journal entry into the corresponding account in the ledger. A debit in the journal becomes a debit (left side) in that account's T; a credit becomes a credit (right side). Posting does not change anything; it *re-files* the same amounts from chronological order into by-account order.


The workflow of recording, then, is a two-step rhythm you will repeat for every transaction:


1. **Journalize:** write the transaction as a balanced journal entry in the diary (date, debits, credits, explanation).
2. **Post:** copy each line into its ledger account (debits to the left of the T, credits to the right).


Let us do it with three transactions, watching the same amounts flow from journal to ledger.


**The journal (three entries):**


```
Mar 1    Cash                                30,000
              Common Stock                              30,000
         (Owner invested cash for stock)

Mar 1    Cash                                10,000
              Notes Payable                             10,000
         (Borrowed cash on a note)

Mar 2    Equipment                           12,000
              Cash                                      12,000
         (Bought equipment for cash)
```


Now **post** every line into the ledger. Watch Cash especially; it is touched three times (debited twice, credited once):


```
Cash                          Common Stock              Notes Payable             Equipment
       Dr    |   Cr                      Dr   |   Cr               Dr   |   Cr              Dr     |  Cr
   ----------+--------               --------+--------         --------+--------       ----------+------
    30,000   | 12,000                        | 30,000                  | 10,000          12,000   |
    10,000   |
   ----------+--------               --------+--------         --------+--------       ----------+------
   Bal 28,000|                               | 30,000 Bal             | 10,000 Bal     Bal 12,000 |
```


Read what posting did. Every debit in the journal (Cash 30,000; Cash 10,000; Equipment 12,000) landed on the *left* of its account. Every credit (Common Stock 30,000; Notes Payable 10,000; Cash 12,000) landed on the *right*. Cash, an asset, now shows a debit balance of 28,000 (30,000 + 10,000 − 12,000), which we can *read directly*, with no scanning the diary. The ledger has answered "where do we stand?" while the journal still answers "what happened, and when?" Same facts, filed twice, for two purposes.


### The self-check survives posting


Because every journal entry had equal debits and credits, and posting just copies debits to the left and credits to the right of the ledger accounts, **the total of all debit balances in the ledger must equal the total of all credit balances**, at every moment. In our example: debit balances are Cash 28,000 + Equipment 12,000 = 40,000; credit balances are Common Stock 30,000 + Notes Payable 10,000 = 40,000. Equal. This is Thread A again, now living in the ledger, and it is the foundation of the **trial balance** we build in Chapter 6, a simple listing of every account's balance to confirm the debits and credits still tie. Posting preserves the balance because it never invents or drops an amount; it only re-files.


## 5.4 Why two books, in the age of software?


You might reasonably ask: a computer could store transactions once and re-sort them on demand, so why does accounting still speak of "the journal" and "the ledger" as if they were separate physical books? The answer is partly history and partly that the *distinction* remains genuinely useful even when the storage is unified. Every accounting system, however modern, still has to support both questions (the chronological audit trail in the journal view and the by-account balance in the ledger view) and still has to guarantee that the two views contain the same balanced facts. When you enter a transaction in any bookkeeping software, it journalizes and posts in one invisible motion, and it enforces debits = credits before it lets you save. The two books did not disappear; they became two *views* of one database. Learning them as separate books is the clearest way to understand what the software is doing for you and, crucially, what it *cannot* do for you: the software guarantees the entry *balances*, but it cannot guarantee you recorded the *right story* (Thread B). That judgment is, and will remain, yours.


## 5.5 Exercises


### Concept Check


**Q1.** In one sentence each, state what the journal is *for* and what the ledger is *for*, and name the act that connects them.


Hint
One answers "what happened and when?", the other answers "where do we stand?"


**Answer:** The **journal** is the chronological diary: it records transactions in the order they happened, each as a balanced debit/credit entry, so you can audit the business's history event by event. The **ledger** gathers every debit and credit *by account*, so each account's running balance can be read directly ("how much cash do we have?"). **Posting** connects them: it copies each journal line into its ledger account (debits to the left, credits to the right). They hold the same facts, filed two ways for two questions.


**Q2.** Write the journal entry for each transaction, observing the format (debit first at the margin, credit indented, brief explanation, debits = credits): (a) the business performs 4,000 USD of tutoring for cash; (b) the business buys 1,500 USD of supplies on account; (c) the business pays 2,500 USD of wages in cash.


Hint
Story first, then the side from the equation: asset/expense increases are debits; liability/equity/revenue increases are credits.


**Answer:**
(a)


```
Cash                          4,000
            Tutoring Revenue                    4,000
       (Performed tutoring for cash)
```


(b)


```
Supplies                      1,500
            Accounts Payable                    1,500
       (Bought supplies on account)
```


(c)


```
Wages Expense                 2,500
            Cash                                2,500
       (Paid employee wages)
```


Each entry's debit equals its credit. In (a) revenue is credited (it increases equity); in (b) a liability is credited (no cash yet, "on account"); in (c) an expense is debited (it reduces equity, so it sits on the left) and cash credited (an asset decreasing).


**Q3.** A journal entry reads: *Dr Equipment 9,000; Cr Cash 5,000; Cr Notes Payable 3,000.* Something is wrong. Identify it and fix it.


Hint
Add up the debits and add up the credits.


**Answer:** The entry does not balance: debits total 9,000 (Equipment), but credits total only 5,000 + 3,000 = 8,000. Debits ≠ credits by 1,000, so it is invalid and must not be posted. Which number is wrong can't be told from the entry alone; you'd return to the source document (the purchase receipt and loan papers). If the equipment truly cost 9,000 and was paid 5,000 cash plus a note, the note must be 4,000 (so Cr Notes Payable 4,000, making credits 5,000 + 4,000 = 9,000). If instead the equipment cost 8,000, then Equipment should be 8,000. Either way, the lesson is the hard rule: **never post an entry whose debits and credits don't match.** The imbalance is the system telling you a fact is missing or mis-keyed (Thread A).


### Application Problems


**Q1.** Journalize the following five transactions in order, then post them to ledger T-accounts and give the ending balance of each account. (1) Owner invests 20,000 USD cash for stock. (2) Business borrows 6,000 USD on a note. (3) Business buys 9,000 USD equipment for cash. (4) Business performs 3,500 USD services for cash. (5) Business pays 1,000 USD rent for the month in cash. After posting, confirm that total debit balances equal total credit balances.


Hint
Cash is touched five times (debited three, credited twice), so keep its T-account carefully. Rent paid and used this month is an expense (debit).


**Answer:**
*Journal:*


```
(1) Cash                 20,000        Common Stock          20,000
(2) Cash                  6,000        Notes Payable          6,000
(3) Equipment             9,000        Cash                   9,000
(4) Cash                  3,500        Service Revenue        3,500
(5) Rent Expense          1,000        Cash                   1,000
```


*Ledger (balances after posting):*


- **Cash:** debits 20,000 + 6,000 + 3,500 = 29,500; credits 9,000 + 1,000 = 10,000; balance = **19,500 debit.**
- **Equipment:** 9,000 debit. **Common Stock:** 20,000 credit. **Notes Payable:** 6,000 credit. **Service Revenue:** 3,500 credit. **Rent Expense:** 1,000 debit.
*Check:* total debit balances = Cash 19,500 + Equipment 9,000 + Rent Expense 1,000 = **29,500**. Total credit balances = Common Stock 20,000 + Notes Payable 6,000 + Service Revenue 3,500 = **29,500**. Equal ✓. The ledger ties, as it must, because every journal entry balanced and posting only re-filed the amounts.


**Q2.** Record this compound transaction as a single journal entry: the business buys a 15,000 USD vehicle, paying 5,000 USD cash and signing a note for the rest. Then explain why a compound entry is still "double-entry" even though it has three lines.


Hint
One asset goes up; one asset goes down and one liability goes up. The note covers the unpaid balance.


**Answer:**


```
Vehicle                       15,000
            Cash                                 5,000
            Notes Payable                       10,000
       (Bought vehicle; 5,000 cash, 10,000 on note)
```


The note is 15,000 − 5,000 = 10,000. It is still double-entry because "double-entry" never meant "exactly two lines"; it means **every transaction is recorded with equal total debits and total credits**, capturing both sides of the event. Here the debit side (Vehicle 15,000) is balanced by the credit side spread across two accounts (Cash 5,000 + Notes Payable 10,000 = 15,000). The equation stays balanced too: assets net +10,000 (vehicle +15,000, cash −5,000), liabilities +10,000. A compound entry simply means one side of the story involved more than one account; the balancing discipline is identical.


### Common Misconception


Students sometimes think posting *recalculates* or *changes* the numbers, as if the ledger were a second, independent computation that might disagree with the journal. It is not. **Posting only re-files the exact same amounts**, copying each debit to the left of an account and each credit to the right. The ledger can never disagree with the journal about the totals, because it *contains* the journal's amounts, merely re-sorted. (If a hand-posted ledger ever fails to tie, the error is a *posting mistake* (a number copied to the wrong account or wrong side, or dropped), not a genuine disagreement; you fix it by re-checking the copy against the journal.) Keeping this straight matters because it explains why the trial balance in Chapter 6 *must* balance if the work was done correctly: it is summing re-filed copies of entries that already balanced.


### Think Deeper


**Q1.** The journal preserves *time* (order of events) and the ledger preserves *account* (running balances). Modern software stores transactions once and generates both views on demand. If you could keep only one of the two records and reconstruct the other, which would you keep, and what exactly would you be able and unable to recover?


**Discussion:** This question gets at what information each record actually carries, and the answer is more lopsided than it first appears. Keep the **journal**, and you can reconstruct the ledger completely: the journal holds every transaction in full (date, accounts, debits, credits), so you can re-post all of it and recover every account balance at any point in time; in fact you can recover the ledger *as it stood on any past date*, because you have the chronology. Keep only a *summarized* **ledger** (just the final account balances, or per-account debit/credit lists stripped of their cross-references), and you have lost the *linkage* between the two sides of each transaction and possibly the dates: you might know Cash received 30,000 and Common Stock rose 30,000, but if many transactions touched each account you cannot always tell *which* debit paired with *which* credit, or in what order. (A full ledger that keeps each entry's date and posting reference loses less; it is the *summarized* ledger that strands you.) So the journal is the *primary* record (the source of truth) and the ledger is a *derived* convenience. This is exactly why audits and forensic accounting always go back to the journal and its source documents: the chronological, transaction-by-transaction record is the one with the most information and the least ambiguity. It is also a clue to a principle that runs through all of accounting and beyond: **keep the most granular record you can, because you can always aggregate up from detail, but you can never recover detail from a summary.** The ledger is a summary of the journal; the journal is a summary of the source documents (receipts, invoices, contracts); and the further down you keep your records, the more questions you can answer later.


## Chapter Summary


Every business keeps its records two ways, because no single ordering answers every question. The **journal** is the chronological diary, each transaction *journalized* as a balanced entry with debits first at the margin, credits indented below, and a plain-language explanation (Thread B kept in the books), and it answers "what happened, and when?" The **ledger** gathers the same debits and credits *by account* (each account a T-account from Chapter 4) and answers "where do we stand?", letting each balance be read directly. **Posting** connects them by copying each journal line into its ledger account (debits to the left, credits to the right) without changing or recomputing anything, which is why the ledger always ties to the journal and why the total of debit balances equals the total of credit balances at every moment (Thread A, now in the ledger, and the basis for the trial balance). We saw that compound entries (more than two lines) are still double-entry, since the discipline is *equal totals*, not *two lines*; and we saw that modern software simply makes "journalize and post" one invisible motion over a single database, still enforcing balance but still unable to vouch for the *story*. With the recording machinery built and understood, Chapter 6 puts it all to work: we meet **Brightpath Tutoring, Inc.**, journalize and post its entire first month, and build the **unadjusted trial balance** — taking our first full lap around the accounting cycle.

© Socratopia — socratopia.app← PreviousDouble-Entry: Debits, Credits, and Why They WorkNext →The Accounting Cycle and the Trial Balance — Meet Brightpath Tutoring•*One principle runs through all of accounting: keep the most granular record you can, because you can aggregate up from detail but never recover detail from a summary. Next chapter we meet Brightpath and keep its whole first month. Want to take the first full lap with me?

Download FreeSocratopia · No reading required · No language barrier