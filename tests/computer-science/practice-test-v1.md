# SignalProof Computer Science Practice Test (Version 1)

## Instructions
- Suggested time: 3 hours.
- Section A: 12 MCQ (2 points each).
- Section B: 4 short written (5 points each).
- Section C: 2 design questions (8 points each).
- Total: 60 points.

## Section A: Multiple Choice

1. Which sorting algorithm is stable in typical implementation?
   A. Heap sort  B. Merge sort  C. Quick sort (in-place)  D. Selection sort
2. In a min-heap, the minimum element is at:
   A. any leaf  B. root  C. median index  D. last level center
3. A page fault occurs when:
   A. CPU cache misses  B. referenced page is not in RAM  C. TLB is full  D. process exits
4. Which protocol is connection-oriented?
   A. UDP  B. ICMP  C. TCP  D. ARP
5. ACID property "I" stands for:
   A. Integration  B. Isolation  C. Indexing  D. Inference
6. Which statement about hash collisions is true?
   A. Perfect hashing is always possible online
   B. Collisions are impossible with large tables
   C. Collision handling is required in practical hash tables
   D. Open addressing forbids collisions
7. Big-O worst case for binary search in sorted array:
   A. O(1)  B. O(log n)  C. O(n)  D. O(n log n)
8. A mutex primarily protects against:
   A. packet loss  B. concurrent critical-section access  C. cache misses  D. integer overflow
9. In REST APIs, idempotent methods include:
   A. POST only  B. PUT and DELETE (semantically)  C. PATCH only  D. CONNECT only
10. Which is a symmetric cipher?
    A. RSA  B. ECC  C. AES  D. Diffie-Hellman
11. If each node in a linked list points to next, reversing list in-place requires:
    A. O(n^2) operations
    B. updating pointers while traversing once
    C. extra array of size n mandatory
    D. recursion only
12. Eventual consistency most directly improves:
    A. global strict ordering
    B. availability under partition
    C. compile-time safety
    D. zero-latency reads

## Section B: Short Written

13. Explain why quicksort has O(n^2) worst-case and how randomization helps.
14. Describe producer-consumer synchronization with bounded buffer and semaphores.
15. Explain index selection for a query filtering by `customer_id` and sorting by `created_at`.
16. Describe a secure password storage scheme for web apps.

## Section C: Design

17. Design a rate limiter for public APIs with per-user and global caps.
18. Design a log search system for 5 TB/day ingestion with 30-day retention.

## Answer Key (Section A)
1. B
2. B
3. B
4. C
5. B
6. C
7. B
8. B
9. B
10. C
11. B
12. B

## Grading Notes (Sections B-C)
- Section B: score each 0-5 on correctness, depth, and precision.
- Section C: score each 0-8 on architecture quality, tradeoffs, and operational realism.
