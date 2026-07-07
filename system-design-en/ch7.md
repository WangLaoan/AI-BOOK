# Chapter 7: Caching — Speed at the Cost of Freshness


SocialSnap v1 has a relational database. Users can create accounts, write posts, follow each other. The schema from Chapter 5 handles all of it: `users`, `posts`, `follows`. Life is good.


Until one of SocialSnap's posts goes viral.


On a Tuesday afternoon, a user posts something that gets picked up by a larger platform. Traffic spikes from 200 requests per second to 8,000 requests per second in the span of twenty minutes. Every request hits the database. The database CPU climbs to 100%. Queries start queuing. The p99 latency, which was 80ms on a quiet afternoon, is now 4 seconds. Users see a white screen. The viral moment that should have been SocialSnap's breakthrough becomes its most embarrassing outage.


Here is the detective's question: what is every one of those 8,000 requests actually asking for?


Almost certainly, they are all asking for the same few things. The same viral post. The same user profile. The same follower count. Thousands of users are requesting identical data from the database, and the database is computing and fetching the exact same answer thousands of times per minute.


This is waste. And the solution to this particular waste has a name: **caching**.


## 7.1 What a Cache Is — And What It Costs


Before we define caching formally, let's think about it from first principles.


The core observation: in most systems, data access is not uniformly distributed. A small fraction of data is accessed far more often than the rest. This is the Pareto principle applied to data — roughly 80% of requests touch 20% of the data. On a social platform, the data for celebrity accounts, trending posts, and the site's own homepage are accessed millions of times more often than the average user's profile.


If you are computing and fetching the same result over and over, and the result has not changed between requests — why are you fetching it again?


A cache stores the result of an expensive computation or query so that future requests for the same result can be served immediately, without repeating the work.


### Definition: Cache


A **cache** is a fast, usually in-memory storage layer that stores copies of frequently accessed data so that future requests for that data can be served faster than fetching it from the original source (typically a database or external service).


In plain language: a cache is a notepad. Instead of doing the math again every time, you write down the answer. The next time someone asks, you read from the notepad. The notepad is faster than redoing the calculation — but the notepad can get stale if the underlying answer changes.


That last sentence contains the entire tension of caching: **speed comes at the cost of freshness**.


### Cache Hit and Cache Miss


Two fundamental outcomes when a request reaches a cache:


**Cache hit:** The requested data is in the cache. Serve it directly. No trip to the database. Latency: ~1ms.


**Cache miss:** The requested data is not in the cache (either it was never cached, or it expired). Fetch from the database, store the result in the cache for next time, then serve the result. Latency: ~20-100ms (database query cost).


### Definition: Cache Hit Ratio


The **cache hit ratio** (also called **hit rate**) is the fraction of requests that are served from the cache rather than the underlying database:


$\text{Hit Ratio} = \frac{\text{Cache Hits}}{\text{Cache Hits} + \text{Cache Misses}}$← PreviousNoSQL — When the Relational Model Isn't EnoughNext →Message Queues and Event-Driven Architecture•*Cache-aside is the default; write-through and write-behind solve specific pains. Eviction policy, TTL, and stampede protection decide whether your cache saves you or sinks you. Chapter 8 solves another kind of coupling: synchronous calls between services.

Download FreeSocratopia · No reading required · No language barrier