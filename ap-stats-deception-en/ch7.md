# Chapter 7: Voluntary Response Bias — Why Opt-In Polls Are Worthless


A local news station runs an evening segment about a controversial city ordinance. At the end, the anchor reads the camera: "Text YES to 12345 if you support the ordinance, NO if you oppose it. We'll share results at 11 o'clock." Two hours later, the anchor reports: "62% of you said NO. The voice of the people has spoken."


The 62% is computed correctly from the texts received. Approximately none of what the anchor said about it is true. The "voice of the people" was not asked. A subset of viewers who happened to be watching the segment, who had strong enough feelings to text, and whose feelings happened to be negative enough to motivate texting, was asked. The 62% describes that subset. It is not an estimate of any larger group's opinion.


The mechanism is *voluntary response bias*, the most common form of selection bias in popular contexts. This chapter takes it up in detail. Like all chapters in this layer, it is partly an exercise in naming a specific failure mode so you can recognize it on sight.


## 7.1 The Defining Mechanism


### Definition: Voluntary Response Bias


**Voluntary response bias** arises when sample inclusion depends on the unit deciding to participate, and the decision is correlated with the outcome being measured.


In plain language: voluntary response bias is what happens when *people pick themselves* to be in your sample, and the picking is influenced by the very thing you're asking about.


It is a special case of selection bias (Chapter 6), where the selection mechanism is explicitly "the unit chose to be in." The decision is correlated with the outcome whenever the outcome itself affects the decision to participate. Two engines are usually at work.


**Engine 1: Intensity of opinion.** People with strong opinions are more likely to participate than people with mild opinions. A 5-minute survey about a city ordinance feels worth doing if you feel strongly about it. If you don't, the survey is just an interruption. Across many participants, this produces a sample dominated by people at the extremes of the opinion distribution. The middle of the distribution is missing.


**Engine 2: Issue-specific motivation.** People with one particular kind of opinion are more likely to participate than people with the other kind. If a survey is framed as "tell the city government how you feel about this ordinance," the people most likely to respond are those who want to influence the government. Whether that direction is for or against depends on the framing and on which side feels more politically activated. Either way, the sample's distribution is shifted away from the population's distribution.


Both engines operate in most voluntary-response settings. The combined effect is often very large: the sample's mean on the outcome can differ from the population's by 20 to 40 percentage points or more, in unpredictable directions.


## 7.2 The Most Common Manifestations


Voluntary response bias takes several common forms, each worth recognizing by sight.


### 7.2.1 Opt-In Online Polls


A website asks visitors to vote on a question. Only people who are on the website that day, and who choose to vote, are in the sample. The "online poll" results headline on the website may be reported as if it were a survey of "Americans" or "voters" or "consumers."


These results are essentially worthless as estimates of population opinion. They are valid only as descriptions of the small subset of website visitors who voted. The subset is not random and is almost always skewed by both intensity and issue-specific motivation.


A particular pathology: organized campaigns sometimes flood opt-in polls with coordinated voters from one side. The "60% YES" result then reflects the coordination, not even the website-visitor subset's views.


### 7.2.2 Call-In Radio Polls


A radio host invites listeners to call in with their views. Only listeners who are tuned in, who have a working phone, who don't mind waiting on hold, and who feel motivated to speak publicly are in the sample. The mechanism layers intensity, demographic selection (who listens to this particular show at this hour), and willingness-to-engage. The resulting "75% of callers agreed" should not be interpreted as anything about populations larger than callers.


### 7.2.3 Mail-In Surveys With No Outreach


Some surveys send out questionnaires by mail (or email) and rely on respondents to complete and return them, with no follow-up to nonrespondents. Response rates can be very low (5 to 10 percent), and the respondents are self-selected by motivation to respond.


This is the design pattern that caused the 1936 *Literary Digest* polling disaster discussed in Chapter 2. It also describes a substantial fraction of contemporary "customer satisfaction" surveys, where a low response rate produces a self-selected sample whose composition cannot be inferred without external data.


### 7.2.4 Social Media "I Asked My Followers"


A social-media user posts a poll to their followers. Only followers who saw the post (a fraction depending on platform algorithms) and chose to vote are in the sample. The user's follower base is already a non-random subset of any larger population. The result is doubly selected.


This pattern is increasingly common in research-adjacent writing and in market-research contexts. The reported "78% of my followers prefer X" can be a reasonable description of the responding-follower subset, but it is not a population estimate, and presenting it as one (which articles sometimes do) is misleading.


### 7.2.5 Online Product Reviews


Customers who purchased a product can choose to leave a review. The average rating is computed from reviews left. The mechanism: customers who loved or hated the product are far more likely to leave a review than customers who were indifferent. The average rating reflects the rating-leaving subset.


Chapter 18 will return to this case in the context of survivorship; for now, the relevant point is that the mechanism is voluntary response, the average is precise (often computed from thousands of reviews), and the average can be quite far from what a probability sample of buyers would produce.


## 7.3 The "n = 200,000" Fallacy


A defining feature of voluntary-response polls is that they often have large $n$
The large numbers create an aura of authority. "200,000 people can't be wrong." The marketing logic is straightforward: precision scales with $\sqrt{n}$, and 200,000 is a very precise number.