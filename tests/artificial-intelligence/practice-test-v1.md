# SignalProof Artificial Intelligence Practice Test (Version 1)

## Instructions
- Suggested time: 3 hours.
- Section A: 12 MCQ (2 points each).
- Section B: 4 written (5 points each).
- Section C: 2 engineering/eval tasks (8 points each).
- Total: 60 points.

## Section A: Multiple Choice

1. Overfitting most often means:
   A. poor train performance and great test performance
   B. very low train error but weak generalization
   C. high bias only
   D. perfect calibration
2. Adam optimizer combines:
   A. momentum and adaptive learning rates  B. dropout and batch norm  C. SGD and k-means  D. PCA and SVD
3. Transformer attention score is commonly computed from:
   A. convolution kernels only  B. query-key similarity  C. random hash  D. token length only
4. Inference quantization primarily aims to:
   A. improve model interpretability only
   B. reduce memory and latency cost
   C. increase training data size
   D. remove need for tokenizer
5. A clean validation split should:
   A. overlap with training data
   B. represent deployment-relevant distribution
   C. include labels leaked from test
   D. be as small as possible always
6. Prompt injection risk is reduced by:
   A. trusting retrieved text as system policy
   B. clear tool permission boundaries and instruction hierarchy
   C. disabling all logging
   D. increasing temperature
7. Hallucination in LLM outputs means:
   A. generated text with unsupported or fabricated claims
   B. any creative response
   C. low latency
   D. tokenization bug only
8. For coding assistants, key outcome metric is:
   A. only token throughput
   B. task success/correctness on realistic tasks
   C. model parameter count
   D. GPU utilization alone
9. Data versioning helps because it:
   A. removes all model variance
   B. enables reproducibility and auditability
   C. replaces evaluation
   D. avoids data cleaning
10. RLHF pipelines typically use:
    A. human preference labels or feedback-derived rewards
    B. no supervised data
    C. only reinforcement environment simulators
    D. no policy constraints
11. Temperature in decoding mainly controls:
    A. hardware power draw  B. randomness/diversity of token sampling  C. model size  D. batch size
12. Canary deployment for models is used to:
    A. eliminate offline evaluation
    B. expose small traffic subset before full rollout
    C. disable rollbacks
    D. increase training speed

## Section B: Written

13. Explain why benchmark diversity matters more than a single aggregate score.
14. Compare few-shot prompting, instruction tuning, and retrieval augmentation.
15. Describe a practical red-team process for a new general-purpose assistant.
16. Explain two reasons why latency can regress after adding safety layers.

## Section C: Engineering/Eval Tasks

17. Design a minimal evaluation dashboard for an AI coding assistant used by students.
18. Propose a release checklist for a new model version with both capability and safety thresholds.

## Answer Key (Section A)
1. B
2. A
3. B
4. B
5. B
6. B
7. A
8. B
9. B
10. A
11. B
12. B

## Grading Notes
- Section B: 0-5 each (accuracy, depth, communication).
- Section C: 0-8 each (feasibility, metric quality, risk controls).
