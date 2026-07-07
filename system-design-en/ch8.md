# Chapter 8: Message Queues and Event-Driven Architecture


Consider what happens when a new user signs up for SocialSnap.


From the user's perspective: they fill out a form, click "Create Account," and a confirmation page appears. Instant. Done.


From the server's perspective: an avalanche of work. The account must be created in the database. A welcome email must be sent. A notification must be posted to any friends who linked their phone contacts. A "new user" event must be logged for analytics. The user might be enrolled in an onboarding sequence. If the user signed up via referral link, the referrer must receive credit.


In SocialSnap v2, all of this happens synchronously — in the same thread, during the same HTTP request that the user is waiting for. The user clicks "Create Account" and the server:


1. Inserts the user into PostgreSQL — 20ms
2. Sends a welcome email via the email service — 300ms
3. Logs the event to the analytics system — 50ms
4. Posts a notification to contacts — 200ms


Total: ~570ms before the user sees their confirmation page.


But what happens if the email service is down? The entire signup flow fails. The user cannot create their account because an email service — which is completely optional from the user's perspective — is unavailable.


What if the analytics system is slow? The user waits longer. Not because anything is wrong with their account creation, but because an irrelevant background service is slow.


This is the problem that **message queues** were built to solve. Not just performance — the deeper problem of inappropriate coupling between components.


## 8.1 The Problem with Synchronous Coupling


In Chapter 2, we introduced the concept of availability and how chained dependencies multiply unavailability. SocialSnap's synchronous signup flow exemplifies this exactly. The signup endpoint's availability is:


$\text{Availability} = P(\text{DB ok}) \times P(\text{Email ok}) \times P(\text{Analytics ok}) \times P(\text{Notification ok})$
**Answer:**


**Event schema:**


```
{
  "event_type": "post.liked",
  "event_id": "evt_a7f2b9c1",
  "timestamp": "2024-03-15T14:23:01Z",
  "actor_user_id": 42,
  "target_user_id": 7,
  "post_id": 1001,
  "like_id": 88921
}
```


The `event_id` (a UUID) is the idempotency key. The `like_id` is the primary key of the like in the database — also useful for deduplication.


**Producer:** The "like" API endpoint in the SocialSnap application server. When Alice likes a post, the server:


1. Inserts a row into the `likes` table (with `like_id`)
2. Publishes the `post.liked` event to the message queue
3. Returns HTTP 200 to Alice's client


**Consumer:** The Notification Service, which reads `post.liked` events and:


1. Creates a notification record for Bob (`user_id=7`)
2. Pushes the notification count update to Bob if he is online (via WebSocket, covered in Chapter 9)


**Delivery guarantee:** At-least-once. We cannot afford to lose like notifications (users notice when their notifications are missing). Duplicates are acceptable with proper idempotency.


**Idempotency design:**


The notification service checks before inserting:


```
INSERT INTO notifications (user_id, type, source_event_id, post_id, actor_id)
VALUES (7, 'post_liked', 'evt_a7f2b9c1', 1001, 42)
ON CONFLICT (source_event_id) DO NOTHING;
```


The `source_event_id` column has a unique constraint. If the same event is processed twice, the second `INSERT` silently does nothing. This is an idempotent insert — the database-level unique constraint enforces idempotency without any explicit check-before-act code.


This pattern (using the event's UUID as an idempotency key with a unique database constraint) is a clean, production-safe approach to idempotent message processing.


**Q2.** (Connects to Chapter 7's staleness discussion) The SocialSnap engineering team has a debate: the "post liked" notification consumer updates a Redis counter (`user:{user_id}:notification_count`) to show unread notifications in the UI. One engineer says, "we should also invalidate the user's cached profile from Chapter 7 when a notification arrives, so their profile page shows the correct notification count." Another says, "notification counts are not stored in the profile cache — they are separate." Who is correct, and what is the broader lesson about cache key design?


Hint
Think about what is actually stored in each cache key. The profile cache (from Chapter 7) stores what fields? Does the notification count belong there? What does this suggest about granularity?