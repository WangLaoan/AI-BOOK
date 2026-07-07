Quantitative Methods is the smallest-looking topic on the CFA® Program Level I exam and quietly the most decisive. It is a modest slice by official weight, yet its two engines, the time value of money and statistical inference, run underneath almost everything else in the curriculum. A bond is a discounted stream of dollars; a stock can be a discounted stream of dividends; a project lives or dies on its net present value; and every claim that a fund "outperformed," that two assets are "correlated," or that an estimate is "reliable" is a statement in the language of statistics. Points lost here are not lost once. They are lost everywhere these tools reappear, which is nearly everywhere.


Candidates lose those points in two distinct ways, and this book is built to fix both. The first is plugging into a formula they do not understand, and so missing when an exam dresses a familiar problem in unfamiliar clothes. The second is the small computational slip: the off-by-one annuity, the wrong variance denominator, the stated rate mistaken for the effective one. The pedagogical bet of this volume is that these two failures are linked, and that understanding is the source of accuracy, not its opposite. A candidate who can see *why* a formula has its shape rarely makes the slip, because the picture in their head will not allow it.


So this book teaches the durable mathematical core, discounting and compounding, return measurement, descriptive statistics, probability and distributions, sampling and estimation, hypothesis testing, and an introduction to regression, by building every formula from a concrete situation you can feel, working it correctly end to end, and only then generalizing it. Three threads run throughout: *a dollar moved through time* (the discounting engine under all valuation), *from one sample to a claim about the world* (the inference spine of all of statistics), and *the model is a map, not the territory* (the honesty to use every tool fully while knowing where it breaks). Master the threads and the formulas become their vocabulary rather than a list to memorize.


**A word on how to use this book.** It is a study *companion*, designed to be used alongside the official, current CFA Institute curriculum and a timed question bank, not as a stand-alone cram. It teaches the enduring concepts so they genuinely click and stick; the official materials own the year-specific specifics, the exact current modules and notation, the current topic weights, the approved-calculator workflow, and full timed mock exams, and wherever a year-variable detail appears here it is marked "as of" its date and flagged for confirmation against the official source. This book is **not affiliated with, endorsed by, or sponsored by CFA Institute**; CFA® and CFA Institute are registered marks of CFA Institute, used here only to describe the exam this companion is aligned to. No part of the official curriculum, its learning modules, or its Learning Outcome Statements is reproduced; the mathematics taught here is public-domain mathematics, and all explanations, scenarios, and worked problems are original.


This is the calculation volume of *The Investment Analyst's Foundation*, the quantitative engine that the later volumes, on financial statement analysis, equity, fixed income, and portfolio management, lean on. Read it with a pencil in hand. Work every example before reading its solution; attempt every exercise before looking. The understanding lives in your hand, not your eye. Do that, and you will finish able to set up and interpret a quantitative problem cold, which is exactly what the exam, and the profession, reward.


---

© Socratopia — socratopia.appNext →Why Quantitative Methods Decides the Whole Exam•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 1: Why Quantitative Methods Decides the Whole Exam


Imagine two candidates sitting the same exam. Both have read the same books. On a question about a bond, the first one reaches for a memorized bond-pricing formula, can't quite remember whether the coupon goes in the numerator or the denominator, and guesses. The second one thinks: "A bond is just a stream of future dollars, and a future dollar is worth less than a dollar today, so I discount each payment back and add them up." The second candidate never memorized a bond formula at all. They rebuilt it on the spot from one idea they truly understood.


That one idea, the time value of money, lives in this book. So does the idea that lets you say how confident you should be in a number estimated from limited data. These are the quantitative methods, and they are quietly the most leveraged thing you can learn for the entire exam.


## 1.1 The smallest topic that decides the rest


On the CFA® Level I exam, Quantitative Methods is a small slice by official weight. As of 2026-06 it accounts for roughly 6–9% of the exam, on the order of 11–16 questions out of 180 (confirm the current weight against CFA Institute's official materials, since weights can change year to year). A newcomer looks at that number and thinks: small topic, study it last, maybe skip the hard parts.


That instinct is exactly backwards, and here is why. The tools in this topic are not confined to their own questions. Time value of money is the engine under every valuation in the curriculum: a bond is a discounted stream of payments, a stock can be a discounted stream of dividends, a capital project lives or dies on its net present value. Statistics is the engine under every inference: when an analyst says a fund "significantly outperformed," or that two assets are "weakly correlated," or that an estimate is "reliable," they are using the machinery of Chapters 16 through 19. By a reasonable accounting, the concepts in this topic plausibly bear on well over half of the questions across the whole exam, directly or indirectly, far more than the labeled weight suggests.


So the honest way to read the 6–9% figure is this: it measures the questions that are *labeled* quantitative methods. It badly undercounts the questions these methods actually decide. Points lost here are not lost once. They are lost everywhere the tool reappears.


## 1.2 The two ways candidates lose these points


Candidates bleed points in this topic in two distinct ways, and this book is built to fix both.


**The first is plugging into a formula you don't understand.** A candidate memorizes "present value equals payment divided by rate" for a perpetuity. The exam then asks about a perpetuity whose first payment arrives in three years, not one. The memorized template does not fit, the candidate freezes, and a question they "knew the formula for" is gone. Understanding is what lets you adapt a tool to a problem dressed in unfamiliar clothes. Memorization only recognizes the outfit.


**The second is the small computational slip.** The annuity that is off by one period because you treated payments as arriving at the start of each year instead of the end. The variance computed by dividing by $n$
> **The deeper point.** These two failure modes are linked. A candidate who understands *why* an annuity-due payment arrives one period earlier rarely makes the timing slip, because the picture in their head won't let them. Understanding is not the opposite of accuracy. It is the source of it. That is the whole pedagogical bet of this book.


## 1.3 What this book is, and what it is not


This series, *The Investment Analyst's Foundation*, is written so that you can genuinely use it to study for the CFA Program, and it is honest about how.


**It is a study companion, not a stand-alone cram.** This book teaches the durable mathematical core of the curriculum, the part that barely changes from year to year: discounting and compounding, return measurement, descriptive statistics, probability and distributions, sampling and estimation, the logic of hypothesis testing and regression. It teaches these so they genuinely click and stick, through worked problems you can follow step by step. It is meant to be used **together with the official, current CFA Institute curriculum and a timed question bank.** Those official materials own the things that *do* change and that you must get exactly right on exam day: the precise current learning modules and their wording, the official notation and formula conventions, the current topic weights, official errata, the approved-calculator workflow, and full timed mock exams. This book will not promise that it alone will pass the exam, and wherever a year-variable specific appears, it is marked "as of YYYY-MM; confirm against the official current materials."


**It is not affiliated with CFA Institute.** CFA® and CFA Institute are registered marks of CFA Institute. They appear in this book only to describe the exam this companion is aligned to. Nothing here is endorsed or sponsored by CFA Institute, and nothing here reproduces their copyrighted curriculum, learning modules, or Learning Outcome Statements. The mathematics in this book, present value, the central limit theorem, the t-test, least-squares regression, is public-domain mathematics, shared across all of finance and statistics and predating any single curriculum by decades or centuries. The formulas are public property. The explanations, examples, and worked problems here are entirely original, with original numbers and original scenarios.


**It is education, not investment advice.** Every return, price, and fund in these pages is a teaching device with invented numbers, never a recommendation or a forecast.


## 1.4 The three threads


A good textbook is not a pile of separate techniques. It is a few big ideas, returned to from new angles until they become yours. Three threads run through this entire book. Notice them now, and you will see them surface again and again.


**Thread A — A dollar moved through time.** Almost every valuation in finance is one idea wearing different clothes: a future dollar is worth less than a dollar today, so to value a future payment you discount it back, and to grow a present sum you compound it forward. You will meet this idea in Chapter 2 as the value of a single dollar, then watch it become the value of a stream of payments, a perpetuity, a net present value, a fund's internal rate of return, and finally the present value of an *expected* payoff. One engine, many bodies.


**Thread B — From one sample to a claim about the world.** You almost never get to measure a whole population. You get a sample, and you have to make a claim about the world from it. But a sample is not the population, so every statistic you compute carries uncertainty. This worry first cracks open in Chapter 10 (why we divide a sample variance by $n-1$
**Thread C — The model is a map, not the territory.** Every tool here rests on assumptions, and a professional knows where they break. The normal distribution is an approximation, and real returns have fatter tails than it admits (Chapter 11, 15). Correlation measures only *linear* co-movement and says nothing about causation (Chapter 12). Regression assumes a great deal about its errors (Chapter 19). The central limit theorem needs a large-enough sample (Chapter 16). You will learn to compute every number *and* to know when to distrust it. That second skill is what separates an analyst from a calculator.


## 1.5 How to study a calculation subject


Reading a quantitative book passively is close to useless. The understanding lives in your hand, not your eye. So here is the discipline this book is built around, and the discipline the exam rewards:


1. **Understand before you compute.** Before any formula, the book builds the situation that makes the formula inevitable. Stay there until the *shape* of the formula makes sense to you. If you can say in plain words what a formula is doing, you can rebuild it; if you can only recite it, you will lose it under pressure.
2. **Set up before you plug in.** Most exam errors happen in the setup, not the arithmetic: choosing the wrong return measure, mis-timing an annuity, picking the wrong variance denominator. Name the tool and lay out the inputs before touching the keys.
3. **Compute carefully, and state your conventions.** Decimal or percent? Periodic or annual rate? Population or sample? Write the convention down and hold it for the whole problem.
4. **Interpret the answer.** A number is not the answer; what it *tells you* is. A confidence interval that just got wider is telling you something changed. Always end by asking "what does this mean, and is it plausible?"


Every worked example in this book follows that arc, and every exercise is built to train it. The solutions are fully exposed, every step shown, because your Socratopia companion uses them to walk you through the reasoning, asking you the next step before revealing it. The point of an exposed solution is not to let you peek. It is to give your tutor a complete script for teaching you.


> **One practical note on tools.** On exam day you will use an approved financial calculator, and learning its exact keystrokes is part of your preparation. This book teaches you what the calculator is *doing* and how to set up every problem, so that the keystrokes become obvious rather than magic. For the official list of approved calculators and the precise keystroke workflow, go to CFA Institute's current materials. We will compute by hand and by formula here, so that you could check any calculator answer and catch a fat-fingered entry.


## 1.6 A map of the road ahead


The book moves in a deliberate arc. Chapters 2 through 8 are the **arithmetic of money**: the time value of a single dollar, then streams of payments, then the several ways to measure a return. Chapters 9 through 12 are about **describing and relating data**: where it centers, how it spreads, what shape it has, and how two series move together. Chapters 13 through 15 build the **logic of uncertainty**: probability and the famous distributions. Chapters 16 through 18 are **inference**: how to make a disciplined claim about the world from a limited sample. Chapter 19 fits a **line** through data, and Chapter 20 ties the three threads together with mixed, exam-style problems.


You do not need finance or statistics to start. You need high-school algebra and a willingness to work every example with a pencil. Let us begin where all of finance begins: with the simple, strange fact that a dollar today is not the same thing as a dollar a year from now.


## 1.7 Exercises


Chapter 1 sets the frame, so its exercises are about orientation and judgment rather than computation. Computation begins in earnest in Chapter 2. Each answer is fully reasoned, because your companion uses it to probe your understanding.


### Concept Check


**Q1.** Quantitative Methods is only about 6–9% of the Level I exam by official weight. Give two reasons why studying it carefully is still a high-leverage use of your time.


Hint
Think about where these tools *reappear* outside their own labeled questions, and think about the two distinct ways candidates lose points.


**Answer:** First, the tools are not confined to their own questions. Time value of money underlies every valuation (bonds, equities, projects), and statistical inference underlies every claim about reliability, significance, or relationship across the curriculum. The labeled 6–9% drastically undercounts the questions these methods actually decide, plausibly well over half the exam. Second, the points lost here come from two avoidable sources, misunderstanding a formula and small computational slips, both of which deep, intuition-first study directly prevents. A topic that is high-leverage *and* highly preventable is exactly where careful study pays the most.


### Concept Check


**Q2.** This book says it is "a study companion, not a stand-alone cram." Name two things it deliberately leaves to the official current CFA Institute materials, and explain why that division is honest rather than a weakness.


Hint
Sort the curriculum into what is *durable* and what is *year-variable*.


**Answer:** It leaves to the official materials the year-variable and convention-specific items: for example, the exact current topic weights and the precise current module wording, and the official notation and the approved-calculator keystroke workflow. (Full mock exams and a timed question bank also belong there.) This division is honest because those items genuinely change from year to year or must match an official convention exactly, and presenting them as timeless would mislead a candidate. What does *not* change, the underlying mathematics and the way to reason through it, is what this book can teach well and durably. Claiming to replace the official materials would be the dishonest move; pairing with them is the accurate description of how the book functions.


### Application Problems


**Q1.** A friend studying for the exam tells you, "I memorized the perpetuity formula, present value equals the payment divided by the discount rate, so I'm set on perpetuities." On a practice exam, they miss a question about a perpetuity whose first payment arrives three years from today. Using the two-failure-modes framework from this chapter, diagnose what went wrong and what would have prevented it.


Hint
Which failure mode is this, the conceptual one or the arithmetic one? What does the memorized formula silently assume?


**Answer:** This is the first failure mode: plugging into a formula without understanding it. The memorized perpetuity formula, present value equals payment divided by rate, silently assumes the first payment arrives exactly one period from today. When the exam dresses the problem differently (first payment in three years), the template no longer fits, and a candidate who only recognized the standard outfit has no way to adapt. What would have prevented it is understanding *why* the formula has that shape: it discounts an infinite stream that begins one period out, so a stream beginning later must be discounted further back (we will build exactly this in Chapter 4). A candidate who understands the discount-and-grow logic does not memorize a perpetuity formula at all; they reconstruct the right one for whatever timing the problem specifies. (This is Thread A: a dollar moved through time.)


### Think Deeper


**Q1.** This chapter claims that "understanding is the source of accuracy," not its opposite. Yet on a timed exam, isn't memorizing formulas faster than reasoning them out each time? Argue both sides, then take a position.


**Discussion:** The case for memorization: under severe time pressure, instant recall of a standard formula is faster than rebuilding it, and for the most common, undisguised problems, a well-drilled candidate can plug and move on, saving precious seconds.


The case for understanding: speed only helps when the recalled template actually fits, and the exam is specifically designed to dress problems in unfamiliar clothes, where a memorized template misfires or freezes the candidate entirely. Understanding also prevents the second failure mode, the silent arithmetic slip, because a candidate who has the picture in their head notices when an intermediate number is implausible. And understanding compounds: one grasped idea (discounting) replaces a dozen memorized formulas (bond price, perpetuity, annuity, NPV), reducing total memory load rather than increasing it.


A reasonable position: the two are not really rivals. The goal is *fluency*, understanding so thorough that the right setup comes as fast as recall, with the reasoning available as a check when a problem is disguised or an answer looks wrong. You memorize less and recall more reliably, because you are recalling a small number of deep ideas rather than a large catalog of brittle templates. That fluency is what this book is built to produce, and what the rest of the chapters will train, starting with the single most reused idea in finance.


## Chapter Summary


Quantitative Methods is a small topic by official exam weight (roughly 6–9% as of 2026-06, to be confirmed against current official materials) but a decisive one, because its tools, time value of money and statistical inference, are the engines under valuations and claims throughout the entire curriculum. Candidates lose points here in two preventable ways: by plugging into formulas they don't understand, and by small computational slips. This book is built to fix both through intuition-first, fully-worked teaching, used as an honest *companion* to the official current materials rather than a stand-alone cram, and not affiliated with CFA Institute. Three threads will recur: a dollar moved through time (Thread A), from one sample to a claim about the world (Thread B), and the model as a map not the territory (Thread C). The study discipline is always the same arc, understand, set up, compute, interpret, and we will see it for the first time in Chapter 2, where the entire edifice of valuation rests on one strange, simple fact: a dollar today is worth more than a dollar tomorrow.

© Socratopia — socratopia.app← PreviousPrefaceNext →The Time Value of a Single Dollar•*The whole book runs on one rhythm: understand, set up, compute, interpret. Chapter 2 starts from the strangest simple fact in finance, that a dollar today beats a dollar tomorrow. Want to dig into why, together, before the formulas show up?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: The Time Value of a Single Dollar


Suppose someone offers you a choice: 1,000 USD handed to you right now, or 1,000 USD handed to you exactly one year from today. Same amount, same currency, no tricks. Almost everyone takes the money now, and they are right to. But pause on *why*. If a dollar is a dollar, why does timing change anything?


Answer that question well and you have the key to most of finance. Because the moment you admit that 1,000 USD today is worth more than 1,000 USD next year, the next question is unavoidable: *how much* more? Put a number on that, and you can compare any sum of money at any point in time to any other. You can price a bond, value a project, judge a loan, and reason about a stream of payments stretching decades into the future. All of it grows from this one seed.


## 2.1 Why a future dollar is worth less


Take the 1,000 USD today. You could deposit it at, say, 5% interest, and a year from now you would have 1,050 USD. So 1,000 USD today and 1,050 USD in a year are, to you, the same thing: you can turn one into the other just by waiting. That single observation is the entire idea. Money has a *time value* because money available now can be put to work and grow.


There are three honest reasons a present dollar beats a future dollar, and it helps to name them:


- **Opportunity.** A dollar in hand can earn a return starting today. A dollar promised for next year cannot.
- **Inflation.** Prices tend to rise, so a dollar next year typically buys a little less than a dollar today. (We will make this precise in Chapter 6.)
- **Risk.** A promise of future money carries some chance it won't be paid in full. A dollar already in your hand carries none.


For the next several chapters we fold all three into a single number, the **interest rate** or **discount rate**, written $r$
## 2.2 Growing a dollar forward: future value


Start with the simplest motion: take a sum you have now and roll it forward in time. Call what you have now the **present value**, $PV$
With one year at rate $r$
$FV_1 = PV + PV \times r = PV(1 + r)$← PreviousWhy Quantitative Methods Decides the Whole ExamNext →Compounding Frequency, the Effective Annual Rate, and Continuous Compounding•*The chapter ends on a neat trick: by the Rule of 72, the investment that doubles in 9 years beats the one that doubles in 12, because how much and how fast are the same question once you think in rates. Chapter 3 asks what happens when interest compounds more than once a year. Want to crack the two-banks puzzle together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 3: Compounding Frequency, the Effective Annual Rate, and Continuous Compounding


Two banks advertise the same rate: 12% per year. The first credits all the interest once, at year end. The second credits one-twelfth of it each month, so that each month's interest starts earning interest of its own for the rest of the year. You have 1,000 USD to deposit. Are these really the same offer?


They are not, and the gap between them is the subject of this chapter. The stated rate, the "12%" on the poster, is not by itself the rate you earn. *How often* the interest compounds quietly changes the answer. An analyst who does not see through a stated rate to the rate actually earned will misprice loans, misjudge deposits, and lose exam points to a trap the examiners love. By the end of this chapter you will see straight through it, all the way to the strange and beautiful limit where interest compounds not monthly, not daily, but continuously.


## 3.1 The same rate, compounded more often


In Chapter 2 we compounded once a year. Reality rarely cooperates: bonds pay semiannually, mortgages monthly, some accounts daily. So we need to handle a year sliced into $m$
The logic does not change, only the bookkeeping. Take a **stated annual rate** $r_s$
$r_{\text{period}} = \frac{r_s}{m}$← PreviousThe Time Value of a Single DollarNext →Annuities and Perpetuities•*The chapter lands on a habit worth keeping: never compare instruments on a quoting convention, only on the economic quantity behind it. A continuously compounded 4 percent loses badly to an annual 8 percent. Next we let go of the single dollar and value a whole stream of equal payments. Want to spot the timing trap together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 4: Annuities and Perpetuities


A retiree will receive a pension of 30,000 USD a year for the next 20 years. A landlord collects 1,200 USD of rent every month. A bond pays its holder 50 USD of coupon every six months for a decade. Each of these is a *stream* of equal payments spaced evenly through time, and a stream like this is so common in finance that it has its own name: an **annuity**.


We could value any annuity with the tools we already have. A 20-year pension is just twenty single sums, each discounted back to today and added up. But "discount twenty payments one at a time" is slow and error-prone, and on an exam it is hopeless. So this chapter does two things. It builds a single shortcut formula that values an entire stream at once, and it confronts the one detail that trips up more candidates than any other in time-value problems: *when* during each period the payment arrives.


## 4.1 The shortcut hidden in a stream


Suppose you will receive a payment $PMT$
$PV = \frac{PMT}{(1+r)^1} + \frac{PMT}{(1+r)^2} + \cdots + \frac{PMT}{(1+r)^N}$← PreviousCompounding Frequency, the Effective Annual Rate, and Continuous CompoundingNext →Uneven Cash Flows, Net Present Value, and Solving for the Unknown•*The chapter closes with a built-in honesty check: when assumed growth meets the discount rate, the formula blows up, a warning that no cash flow can grow forever faster than its own discount rate, or it would be worth more than all the money in the world. Next we drop the equal-payment assumption and value any irregular stream. Want to watch NPV emerge together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 5: Uneven Cash Flows, Net Present Value, and Solving for the Unknown


The annuity formulas of Chapter 4 are powerful, but they buy that power with an assumption: every payment is the same size. Real cash flows are rarely so tidy. A new factory loses money in year one, breaks even in year two, then earns rising profits. A startup's payouts are lumpy and irregular. A bond pays small coupons for years and a large face value at the end. None of these is an annuity, and yet we must value all of them.


This chapter does two things to finish our time-value toolkit. First, it values *any* stream, however irregular, and uses that to build the single most important decision rule in corporate finance, net present value. Second, it turns every time-value equation we have inside out, solving not for value but for the unknown *rate*, *horizon*, or *payment*. That last move is what produces a mortgage payment, and it is the seed of the internal rate of return we meet in Chapter 8.


## 5.1 Valuing any stream: one payment at a time


When payments are unequal, we abandon the shortcut and return to first principles. The present value of an irregular stream is simply the sum of the present values of its individual cash flows, each discounted by its own number of periods:


$PV = \sum_{t=1}^{N} \frac{CF_t}{(1+r)^t} = \frac{CF_1}{(1+r)^1} + \frac{CF_2}{(1+r)^2} + \cdots + \frac{CF_N}{(1+r)^N}$← PreviousAnnuities and PerpetuitiesNext →Measuring a Single Return: Holding-Period, Annualizing, Nominal vs Real•*The chapter ends by puncturing the "you pay more than double in interest" line: it persuades precisely because it ignores time value, comparing undiscounted dollars across decades, the very instinct an analyst must unlearn. Next we turn to measuring the return an investment actually delivered, where the surprises run subtler than they look. Want to chase them together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 6: Measuring a Single Return: Holding-Period, Annualizing, Nominal vs Real


You bought a stock at the start of the year, collected a dividend, and sold it months later for more than you paid. Simple question: what was your return? It sounds like the most basic calculation in finance, and in one sense it is. But hidden inside that innocent question are three traps that catch careful people. The first is forgetting that a return is more than a price change. The second is comparing returns measured over different lengths of time as if they were the same. The third, the most insidious, is mistaking the dollars you earned for the *purchasing power* you gained.


This chapter measures a single investment's return cleanly, and disarms all three traps. Returns are the raw material of everything that follows: the averages of Chapter 7, the performance judgments of Chapter 8, and every statistic in the second half of the book takes returns as its input. Get the measurement right here, or everything built on it inherits the error.


## 6.1 The holding-period return


The total return from holding an investment over some period has two sources, not one: the change in its price, *and* any income it paid you along the way (a dividend on a stock, a coupon on a bond). Leaving out the income is the first trap, and it is shockingly common. The **holding-period return** (HPR) captures both:


$\text{HPR} = \frac{P_1 - P_0 + I_1}{P_0}$← PreviousUneven Cash Flows, Net Present Value, and Solving for the UnknownNext →Averaging Returns: Arithmetic vs Geometric•*That headline annualizing a single 5% month into a dazzling yearly figure—the math is exact, the implied forecast nearly meaningless. Next time we hit a number like that, want to check together what window it was actually computed from?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 7: Averaging Returns: Arithmetic vs Geometric


A fund manager shows you a track record: up 50% one year, down 50% the next. "On average," she says, "I broke even, the average of +50% and −50% is zero." It sounds right. It is also catastrophically wrong. If you had invested 100 USD, the first year took you to 150 USD, and the second year, a 50% loss on 150 USD, took you down to 75 USD. You did not break even. You lost a quarter of your money.


So what went wrong with the "average"? Nothing, except that it answered a different question than the one you cared about. There are two legitimate ways to average a series of returns, and they answer genuinely different questions. Confusing them, as the manager did (perhaps innocently, perhaps not), produces numbers that are either meaningless or misleading. This chapter draws the line cleanly: the arithmetic mean, the geometric mean, why they differ, and which one to trust for which question.


## 7.1 The arithmetic mean return


The **arithmetic mean** return is the familiar average: add the returns and divide by how many there are.


$\bar{r}_{\text{arithmetic}} = \frac{r_1 + r_2 + \cdots + r_n}{n}$← PreviousMeasuring a Single Return: Holding-Period, Annualizing, Nominal vs RealNext →Money-Weighted vs Time-Weighted Return•*That closing corollary is worth sitting with: for a given expected return, less volatility means more compounded wealth, so risk itself has a cost. It's the seed of portfolio theory—and the cue to go measure risk next. Want to follow the thread together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 8: Money-Weighted vs Time-Weighted Return


A fund manager and one of her investors are looking at the same fund over the same two years, and they cannot agree on its return. The manager says the fund earned a positive return; she has the per-period numbers to prove it. The investor says he lost money; he has his account statements to prove it. Neither is lying. Neither has made an arithmetic error. They are computing two different, equally legitimate returns that answer two different questions, and in this case the answers disagree in sign.


This is the last and subtlest puzzle in the measurement of returns, and resolving it is genuinely important: performance-reporting standards in the investment industry exist largely to specify *which* return is reported, so that funds cannot flatter themselves by choosing the favorable one. By the end of this chapter you will know both returns, why they can diverge, and which question each one honestly answers.


## 8.1 The setup that splits the two returns


The two returns coincide when no money flows in or out during the measurement period. They split apart the moment the investor *adds to or withdraws from* the account partway through, because then the amount of money exposed to each period's return is no longer constant. Here is a clean, deliberately simple scenario we will carry through the whole chapter.


- **Time 0:** the investor deposits 100 USD into the fund.
- **During year 1:** the fund earns +10%, so the account grows from 100 USD to 110 USD by the end of year 1.


The investor put in 200 USD of his own money in total (100 USD at the start, 100 USD after year 1) and ended with 199.50 USD. So he is down 0.50 USD. Yet the fund itself had an up year and a down year that, compounded, were net positive. How can the investor lose money on a fund that made money? The answer is *timing*: he had roughly twice as much money riding on the bad year as on the good one. The two returns below make this precise.


## 8.2 The time-weighted return: judging the manager


The **time-weighted return** (TWR) measures the performance of the fund *per dollar invested in each period*, deliberately stripping out the effect of when the investor added or removed money. It does this by computing the return *within* each sub-period (between cash flows), when the invested amount is constant, and then geometrically linking those sub-period returns, exactly the geometric mean of Chapter 7.


In our scenario the cash flow at the end of year 1 splits the timeline into two clean sub-periods, each with its own return:


Link them geometrically and annualize:


$\text{TWR} = \left[(1 + 0.10)(1 - 0.05)\right]^{1/2} - 1 = (1.045)^{1/2} - 1 = 1.02225242 - 1 \approx 2.23\% \text{ per year}$2−1+2.99666...=0.99833

---

# Chapter 9: Describing Data I: Central Tendency


An analyst pulls last year's total compensation for the five people on a trading desk: 50,000, 55,000, 60,000, 65,000, and 300,000 USD (the last figure belongs to the star trader). A journalist calls and asks, "What does a typical person on that desk earn?" The analyst could answer "106,000 USD" (the average) or "60,000 USD" (the middle value). Both are correct summaries of the same five numbers. One of them is deeply misleading. Which, and why, is the subject of this chapter.


We are now past measuring single investments and into *describing data*, a whole dataset of returns, prices, or any quantity. The first question we ask of any dataset is: where does it *center*? It sounds simple, the average, surely, but "the center" turns out to have several legitimate meanings, and choosing the wrong one is how statistics most often misleads, sometimes innocently, sometimes deliberately. This is the start of a four-chapter arc (Chapters 9 through 12) on summarizing and relating data, the descriptive backbone the entire inferential second half of the book will stand on.


## 9.1 The three classic measures of center


**The mean** (arithmetic mean) is the sum of the values divided by their count:


$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i = \frac{x_1 + x_2 + \cdots + x_n}{n}$← PreviousMoney-Weighted vs Time-Weighted ReturnNext →Describing Data II: Dispersion•*The chapter ends pointing right at it: the gap between mean and median is exactly where misleading-but-technically-true claims hide. The honest move is to report both, so the audience sees the skew. Next "average" ad we meet, want to ask it for the median together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 10: Describing Data II: Dispersion


Two investment funds report the same average annual return: 10%. An investor, told only that, might think them equally good. But suppose Fund A's yearly returns were 9%, 10%, 11%, 10%, while Fund B's were −15%, 35%, −10%, 30%. Both average 10%. No one who saw the actual numbers would call them equally good. Fund A is a smooth, predictable ride; Fund B is a roller coaster that happened to end at the same place. The difference between them is not their center, it is their *spread*, and in finance, spread has a name you already half-know: **risk**.


This chapter measures spread. It is one of the most consequential chapters in the book, because the standard deviation we build here is, for better or worse, the dominant measure of risk in all of finance. Along the way we meet a small piece of mathematics that puzzles nearly every student the first time, why a sample's variance is divided by $n-1$
## 10.1 The crude measures: range and mean absolute deviation


The simplest measure of spread is the **range**: the largest value minus the smallest. For Fund B above, the range is $35\% - (-15\%) = 50\%$
A better idea uses *every* point: measure how far each observation sits from the center, on average. The natural first attempt is the **mean absolute deviation** (MAD), the average of the absolute distances from the mean:


$\text{MAD} = \frac{1}{n}\sum_{i=1}^{n} |x_i - \bar{x}|$

---

# Chapter 11: The Shape of Data: Skewness and Kurtosis


In the autumn of certain years, stock markets do something the textbooks of an earlier era said should almost never happen: they fall 20% or more in a single day. By the standard bell-curve model, a move that size is so many standard deviations away from normal that it should occur perhaps once in the lifetime of the universe. Yet such days have happened more than once in living memory. Either the universe is extraordinarily unlucky, or the bell curve is the wrong map of how markets actually move. It is the wrong map, and this chapter is about the two features of a distribution's *shape* that reveal exactly how it goes wrong: **skewness** and **kurtosis**.


We have located data's center (Chapter 9) and measured its spread (Chapter 10). But two distributions can share a mean and a standard deviation and still look completely different, one symmetric, one lopsided; one with thin tails, one with fat ones. Shape is the third descriptive question, and for a risk manager it may be the most important, because risk lives in the tails. This chapter is where **Thread C** announces itself in full: the comforting normal distribution is an *approximation*, and skewness and kurtosis are the precise ways reality departs from it.


## 11.1 Skewness: the lopsided distribution


A distribution is **symmetric** if its left and right halves mirror each other around the center. Many idealized distributions (the normal above all) are symmetric. Real data, especially financial data, often are not. **Skewness** measures the *asymmetry* of a distribution, the degree and direction in which one tail is stretched longer than the other.


- **Positive (right) skew:** a long tail stretching toward *high* values, with most observations bunched at the low end. The rare large values pull the mean to the right.
- **Negative (left) skew:** a long tail stretching toward *low* values, with most observations bunched at the high end. The rare large *losses* pull the mean to the left.


You already met the fingerprint of skew in Chapter 9: the relationship between mean, median, and mode. For a typical unimodal distribution, the mean is the most sensitive to the stretched tail, the mode the least, and the median sits between. So:


$\text{Positive skew: } \text{mean} > \text{median} > \text{mode}$← PreviousDescribing Data II: DispersionNext →Covariance and Correlation•*Knowing where your model is wrong beats a model that's never wrong, because the latter doesn't exist. Next chapter moves from one variable to two, covariance and correlation, the foundation diversification is built on. Want to keep going together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: Covariance and Correlation


Here is a fact that sounds like magic and is merely mathematics: you can combine two *risky* assets into a portfolio that is *less* risky than either one alone. Not lower-returning, less risky. This is the closest thing to a free lunch that finance offers, and it is the entire reason diversification works. But it depends on a quantity we have not yet measured. Everything so far, center, spread, shape, has described a *single* variable. Diversification is about how *two* variables move *together*, and that is what this chapter measures: **covariance** and its famous standardized cousin, **correlation**.


This is the climax of the descriptive-statistics block and a hinge for everything after it. Covariance is the raw ingredient of portfolio variance (Chapter 14) and the engine of regression (Chapter 19). Correlation is one of the most used, and most abused, numbers in all of finance. We will build both carefully, and then spend real effort on their two great warnings, because misunderstanding correlation has cost investors more money than almost any other statistical error.


## 12.1 Covariance: do they move together?


Take two variables measured over the same periods, say the returns of two stocks. In each period, each return deviates from its own mean. Covariance asks a simple question: **when one is above its mean, does the other tend to be above its mean too?**


The construction is elegant. For each period, multiply the two deviations together:


$\text{Cov}(X,Y) = \frac{1}{n-1}\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})$
$Y$

---

# Chapter 13: The Language of Probability


Up to now we have described data we already *have*: returns that happened, prices that were observed. But an analyst's real job faces the other direction, toward outcomes that have *not* happened yet. Will this bond default? Will the market rise next quarter? Given that inflation came in high, how likely is a rate increase? These are questions about *uncertainty*, and to reason about them rigorously, you need a precise language. That language is **probability**, and like any language it has a grammar, a small set of rules that, used correctly, keep you from talking nonsense about chance.


This chapter teaches that grammar. It is less computational than the last few, but do not mistake gentleness for unimportance: nearly every error people make about risk, in finance and in daily life, is a *grammatical* error in probability, confusing the chance of A given B with the chance of B given A, adding probabilities that should not be added, or assuming independence that does not hold. Get the grammar right and the rest of the book's inferential machinery, expected value, distributions, confidence intervals, hypothesis tests, has a sound foundation. Get it wrong and everything built on top inherits the confusion.


## 13.1 What a probability is


A **probability** is a number between 0 and 1 that measures how likely an event is. A probability of 0 means the event cannot happen; 1 means it is certain; 0.5 means it is as likely to happen as not. (Probabilities are often stated as percentages, 0.30 and "30%" are the same thing.) The probabilities of a set of outcomes that is both mutually exclusive *and* exhaustive must sum to 1, because exactly one of them must happen.


Where do the numbers come from? Broadly, three sources, and it helps to know which you are using:


- **Empirical** probability, from the relative frequency in data: if a stock rose in 130 of the last 200 months, an empirical estimate of its monthly rise probability is $130/200 = 0.65$
**A priori** probability, from reasoning about equally likely cases: a fair die shows a 4 with probability $1/6$
**Subjective** probability, an informed degree of belief when neither frequency nor symmetry is available: an analyst's "I'd put 70% odds on this merger closing." Much of finance runs on subjective probabilities, which is honest as long as they obey the same grammar as the other kinds.


A useful companion to probability is **odds**. The odds *for* an event are the ratio of the probability it happens to the probability it does not: $\text{odds} = P/(1-P)$
## 13.2 Three kinds of probability: unconditional, conditional, joint


The grammar of probability begins with distinguishing three questions that beginners routinely blur.


**Unconditional (marginal) probability**, $P(A)$
**Conditional probability**, $P(A \mid B)$
**Joint probability**, $P(A \cap B)$
These three are tightly linked, and confusing them is the cardinal sin of probabilistic reasoning. The most dangerous confusion is between $P(A \mid B)$
## 13.3 The multiplication rule: joint from conditional


How are joint and conditional probabilities connected? By the **multiplication rule**, which is almost a restatement of what "conditional" means:


$P(A \cap B) = P(A \mid B)\, P(B)$← PreviousCovariance and CorrelationNext →Expected Value, Bayes' Rule, and Portfolio Mathematics•*The history of crises is largely a history of multiplying probabilities that shouldn't be multiplied, treating one big bet on a common factor as many independent small ones. Next chapter puts this grammar to work: expected value, Bayes, and portfolio math. Coming?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Expected Value, Bayes' Rule, and Portfolio Mathematics


Probability, on its own, describes uncertainty. This chapter turns it into *decisions*. Three tools do the turning, and each is a workhorse of professional finance. **Expected value** collapses a whole range of uncertain outcomes into a single best-guess number, and its companion, the **variance of a random variable**, measures the risk around that guess. **Bayes' rule** corrects the most common reasoning error in all of risk assessment: getting the direction of conditioning backward. And **portfolio mathematics** finally delivers on the promise made back in Chapter 12, the exact formula by which combining imperfectly-correlated assets reduces risk, the mathematical core of diversification and the gateway to the entire portfolio-management volume.


This is the payoff chapter of the probability block. Everything in Chapter 13 was grammar; here we write sentences that move money.


## 14.1 Expected value: the probability-weighted outcome


A **random variable** is a quantity whose value is uncertain, a stock's return next year, a project's payoff. When the possible outcomes and their probabilities are known, the **expected value** $E[X]$
$E[X] = \sum_{i=1}^{n} p_i \, x_i = p_1 x_1 + p_2 x_2 + \cdots + p_n x_n$

---

# Chapter 15: Probability Distributions: the Normal, the z-Score, and the Lognormal


A probability *distribution* is the full picture of an uncertain quantity: not just its expected value and variance, but the entire map of which outcomes are possible and how likely each is. Chapter 14 gave us the center and the spread; this chapter gives us the whole shape, and with it the ability to answer questions no single summary can: what is the probability a return falls below −10%? What return marks the worst 5% of outcomes? These are *distributional* questions, and they are the daily bread of risk management.


Two distributions dominate finance, and this chapter builds both. The **normal distribution**, the famous bell curve, is the workhorse of statistics, and its standardizing tool, the **z-score**, converts any normal question into a single universal scale. The **lognormal distribution** is the normal's quieter but essential cousin, the right way to model asset *prices*. Throughout, Thread C hums in the background: these distributions are powerful, beautiful maps, and knowing where they fit the territory, and where they don't, is the real skill.


## 15.1 Discrete versus continuous


Distributions come in two kinds. A **discrete** distribution describes a variable that takes separate, countable values, the number of bonds in a portfolio that default (0, 1, 2, …), the outcome of a die. Each value has a probability, and the probabilities sum to 1. A **continuous** distribution describes a variable that can take *any* value in a range, a return that could be 7%, or 7.001%, or 7.0013%. Here, no single exact value has positive probability (there are infinitely many), so probability is described by *areas* under a curve: the probability that the variable falls in an *interval* is the area beneath the distribution's curve over that interval, and the total area under the whole curve is 1.


Returns and prices are naturally continuous, so the continuous distributions, above all the normal, are what we need. The key mental shift is this: for a continuous variable, *probability is area*. We never ask "what is the probability the return is exactly 8%?" (effectively zero); we ask "what is the probability the return is below 8%, or between 5% and 11%?", and we answer by measuring area.


## 15.2 The normal distribution


The **normal distribution** is the symmetric, bell-shaped curve that arises everywhere in statistics. It is completely described by just *two* numbers: its mean $\mu$
- **Symmetric** about the mean, so mean = median = mode, and skewness is zero.
- **Bell-shaped**, with most of the probability near the center and progressively less in the tails.
- **Fully pinned down by $\mu$ alone, no other information is needed to draw it exactly.
- Its tails are *thin*, probability drops off very fast as you move away from the center (the kurtosis is exactly 3, excess kurtosis 0, Chapter 11).


That last point is the seed of Thread C's warning, which we will return to: the normal's thin tails are precisely where it misdescribes real financial returns, which are fat-tailed (leptokurtic). But for an enormous range of "ordinary" questions, the normal is an excellent and tractable model, and its dominance is no accident, the central limit theorem of Chapter 16 will explain *why* normality arises so often.


## 15.3 The empirical rule: the shape you should memorize


Because the normal distribution is fixed by $\mu$


These few numbers let you answer a surprising range of questions by hand. If returns are normal with mean 8% and standard deviation 12%, then about 68% of years fall between −4% and 20% ($8 \pm 12$
## 15.4 The z-score: one scale for all normals


There are infinitely many normal distributions, one for every $\mu$
$z = \frac{x - \mu}{\sigma}$← PreviousExpected Value, Bayes' Rule, and Portfolio MathematicsNext →From One Sample to the World: Sampling, the CLT, and Standard Error•*The mature analyst trusts the normal in the body but treats its tail claims as fiction: believe it where it's reliable, distrust it precisely where it isn't. That zonal discipline is Thread C's practical resolution. Next, the central limit theorem opens the second half. Come along?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: From One Sample to the World: Sampling, the CLT, and Standard Error


Every important question in investing is about a population you can never fully see. What is a fund's *true* average monthly return, the one it would show over an infinity of months? What is the *real* default rate of a class of bonds? What is the *actual* relationship between two variables across all of market history? You will never have the whole population. You have a *sample*: a few years of returns, a few hundred bonds, a slice of history. And from that limited slice you must make a claim about the whole.


This is the central problem of *statistical inference*, the work of the entire rest of the book, and it is **Thread B** brought to its full statement: *a sample is not the population, so every claim drawn from a sample carries uncertainty.* The miracle is that this uncertainty is not formless. It has a precise, knowable structure, and one theorem, the **central limit theorem**, tames it so completely that it makes reliable inference possible at all. By the end of this chapter you will understand why a sample mean is trustworthy, exactly how trustworthy, and why gathering more data helps, but with diminishing returns.


## 16.1 Parameters and statistics: the world and your glimpse of it


First, vocabulary that keeps the whole subject straight. A **parameter** is a fixed (usually unknown) number describing the *entire population*: the population mean $\mu$
The crucial fact is that a statistic *varies from sample to sample*. Draw five years of a fund's returns and compute the average; draw a *different* five years and you get a *different* average. Neither equals the true $\mu$
## 16.2 The sampling distribution of the sample mean


Here is the conceptual leap that unlocks everything. Imagine drawing many independent samples of the same size $n$
You will never actually draw thousands of samples, but the *idea* of this distribution is what lets us quantify sampling error. If we know how spread out the sampling distribution is, we know how far our single observed $\bar{x}$
## 16.3 The central limit theorem


The **central limit theorem** (CLT) is one of the most remarkable results in all of mathematics, and the foundation of practical statistics. It says:


> For a sufficiently large sample size $n$, **regardless of the shape of the population distribution.**

---

# Chapter 17: Confidence Intervals and the Student's t


An analyst studies a fund and reports: "Its average monthly return is 1.2%." It sounds authoritative, and it is also, by itself, dishonest, not because the number is wrong, but because it pretends to a precision the data cannot support. The 1.2% is a *sample* mean, computed from a limited stretch of history. The fund's *true* long-run mean could be 0.8%, or 1.6%; the sample mean is only an estimate, and an estimate without a stated margin of error hides exactly the uncertainty that Chapter 16 taught us is always there.


This chapter fixes that dishonesty. Instead of a single number (a **point estimate**), we report a *range* (an **interval estimate**) along with how confident we are that the range contains the truth. This is the **confidence interval**, one of the most useful and most misunderstood tools in all of statistics. Building it is the direct payoff of the central limit theorem, and it requires one new distribution, the **Student's t**, for the very common case of a small sample. This is **Thread B** made practical: not just "the sample is uncertain," but "here, precisely, is the band where the truth probably lies."


## 17.1 From a point to an interval


A **point estimate** is a single best-guess value for a parameter: the sample mean $\bar{x}$
An **interval estimate** wraps the point estimate in a margin of error, producing a range that probably contains the true parameter. The logic flows straight from the standard error. The CLT told us the sample mean is normally distributed around the true $\mu$. So the true $\mu$

---

# Chapter 18: Hypothesis Testing: Disciplining a Claim


A manager claims her strategy earns a positive average return. A researcher claims two assets are correlated. A risk officer claims volatility has risen. Each is a *claim about a population parameter*, made from sample data, and each could be true skill or pure chance dressed up as skill. How do you tell the difference rigorously, rather than by gut feel or by whoever argues most confidently? You subject the claim to a **hypothesis test**: a formal procedure that asks whether the data are too surprising to be explained by chance alone.


Hypothesis testing is the disciplined heart of statistical inference and the inferential capstone of this book. It is also widely misunderstood and misused, so we will build it carefully, with as much attention to what it does *not* prove as to what it does. It is the final and most rigorous form of **Thread B**: not just estimating a parameter (Chapter 17), but putting a specific *claim* about it on trial against the evidence, with explicit rules about the burden of proof and the kinds of errors you might make.


## 18.1 The two hypotheses: the claim on trial


Every hypothesis test pits two opposing statements against each other.


The **null hypothesis** ($H_0$
The **alternative hypothesis** ($H_a$
The structure is deliberately, and importantly, asymmetric, like a courtroom. The null hypothesis is "innocent until proven guilty"; we assume it and ask whether the data are strong enough to *reject* it "beyond a reasonable doubt." The burden of proof is on the alternative. This asymmetry exists to protect against the seductive error of seeing patterns in noise: we do not credit a claim of skill or effect unless the evidence against pure chance is compelling. Defaulting to "nothing special" is a discipline against fooling ourselves.


**One-tailed or two-tailed?** If the alternative has a *direction* ("the mean is *greater than* zero"), the test is **one-tailed**, looking for evidence in one direction only. If the alternative is merely "different" ("the mean is *not equal to* zero," either higher or lower), it is **two-tailed**, looking in both directions. The choice must be made *before* seeing the data, based on the question, choosing a tail after peeking at the data to get a more favorable result is a form of cheating that invalidates the test.


## 18.2 The test statistic: measuring surprise


The engine of the test is the **test statistic**, which measures how far the observed sample result sits from what the null hypothesis predicts, *in units of standard error*. For a test about a mean, it is:


$t = \frac{\bar{x} - \mu_0}{\text{SE}} = \frac{\bar{x} - \mu_0}{s/\sqrt{n}}$

---

# Chapter 19: Simple Linear Regression: Fitting a Line


Chapter 12 measured *whether* two variables move together (correlation). This chapter asks the next, more powerful question: *what is the relationship, exactly, and can I use it to predict?* If I know a stock tends to move with the market, can I estimate how much the stock will move for a given market move? If a fund's returns relate to interest rates, can I draw the line that best captures that relationship and read predictions off it? The tool that does this is **simple linear regression**, and it is the natural culmination of the entire book: it takes the descriptive idea of co-movement (Chapter 12) and fuses it with the inferential machinery of estimation and testing (Chapters 16 through 18) to produce a usable, quantified, and honestly-caveated relationship between two variables.


We treat regression *in concept*, as the prompt and the exam intend, not as a derivation-heavy econometrics course. The goal is for you to understand what a regression *does*, how to read its key outputs (slope, intercept, $R^2$
## 19.1 The idea: the line of best fit


Picture a scatterplot of two variables: a stock's monthly return (call it $Y$
$\hat{Y} = b_0 + b_1 X$

---

# Chapter 20: The Analyst's Quantitative Toolkit


You have built a great deal. Nineteen chapters ago, a dollar today versus a dollar next year was a puzzle; now you can value any cash-flow stream, measure any return correctly, describe any dataset, reason about uncertainty, and fit and test a relationship between variables. This final chapter does three things. It resolves the three threads into the big ideas they always were. It works mixed, exam-style problems that cross chapter boundaries, the way real questions and real analysis actually do. And it lays out an honest plan for turning this book into exam readiness, paired with the official current materials. The goal of a capstone is not to teach something new but to let you *see the whole*, and to send you forward able to set up and interpret a quantitative problem cold.


## 20.1 The three threads, resolved


The book was built around three ideas that kept returning in new clothes. Name them one last time, fully grown.


**Thread A, a dollar moved through time.** It began as the future and present value of a single dollar (Chapter 2) and became, with no new idea, the value of a stream and a perpetuity (Chapter 4), a net present value (Chapter 5), the internal rate of return that *is* the money-weighted return (Chapter 8), and the discounting of an *expected* cash flow (Chapter 14). Almost every valuation in all of finance, bonds, equities, projects, is this one motion, compound forward or discount back, applied to more or less complicated cash flows. When a later volume prices a bond, you will recognize it instantly: a stream of dollars moved through time.


**Thread B, from one sample to a claim about the world.** It began as a quiet correction, why a sample variance divides by $n-1$
**Thread C, the model is a map, not the territory.** It surfaced wherever a tool's assumptions could fail: the fat tails the normal distribution ignores (Chapters 11, 15), the linear-only blindness of correlation (Chapter 12), the independence that defaults cannot be assumed to have (Chapter 13), the conditions the central limit theorem needs (Chapter 16), the many assumptions a regression makes (Chapter 19). Every model in this book is a powerful, useful approximation, and a professional uses each one fully while knowing exactly where it breaks, trusting it in the center, distrusting it in the tails, and never mistaking a confident-looking number for the truth.


These three are the real content of the book. The formulas are their vocabulary; the threads are what they *mean*.


## 20.2 Mixed problems: the way real questions come


Exam questions, and real analysis, rarely respect chapter boundaries. They hand you a situation and expect you to assemble the right tools. Here are worked problems that cross the book, the most important practice of all.


### Worked Example 20.1: Judging a track record (Chapters 7, 10, 16, 17)


A fund reports five annual returns (cleanly measured holding-period returns, in the sense of Chapter 6): 8%, −4%, 12%, 6%, 18%. (a) What compound annual return did an investor actually earn? (b) What is the fund's return volatility? (c) Can we conclude the fund's true mean return differs from zero?


**(a) Realized performance, geometric mean (Chapter 7).** Chain the growth factors:


$(1.08)(0.96)(1.12)(1.06)(1.18) = 1.45244897$.

---