# Chapter 8: When IRR Lies: IRR, Payback, and the Project-Selection Traps


A manager has two projects on her desk and can fund only one. The first promises a 50% return on the money invested; the second promises 30%. She does not need a finance degree to choose: she takes the 50% project, banks the higher return, and moves on.


She has just made a mistake that could cost her firm a fortune, and the maddening thing is that her reasoning sounds airtight. "Take the higher return" feels like the most obvious rule in finance. This chapter is about why it is *wrong* in specific, predictable situations, and about the measure that produces that seductive, sometimes-misleading "return" number: the **internal rate of return**, IRR.


IRR is intuitive, widely used, and beloved precisely because it speaks the language managers think in: a percentage return. For a single, ordinary project it gives the same accept/reject verdict as NPV, so it seems trustworthy. But it has traps, and they are not rare academic curiosities; they appear in routine decisions like the one above. The exam loves these traps because they separate candidates who *understand* capital budgeting from those who merely memorized a rule. We will define IRR, show where it agrees with NPV, then walk through each trap with worked numbers; and in every case, the resolution is the same: **when IRR and NPV disagree, NPV is right.**


## 8.1 What IRR is


### Definition: Internal rate of return (IRR)


The **internal rate of return** is the discount rate that makes a project's NPV equal to zero:


$\text{NPV} = \sum_{t=0}^{N} \frac{CF_t}{(1+\text{IRR})^t} = 0.$200230±10,