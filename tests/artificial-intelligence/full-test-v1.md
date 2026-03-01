# SignalProof Artificial Intelligence Full Test (Version 1)

## Candidate Instructions
- Total time: 10 hours across 2 days.
- No internet, no external AI tools, no personal notes.
- Section A (MCQ): 24 questions, 2 points each.
- Section B (Written): 8 questions, 5 points each.
- Section C (Engineering + eval/safety cases): 4 questions, 8 points each.
- Total points: 120. Recommended passing threshold: 90 with no section below 60%.

## Section A: Multiple Choice (24 x 2 = 48 points)

1. In gradient descent, learning rate that is too high most likely causes:
   A. guaranteed convergence  B. divergence/oscillation  C. underfitting only  D. lower variance always
2. L2 regularization primarily encourages:
   A. sparse exact-zero weights  B. smaller weights  C. larger margins only  D. no change in generalization
3. Cross-entropy loss for classification is minimized when predicted probabilities are:
   A. uniform  B. random  C. close to true label distribution  D. all zeros
4. Batch normalization typically helps by:
   A. removing nonlinearities  B. stabilizing optimization and enabling larger learning rates  C. reducing dataset size  D. replacing backpropagation
5. In self-attention, computational cost with sequence length n is typically:
   A. O(n)  B. O(log n)  C. O(n^2)  D. O(n^3)
6. Positional encodings are used in transformers to inject:
   A. token frequency  B. sequence order information  C. label smoothing  D. optimizer state
7. Teacher forcing in sequence models uses:
   A. model's predicted token always
   B. true previous token during training
   C. no token history
   D. reinforcement rewards only
8. Which method most directly reduces inference memory for fine-tuning?
   A. LoRA adapters  B. larger batch size  C. longer context only  D. no gradient checkpointing
9. Perplexity is best interpreted as:
   A. exact accuracy percentage
   B. exponentiated average negative log-likelihood (lower is better)
   C. confidence calibration metric only
   D. latency metric
10. For retrieval-augmented generation, key benefit is:
    A. no need for tokenizer
    B. grounding responses in external documents
    C. eliminating hallucinations absolutely
    D. replacing model pretraining
11. Data leakage in evaluation means:
    A. train set larger than test set
    B. information from test/holdout influences training or tuning
    C. labels are balanced
    D. model uses dropout
12. In distributed training, data parallelism means:
    A. different layers on different devices
    B. full model replica on each device with different mini-batches
    C. one sample per cluster
    D. no gradient synchronization
13. Mixed-precision training primarily improves:
    A. interpretability only  B. throughput/memory efficiency  C. tokenization quality  D. dataset quality
14. Gradient clipping is most useful to mitigate:
    A. vanishing gradients only  B. exploding gradients  C. over-regularization  D. dataset drift
15. Which statement about RLHF is correct?
    A. It removes need for pretraining
    B. It uses preference/reward signals to align behavior
    C. It guarantees truthfulness
    D. It is identical to supervised fine-tuning
16. In instruction tuning, common objective is:
    A. next token prediction conditioned on task instructions
    B. clustering embeddings only
    C. maximizing BLEU only
    D. nearest-neighbor retrieval only
17. A confusion matrix is most useful for:
    A. regression calibration  B. class-wise error analysis  C. optimizer tuning only  D. memory profiling
18. A/B testing for model releases should include:
    A. only offline benchmarks
    B. guardrail metrics and rollback criteria
    C. no control group
    D. random prompt filtering post-hoc only
19. Prompt injection attacks target:
    A. GPU memory overflow only
    B. model instruction hierarchy/context trust boundaries
    C. tokenizer compression
    D. SSL certificates
20. Which practice most improves reproducibility?
    A. editing training scripts manually each run
    B. fixing seeds and logging config, data snapshot, and code commit
    C. ignoring hardware differences
    D. training without validation
21. If validation loss rises while training loss falls, likely issue is:
    A. underfitting  B. overfitting  C. label smoothing  D. quantization error only
22. Calibration refers to relationship between:
    A. model size and latency
    B. predicted confidence and empirical correctness
    C. prompt length and token cost
    D. hidden size and context length
23. Which is a robustness test?
    A. evaluating only easy in-domain prompts
    B. adversarial or out-of-distribution evaluation
    C. training on test data
    D. reporting single random seed
24. For entry-level AI engineering at model labs, strongest practical skill mix includes:
    A. prompt writing only
    B. software engineering + ML fundamentals + evaluation discipline
    C. product marketing only
    D. spreadsheet modeling only

## Section B: Written Response (8 x 5 = 40 points)

25. Explain bias-variance tradeoff in modern deep learning and why larger models can still generalize.
26. Compare pretraining, supervised fine-tuning, and preference optimization in LLM development.
27. Explain how to choose metrics for an AI assistant used in coding tasks.
28. Describe a clean experiment-tracking setup for ablation studies.
29. Explain common failure modes in retrieval-augmented generation pipelines.
30. Compare full-parameter fine-tuning with PEFT methods (LoRA/adapters).
31. Explain why offline benchmark gains may not translate to production outcomes.
32. Describe a practical policy for model release gates involving capability and safety.

## Section C: Engineering + Eval/Safety Cases (4 x 8 = 32 points)

33. Training Pipeline Case: Design an end-to-end fine-tuning pipeline for a domain chatbot, including data filtering, split strategy, and reproducibility controls.
34. Inference Systems Case: Design low-latency serving architecture for a chat product with retrieval, caching, and fallback models.
35. Evaluation Case: Build an evaluation suite for a coding assistant covering correctness, latency, refusal quality, and harmful output detection.
36. Safety and Governance Case: A new model improves benchmark scores but increases policy-violating outputs. Propose release decision framework, mitigations, and rollback plan.

## Scoring Guidance (for graders)
- Section A: binary scoring.
- Section B: 0-5 each (technical accuracy, conceptual depth, communication quality).
- Section C: 0-8 each (system design quality, evaluation rigor, safety judgment, operational feasibility).
