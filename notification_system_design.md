
# Notification System Design

## Stage 1 - APIs

### Get Notifications

GET /notifications

### Create Notification

POST /notifications

### Mark Notification as Read

PATCH /notifications/{id}/read

### Delete Notification

DELETE /notifications/{id}

## Real-Time Delivery

Frontend clients connect using WebSockets.

Flow:

User → API Gateway → Notification Service → Database

Notification Service → WebSocket → User

---

## Stage 2 - Database Design

### Students Table

* id
* name
* email

### Notifications Table

* id
* student_id
* notification_type
* message
* is_read
* created_at

Indexes:

* student_id
* is_read
* created_at

---

## Stage 3 - Query Optimization

Problem:

SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;

Solution:

CREATE INDEX idx_notifications
ON notifications(studentID, isRead, createdAt DESC);

---

## Stage 4 - Scaling

* Pagination
* Redis Cache
* Infinite Scroll
* WebSocket Push Notifications

---

## Stage 5 - Bulk Notification Processing

Architecture:

HR → Queue (Kafka/RabbitMQ) → Workers → Notification Service

Advantages:

* Parallel processing
* Retry mechanism
* Fault tolerance
* High throughput

---

## Stage 6 - Prioritization Algorithm

Priority Weights:

* Placement = 3
* Result = 2
* Event = 1

Formula:

priorityScore =
(typeWeight × 1000) − ageInHours

Implementation:

* Min Heap
* Priority Queue
* Top 10 Notifications

Complexity:

O(n log 10)
