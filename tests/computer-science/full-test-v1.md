# SignalProof Computer Science Full Test (Version 1)

## Candidate Instructions
- Total time: 10 hours across 2 days.
- Allowed materials: non-programmable calculator, one printed formula sheet (provided by proctor).
- No internet, no personal notes, no AI tools.
- Section A (MCQ): 24 questions, 2 points each.
- Section B (Written): 8 questions, 5 points each.
- Section C (Design + practical reasoning): 4 questions, 8 points each.
- Total points: 120. Recommended passing threshold: 90 with no section below 60%.

## Section A: Multiple Choice (24 x 2 = 48 points)

1. Which recurrence has solution Θ(n log n)?
   A. T(n)=2T(n/2)+n  B. T(n)=T(n/2)+n  C. T(n)=3T(n/2)+n  D. T(n)=T(n-1)+1
2. In a red-black tree, every path from root to NIL has equal:
   A. length  B. number of red nodes  C. black height  D. key sum
3. Dijkstra's algorithm is invalid when edge weights can be:
   A. zero  B. positive  C. negative  D. integer
4. Which structure gives O(1) average lookup and O(n) worst case?
   A. AVL tree  B. hash table with chaining  C. binary heap  D. skip list
5. In virtual memory, a TLB primarily reduces:
   A. page fault rate  B. context switch cost  C. address translation latency  D. disk seek time
6. A process in "blocked" state is waiting for:
   A. CPU quantum  B. I/O or event completion  C. scheduler tick  D. cache refill
7. Which scheduling policy can minimize average waiting time when burst lengths are known?
   A. FCFS  B. Round-robin  C. SJF  D. Priority with aging
8. A deadlock requires all of the following except:
   A. mutual exclusion  B. hold and wait  C. preemption allowed  D. circular wait
9. In TCP, congestion window growth during congestion avoidance is approximately:
   A. exponential per RTT  B. linear per RTT  C. constant  D. random
10. CAP theorem states that under network partition, a distributed system must trade off between:
    A. consistency and availability  B. durability and isolation  C. throughput and latency  D. scaling and security
11. A serializable schedule is one that is equivalent to:
    A. any ACID schedule  B. a conflict-free schedule  C. some serial schedule  D. a deadlock-free schedule
12. In B+ trees, internal nodes store mostly:
    A. complete records  B. keys and child pointers  C. hash buckets  D. only sibling pointers
13. Which HTTP status indicates unauthorized (authentication required)?
    A. 301  B. 401  C. 403  D. 429
14. In symmetric cryptography, the major key-management challenge is:
    A. slow encryption  B. secure key distribution  C. no integrity support  D. no randomness needed
15. Time complexity of union-find with path compression and union by rank is approximately:
    A. O(log n)  B. O(alpha(n)) amortized  C. O(1) worst case  D. O(n)
16. Which statement about Raft is true?
    A. Multiple leaders per term are expected
    B. Leader election uses randomized timeouts
    C. Followers can commit entries independently
    D. It avoids logs entirely
17. In eventual consistency systems, read-your-writes consistency guarantees:
    A. globally linearizable reads
    B. a client sees its own completed writes
    C. writes always conflict
    D. no stale data ever appears
18. Big-O of heap sort in worst case is:
    A. O(n)  B. O(n log n)  C. O(log n)  D. O(n^2)
19. Which SQL isolation level still permits phantom reads?
    A. Serializable  B. Repeatable Read (in standard model)  C. Snapshot serializable  D. Strict serializable
20. The main purpose of a Bloom filter is:
    A. exact set membership  B. approximate membership with false positives  C. indexing by range  D. strong encryption
21. In OAuth2, a refresh token is used to:
    A. sign JWTs  B. re-authenticate server certificates  C. obtain new access tokens  D. rotate DNS keys
22. Which failure detector assumption is required for solving consensus in fully asynchronous systems with crashes?
    A. perfect clocks  B. no failure detector can guarantee deterministic termination (FLP context)  C. Byzantine quorums  D. synchronized disks
23. A race condition occurs when program correctness depends on:
    A. compiler flags  B. non-deterministic execution order  C. recursion depth  D. memory alignment only
24. For immutable persistent data structures, updates typically:
    A. mutate in-place only
    B. copy full structure always
    C. share unchanged structure with path copying
    D. require GC to be disabled

## Section B: Written Response (8 x 5 = 40 points)

25. Give pseudocode for topological sort using Kahn's algorithm and analyze complexity.
26. Explain how copy-on-write works in modern operating systems and where it improves performance.
27. Compare optimistic concurrency control and two-phase locking for OLTP workloads.
28. Describe an LRU cache implementation with O(1) get and put operations.
29. Explain how TLS establishes a secure channel and where certificate validation can fail.
30. Derive the expected lookup complexity for skip lists under random level assignment.
31. Explain the difference between at-least-once and exactly-once semantics in distributed messaging.
32. Propose a test strategy (unit, integration, property, fuzz) for a parser handling untrusted input.

## Section C: Design and Practical Reasoning (4 x 8 = 32 points)

33. Design a URL shortener service for 50M new URLs/day with 99.9% availability. Include storage, ID generation, hot-key mitigation, and failure handling.
34. Design an event ingestion pipeline for IoT telemetry (200k events/sec). Specify partitioning strategy, ordering guarantees, replay strategy, and retention policy.
35. You inherit a monolith with recurring memory leaks and intermittent latency spikes. Provide a 90-day technical plan with measurable milestones and rollback safety.
36. Design an online coding assessment engine that prevents plagiarism while preserving candidate privacy. Include architecture, anti-cheating checks, and appeal process.

## Scoring Guidance (for graders)
- Section A: binary scoring.
- Section B: 0-5 rubric each (correctness, completeness, complexity reasoning, clarity).
- Section C: 0-8 rubric each (architecture fit, tradeoff quality, risk management, feasibility).
