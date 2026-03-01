const tracks = [
  {
    id: "computer-science",
    title: "Computer Science",
    tagline: "Algorithms, systems, and software engineering under strict time pressure.",
    metadata: {
      "Difficulty target": "Upper-division BS + applied systems",
      "Exam format": "2 written sessions + 1 practical coding session",
      "Total seat time": "10 hours across 2 days",
      "Passing policy": "75/100 overall and at least 60 in each domain",
      "Recommended prep": "450 to 700 hours",
      "Launch fee": "$295"
    },
    prerequisites: [
      "Comfort writing small programs in one language (functions, loops, data structures, debugging).",
      "Algebra-level math plus proof-style reasoning (logic, functions, asymptotic intuition).",
      "Basic command-line and version-control workflow.",
      "Ability to read technical docs and pseudocode independently."
    ],
    prereqResources: [
      {
        title: "CS50x: Introduction to Computer Science",
        type: "Course",
        url: "https://cs50.harvard.edu/x/"
      },
      {
        title: "Think Python 2e",
        type: "Open textbook",
        url: "https://greenteapress.com/wp/think-python-2e/"
      },
      {
        title: "Discrete Mathematics: An Open Introduction",
        type: "Open textbook",
        url: "https://discrete.openmathbooks.org/dmoi4.html"
      },
      {
        title: "Mathematics for Computer Science (MIT)",
        type: "Open textbook",
        url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/"
      },
      {
        title: "The Missing Semester of Your CS Education",
        type: "Public course",
        url: "https://missing.csail.mit.edu/"
      }
    ],
    domains: [
      { area: "Algorithms and data structures", weight: "25%" },
      { area: "Computer systems and operating systems", weight: "25%" },
      { area: "Databases and distributed systems", weight: "25%" },
      { area: "Software design, testing, and security", weight: "25%" }
    ],
    textbooks: [
      {
        title: "Structure and Interpretation of Computer Programs",
        source: "MIT / Source Academy",
        url: "https://sicp.sourceacademy.org/"
      },
      {
        title: "Operating Systems: Three Easy Pieces",
        source: "University of Wisconsin",
        url: "https://pages.cs.wisc.edu/~remzi/OSTEP/"
      },
      {
        title: "Computer Networks: A Systems Approach",
        source: "Systems Approach",
        url: "https://book.systemsapproach.org/"
      },
      {
        title: "Think Data Structures",
        source: "Green Tea Press",
        url: "https://greenteapress.com/wp/think-data-structures/"
      }
    ],
    resources: [
      {
        title: "MIT OCW 6.006 Introduction to Algorithms",
        type: "Course",
        url: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
      },
      {
        title: "MIT 6.824 Distributed Systems",
        type: "Course",
        url: "https://pdos.csail.mit.edu/6.824/"
      },
      {
        title: "Berkeley CS 61B Data Structures",
        type: "Course",
        url: "https://cs61b.org/"
      },
      {
        title: "MapReduce: Simplified Data Processing on Large Clusters",
        type: "Paper",
        url: "https://www.usenix.org/conference/osdi-04/mapreduce-simplified-data-processing-large-clusters"
      },
      {
        title: "The Google File System",
        type: "Paper",
        url: "https://research.google/pubs/the-google-file-system/"
      },
      {
        title: "Bigtable: A Distributed Storage System for Structured Data",
        type: "Paper",
        url: "https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/"
      },
      {
        title: "Dynamo: Amazon's Highly Available Key-value Store",
        type: "Paper",
        url: "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
      },
      {
        title: "Paxos Made Simple",
        type: "Paper",
        url: "https://lamport.azurewebsites.net/pubs/paxos-simple.pdf"
      },
      {
        title: "In Search of an Understandable Consensus Algorithm (Raft)",
        type: "Paper",
        url: "https://raft.github.io/raft.pdf"
      },
      {
        title: "Time, Clocks, and the Ordering of Events in a Distributed System",
        type: "Paper",
        url: "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"
      },
      {
        title: "NIST SP 800-218 Secure Software Development Framework",
        type: "Standard",
        url: "https://csrc.nist.gov/pubs/sp/800/218/final"
      },
      {
        title: "OWASP Top 10 Web Application Security Risks",
        type: "Security resource",
        url: "https://owasp.org/www-project-top-ten/"
      }
    ],
    assessments: [
      {
        label: "Full Test (v1)",
        url: "tests/computer-science/full-test-v1.md",
        tier: "Paid / proctored"
      },
      {
        label: "Practice Test (v1)",
        url: "tests/computer-science/practice-test-v1.md",
        tier: "Practice"
      },
      {
        label: "Sample Test (v1)",
        url: "tests/computer-science/sample-test-v1.md",
        tier: "Free sample"
      }
    ],
    samplePreview: [
      "Explain how load balancing improves availability and latency in a web service.",
      "Write pseudocode for breadth-first search and state its time complexity.",
      "Design a rate limiter with both per-user and global throughput caps."
    ]
  },
  {
    id: "accounting",
    title: "Accounting",
    tagline: "Financial, managerial, and audit reasoning with professional-style rigor.",
    metadata: {
      "Difficulty target": "CPA-style breadth without graduate specialization",
      "Exam format": "2 written sessions with simulations",
      "Total seat time": "8 hours across 2 days",
      "Passing policy": "75/100 overall and at least 60 in each domain",
      "Recommended prep": "400 to 650 hours",
      "Launch fee": "$295"
    },
    prerequisites: [
      "Comfort with algebra, percentages, and multi-step numerical reasoning.",
      "Ability to read and reconcile tables across multiple financial statements.",
      "Basic spreadsheet fluency (formulas, references, sorting/filtering, simple charts).",
      "Intro-level understanding of how firms, markets, and prices work."
    ],
    prereqResources: [
      {
        title: "OpenStax College Algebra 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/college-algebra-2e/pages/preface"
      },
      {
        title: "OpenStax Introductory Statistics 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/introductory-statistics-2e/pages/preface"
      },
      {
        title: "OpenStax Principles of Microeconomics 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/principles-microeconomics-2e/pages/preface"
      },
      {
        title: "OpenStax Principles of Macroeconomics 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/principles-macroeconomics-2e/pages/preface"
      },
      {
        title: "GCFGlobal Excel Tutorials",
        type: "Free tutorial",
        url: "https://edu.gcfglobal.org/en/excel/"
      }
    ],
    domains: [
      { area: "Financial accounting and reporting", weight: "35%" },
      { area: "Managerial and cost accounting", weight: "25%" },
      { area: "Audit and controls", weight: "20%" },
      { area: "Tax and regulation", weight: "20%" }
    ],
    textbooks: [
      {
        title: "Principles of Financial Accounting",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/principles-of-financial-accounting"
      },
      {
        title: "Principles of Accounting, Volume 1: Financial Accounting",
        source: "OpenStax",
        url: "https://openstax.org/details/books/principles-financial-accounting"
      },
      {
        title: "Principles of Accounting, Volume 2: Managerial Accounting",
        source: "OpenStax",
        url: "https://openstax.org/details/books/principles-managerial-accounting"
      },
      {
        title: "Open Cost Accounting",
        source: "OpenCostAccounting.org",
        url: "https://www.opencostaccounting.org/"
      }
    ],
    resources: [
      {
        title: "AICPA CPA Exam Blueprints",
        type: "Exam framework",
        url: "https://www.aicpa-cima.com/resources/article/learn-what-is-tested-on-the-cpa-exam"
      },
      {
        title: "NASBA CPA Exam Candidate Resources",
        type: "Exam policy",
        url: "https://nasba.org/exams/cpaexam/"
      },
      {
        title: "PCAOB Auditing Standards",
        type: "Professional standard",
        url: "https://pcaobus.org/oversight/standards/auditing-standards"
      },
      {
        title: "SEC Staff Accounting Bulletins",
        type: "Regulatory guidance",
        url: "https://www.sec.gov/rules-regulations/staff-guidance/staff-accounting-bulletins"
      },
      {
        title: "SEC Regulation S-X",
        type: "Regulation",
        url: "https://www.ecfr.gov/current/title-17/chapter-II/part-210"
      },
      {
        title: "IFRS Conceptual Framework",
        type: "Global standard",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/conceptual-framework/"
      },
      {
        title: "IFRS Accounting Standards",
        type: "Global standard",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/"
      },
      {
        title: "FASAB Accounting Standards",
        type: "US federal standard",
        url: "https://fasab.gov/accounting-standards/"
      },
      {
        title: "GAO Standards for Internal Control (Green Book)",
        type: "Control framework",
        url: "https://www.gao.gov/green-book"
      },
      {
        title: "IRS Publication 538: Accounting Periods and Methods",
        type: "Tax reference",
        url: "https://www.irs.gov/forms-pubs/about-publication-538"
      },
      {
        title: "AICPA Code of Professional Conduct",
        type: "Ethics standard",
        url: "https://www.aicpa-cima.com/resources/landing/aicpa-code-of-professional-conduct"
      },
      {
        title: "SEC EDGAR Company Filings",
        type: "Primary source database",
        url: "https://www.sec.gov/edgar/search/"
      }
    ],
    assessments: [
      {
        label: "Full Test (v1)",
        url: "tests/accounting/full-test-v1.md",
        tier: "Paid / proctored"
      },
      {
        label: "Practice Test (v1)",
        url: "tests/accounting/practice-test-v1.md",
        tier: "Practice"
      },
      {
        label: "Sample Test (v1)",
        url: "tests/accounting/sample-test-v1.md",
        tier: "Free sample"
      }
    ],
    samplePreview: [
      "Explain why segregation of duties reduces fraud risk.",
      "Explain one scenario where aggressive revenue recognition can mislead users.",
      "Prepare adjusting entries for accrued wages, earned unearned revenue, and expired prepaids."
    ]
  },
  {
    id: "finance",
    title: "Finance",
    tagline: "Valuation, risk, and markets with quantitative discipline.",
    metadata: {
      "Difficulty target": "CFA Level I to II style problem depth",
      "Exam format": "2 quantitative sessions + 1 case session",
      "Total seat time": "9 hours across 2 days",
      "Passing policy": "75/100 overall and at least 60 in each domain",
      "Recommended prep": "450 to 700 hours",
      "Launch fee": "$295"
    },
    prerequisites: [
      "Solid algebra and time-value-of-money math (exponents, logs, discounted cash flows).",
      "Intro probability/statistics and comfort interpreting distributions and regressions.",
      "Ability to read income statement, balance sheet, and cash flow statement.",
      "Intro micro/macro economics for market and policy context.",
      "Basic spreadsheet modeling skills for valuation and scenario analysis."
    ],
    prereqResources: [
      {
        title: "OpenStax College Algebra 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/college-algebra-2e/pages/preface"
      },
      {
        title: "OpenStax Introductory Statistics 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/introductory-statistics-2e/pages/preface"
      },
      {
        title: "OpenStax Principles of Financial Accounting",
        type: "Open textbook",
        url: "https://openstax.org/details/books/principles-financial-accounting"
      },
      {
        title: "OpenStax Principles of Microeconomics 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/principles-microeconomics-2e/pages/preface"
      },
      {
        title: "GCFGlobal Excel Tutorials",
        type: "Free tutorial",
        url: "https://edu.gcfglobal.org/en/excel/"
      }
    ],
    domains: [
      { area: "Corporate finance and valuation", weight: "30%" },
      { area: "Financial statement analysis", weight: "20%" },
      { area: "Asset pricing and portfolio theory", weight: "30%" },
      { area: "Risk management and markets", weight: "20%" }
    ],
    textbooks: [
      {
        title: "Principles of Finance",
        source: "OpenStax",
        url: "https://openstax.org/details/books/principles-finance"
      },
      {
        title: "Business Finance",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/business-finance"
      },
      {
        title: "Introduction to Financial Analysis",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/introduction-to-financial-analysis"
      },
      {
        title: "Personal Finance",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/personal-finance"
      }
    ],
    resources: [
      {
        title: "Kenneth R. French Data Library",
        type: "Research data",
        url: "https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html"
      },
      {
        title: "Damodaran Online Datasets and Notes",
        type: "Valuation resource",
        url: "https://pages.stern.nyu.edu/~adamodar/"
      },
      {
        title: "FRED Economic Data",
        type: "Macro and market data",
        url: "https://fred.stlouisfed.org/"
      },
      {
        title: "Federal Reserve Z.1 Financial Accounts",
        type: "Macro-finance data",
        url: "https://www.federalreserve.gov/releases/z1/"
      },
      {
        title: "SEC EDGAR Company Filings",
        type: "Primary source database",
        url: "https://www.sec.gov/edgar/search/"
      },
      {
        title: "IMF Global Financial Stability Report",
        type: "Global markets report",
        url: "https://www.imf.org/en/Publications/GFSR"
      },
      {
        title: "BIS Working Papers",
        type: "Research papers",
        url: "https://www.bis.org/list/wpapers/index.htm"
      },
      {
        title: "World Bank Global Financial Development Database",
        type: "Cross-country data",
        url: "https://www.worldbank.org/en/publication/gfdr/data/global-financial-development-database"
      },
      {
        title: "NBER Asset Pricing Program",
        type: "Working papers",
        url: "https://www.nber.org/programs-projects/programs-working-groups/asset-pricing"
      },
      {
        title: "NBER Corporate Finance Program",
        type: "Working papers",
        url: "https://www.nber.org/programs-projects/programs-working-groups/corporate-finance"
      },
      {
        title: "CFA Institute Research Foundation",
        type: "Applied finance research",
        url: "https://rpc.cfainstitute.org/research-foundation"
      },
      {
        title: "arXiv Quantitative Finance Archive",
        type: "Research papers",
        url: "https://arxiv.org/archive/q-fin"
      }
    ],
    assessments: [
      {
        label: "Full Test (v1)",
        url: "tests/finance/full-test-v1.md",
        tier: "Paid / proctored"
      },
      {
        label: "Practice Test (v1)",
        url: "tests/finance/practice-test-v1.md",
        tier: "Practice"
      },
      {
        label: "Sample Test (v1)",
        url: "tests/finance/sample-test-v1.md",
        tier: "Free sample"
      }
    ],
    samplePreview: [
      "Explain why terminal value often dominates DCF output and what checks you would use.",
      "Explain one reason a high ROE can be misleading.",
      "Evaluate a capital project under base, downside, and upside scenarios."
    ]
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    tagline: "ML engineering, transformers, and AI evaluation for frontier-model teams.",
    metadata: {
      "Difficulty target": "Entry-level research engineer / AI engineer at leading model labs",
      "Exam format": "2 written sessions + 1 coding systems session + 1 eval/safety case",
      "Total seat time": "10 hours across 2 days",
      "Passing policy": "75/100 overall and at least 60 in each domain",
      "Recommended prep": "550 to 900 hours",
      "Launch fee": "$345"
    },
    prerequisites: [
      "Strong Python programming with data/ML libraries and debugging workflow.",
      "Linear algebra, calculus, probability, and statistics at early college level.",
      "Comfort with optimization concepts (gradients, loss functions, regularization).",
      "Basic Linux, Git, and experiment-tracking workflow.",
      "Ability to read ML papers and reproduce core ideas in code."
    ],
    prereqResources: [
      {
        title: "Mathematics for Machine Learning",
        type: "Open textbook",
        url: "https://mml-book.github.io/"
      },
      {
        title: "MIT OCW 18.06 Linear Algebra",
        type: "Public course",
        url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"
      },
      {
        title: "OpenStax Calculus Volume 1",
        type: "Open textbook",
        url: "https://openstax.org/books/calculus-volume-1/pages/preface"
      },
      {
        title: "OpenStax Introductory Statistics 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/introductory-statistics-2e/pages/preface"
      },
      {
        title: "Python Data Science Handbook",
        type: "Open book",
        url: "https://jakevdp.github.io/PythonDataScienceHandbook/"
      },
      {
        title: "Practical Deep Learning for Coders (fast.ai)",
        type: "Public course",
        url: "https://course.fast.ai/"
      }
    ],
    domains: [
      { area: "ML math and optimization fundamentals", weight: "20%" },
      { area: "Deep learning and transformer architectures", weight: "30%" },
      { area: "LLM training/inference systems and tooling", weight: "25%" },
      { area: "Evaluation, robustness, and safety/alignment", weight: "25%" }
    ],
    textbooks: [
      {
        title: "Dive into Deep Learning",
        source: "D2L",
        url: "https://d2l.ai/"
      },
      {
        title: "Deep Learning",
        source: "Goodfellow, Bengio, Courville",
        url: "https://www.deeplearningbook.org/"
      },
      {
        title: "Reinforcement Learning: An Introduction (2nd ed.)",
        source: "Sutton and Barto",
        url: "http://incompleteideas.net/book/the-book-2nd.html"
      },
      {
        title: "Probabilistic Machine Learning: An Introduction",
        source: "Kevin P. Murphy",
        url: "https://probml.github.io/pml-book/book1.html"
      }
    ],
    resources: [
      {
        title: "Attention Is All You Need",
        type: "Paper",
        url: "https://arxiv.org/abs/1706.03762"
      },
      {
        title: "Language Models are Few-Shot Learners",
        type: "Paper",
        url: "https://arxiv.org/abs/2005.14165"
      },
      {
        title: "Training language models to follow instructions with human feedback",
        type: "Paper",
        url: "https://arxiv.org/abs/2203.02155"
      },
      {
        title: "Constitutional AI: Harmlessness from AI Feedback",
        type: "Paper",
        url: "https://arxiv.org/abs/2212.08073"
      },
      {
        title: "LoRA: Low-Rank Adaptation of Large Language Models",
        type: "Paper",
        url: "https://arxiv.org/abs/2106.09685"
      },
      {
        title: "Scaling Laws for Neural Language Models",
        type: "Paper",
        url: "https://arxiv.org/abs/2001.08361"
      },
      {
        title: "Training Compute-Optimal Large Language Models (Chinchilla)",
        type: "Paper",
        url: "https://arxiv.org/abs/2203.15556"
      },
      {
        title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
        type: "Paper",
        url: "https://arxiv.org/abs/2005.11401"
      },
      {
        title: "HELM: Holistic Evaluation of Language Models",
        type: "Paper",
        url: "https://arxiv.org/abs/2211.09110"
      },
      {
        title: "Measuring Massive Multitask Language Understanding (MMLU)",
        type: "Paper",
        url: "https://arxiv.org/abs/2009.03300"
      },
      {
        title: "TruthfulQA: Measuring How Models Mimic Human Falsehoods",
        type: "Paper",
        url: "https://arxiv.org/abs/2109.07958"
      },
      {
        title: "PyTorch Documentation",
        type: "Framework reference",
        url: "https://pytorch.org/docs/stable/index.html"
      },
      {
        title: "Hugging Face Transformers Documentation",
        type: "Framework reference",
        url: "https://huggingface.co/docs/transformers/index"
      }
    ],
    assessments: [
      {
        label: "Full Test (v1)",
        url: "tests/artificial-intelligence/full-test-v1.md",
        tier: "Paid / proctored"
      },
      {
        label: "Practice Test (v1)",
        url: "tests/artificial-intelligence/practice-test-v1.md",
        tier: "Practice"
      },
      {
        label: "Sample Test (v1)",
        url: "tests/artificial-intelligence/sample-test-v1.md",
        tier: "Free sample"
      }
    ],
    samplePreview: [
      "Explain why pretraining-compute and data-quality tradeoffs matter for frontier model performance.",
      "Design an evaluation plan for an LLM feature where both capability and safety regressions are possible.",
      "Propose an inference-serving architecture for low-latency chat with retrieval and guardrails."
    ]
  },
  {
    id: "engineering",
    title: "Engineering (Civil, Mechanical, Electrical)",
    tagline: "Core engineering science plus discipline-specific problem solving.",
    metadata: {
      "Difficulty target": "FE-style breadth with deeper analytical sections",
      "Exam format": "Core session + selected specialization module",
      "Total seat time": "10 hours across 2 days",
      "Passing policy": "75/100 overall and at least 60 in each domain",
      "Recommended prep": "500 to 800 hours",
      "Launch fee": "$325"
    },
    prerequisites: [
      "Strong algebra/trigonometry with vectors and unit conversion fluency.",
      "Calculus readiness (derivatives, integrals, and multivariable concepts).",
      "Intro mechanics and electricity/magnetism at first-year college level.",
      "Comfort translating physical systems into equations and assumptions.",
      "Basic coding or numerical-tool fluency for engineering calculations."
    ],
    prereqResources: [
      {
        title: "OpenStax Precalculus 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/precalculus-2e/pages/preface"
      },
      {
        title: "OpenStax Calculus Volume 1",
        type: "Open textbook",
        url: "https://openstax.org/books/calculus-volume-1/pages/preface"
      },
      {
        title: "OpenStax University Physics Volume 1",
        type: "Open textbook",
        url: "https://openstax.org/books/university-physics-volume-1/pages/preface"
      },
      {
        title: "OpenStax University Physics Volume 2",
        type: "Open textbook",
        url: "https://openstax.org/books/university-physics-volume-2/pages/preface"
      },
      {
        title: "MIT OCW 18.03SC Differential Equations",
        type: "Public course",
        url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/"
      }
    ],
    domains: [
      { area: "Engineering math and modeling", weight: "20%" },
      { area: "Statics, dynamics, and materials", weight: "25%" },
      { area: "Energy, fluids, and thermodynamics", weight: "20%" },
      { area: "Electrical systems and controls", weight: "20%" },
      { area: "Discipline module (civil/mech/elec)", weight: "15%" }
    ],
    textbooks: [
      {
        title: "Engineering Statics: Open and Interactive",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/engineering-statics-open-and-interactive"
      },
      {
        title: "Essential Mechanics: Statics and Strength of Materials",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/essential-mechanics-statics-and-strength-of-materials-with-matlab-and-octave"
      },
      {
        title: "Introduction to Engineering Thermodynamics",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/introduction-to-engineering-thermodynamics"
      },
      {
        title: "Semiconductor Devices: Theory and Application",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/semiconductor-devices-theory-and-application"
      }
    ],
    resources: [
      {
        title: "NCEES FE Exam Specifications",
        type: "Exam framework",
        url: "https://ncees.org/exams/fe-exam/"
      },
      {
        title: "MIT OCW 1.050 Solid Mechanics",
        type: "Course",
        url: "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"
      },
      {
        title: "MIT OCW 2.003SC Engineering Dynamics",
        type: "Course",
        url: "https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/"
      },
      {
        title: "MIT OCW 6.002 Circuits and Electronics",
        type: "Course",
        url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/"
      },
      {
        title: "Free Electrical and Computer Engineering Textbook Initiative",
        type: "Open textbook collection",
        url: "https://fet.engin.umich.edu/"
      },
      {
        title: "NASA Systems Engineering Handbook",
        type: "Systems reference",
        url: "https://www.nasa.gov/reference/systems-engineering-handbook/"
      },
      {
        title: "NIST Engineering Laboratory",
        type: "Reference institution",
        url: "https://www.nist.gov/el"
      },
      {
        title: "OpenFOAM User Guide",
        type: "Simulation reference",
        url: "https://www.openfoam.com/documentation/user-guide"
      },
      {
        title: "KiCad Documentation",
        type: "Electronics design resource",
        url: "https://docs.kicad.org/"
      },
      {
        title: "FreeCAD Documentation",
        type: "CAD resource",
        url: "https://wiki.freecad.org/Documentation"
      },
      {
        title: "USACE Engineer Manuals",
        type: "Civil engineering references",
        url: "https://www.publications.usace.army.mil/usace-publications/engineer-manuals/"
      },
      {
        title: "FHWA Public Roads and Technical Publications",
        type: "Transportation references",
        url: "https://highways.dot.gov/public-roads"
      }
    ],
    assessments: [
      {
        label: "Full Test (v1)",
        url: "tests/engineering/full-test-v1.md",
        tier: "Paid / proctored"
      },
      {
        label: "Practice Test (v1)",
        url: "tests/engineering/practice-test-v1.md",
        tier: "Practice"
      },
      {
        label: "Sample Test (v1)",
        url: "tests/engineering/sample-test-v1.md",
        tier: "Free sample"
      }
    ],
    samplePreview: [
      "Explain how you would validate a simulation model against physical test data.",
      "Propose a structural test plan for a steel frame supporting dynamic equipment.",
      "Design a basic battery-backed DC subsystem for a remote monitoring station."
    ]
  },
  {
    id: "physics",
    title: "Physics",
    tagline: "Mechanics, electromagnetism, quantum, and statistical reasoning.",
    metadata: {
      "Difficulty target": "Strong undergraduate major-level conceptual and computational rigor",
      "Exam format": "2 written sessions + 1 modeling and derivation session",
      "Total seat time": "9 hours across 2 days",
      "Passing policy": "75/100 overall and at least 60 in each domain",
      "Recommended prep": "500 to 800 hours",
      "Launch fee": "$295"
    },
    prerequisites: [
      "Calculus fluency (limits, derivatives, integrals, separable differential equations).",
      "Solid vectors/trigonometry and geometric reasoning in 2D/3D.",
      "First-year mechanics and electromagnetism foundations.",
      "Ability to build mathematical models from word problems and assumptions.",
      "Comfort with symbolic algebra and multi-step derivations."
    ],
    prereqResources: [
      {
        title: "OpenStax Precalculus 2e",
        type: "Open textbook",
        url: "https://openstax.org/books/precalculus-2e/pages/preface"
      },
      {
        title: "OpenStax Calculus Volume 1",
        type: "Open textbook",
        url: "https://openstax.org/books/calculus-volume-1/pages/preface"
      },
      {
        title: "MIT OCW 18.06 Linear Algebra",
        type: "Public course",
        url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"
      },
      {
        title: "MIT OCW 18.03SC Differential Equations",
        type: "Public course",
        url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/"
      },
      {
        title: "MIT OCW 8.01SC Classical Mechanics",
        type: "Public course",
        url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/"
      }
    ],
    domains: [
      { area: "Classical mechanics", weight: "25%" },
      { area: "Electricity and magnetism", weight: "25%" },
      { area: "Quantum and modern physics", weight: "25%" },
      { area: "Thermal/statistical physics and modeling", weight: "25%" }
    ],
    textbooks: [
      {
        title: "University Physics Volume 1",
        source: "OpenStax",
        url: "https://openstax.org/details/books/university-physics-volume-1"
      },
      {
        title: "University Physics Volume 2",
        source: "OpenStax",
        url: "https://openstax.org/details/books/university-physics-volume-2"
      },
      {
        title: "University Physics Volume 3",
        source: "OpenStax",
        url: "https://openstax.org/details/books/university-physics-volume-3"
      },
      {
        title: "University Physics I: Classical Mechanics",
        source: "Open Textbook Library",
        url: "https://open.umn.edu/opentextbooks/textbooks/768"
      }
    ],
    resources: [
      {
        title: "The Feynman Lectures on Physics",
        type: "Open lecture text",
        url: "https://www.feynmanlectures.caltech.edu/"
      },
      {
        title: "MIT OCW 8.01SC Classical Mechanics",
        type: "Course",
        url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/"
      },
      {
        title: "MIT OCW 8.02SC Electricity and Magnetism",
        type: "Course",
        url: "https://ocw.mit.edu/courses/8-02sc-physics-ii-electricity-and-magnetism-fall-2010/"
      },
      {
        title: "MIT OCW 8.04 Quantum Physics I",
        type: "Course",
        url: "https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/"
      },
      {
        title: "MIT OCW 8.044 Statistical Physics I",
        type: "Course",
        url: "https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/"
      },
      {
        title: "Particle Data Group Review of Particle Physics",
        type: "Reference",
        url: "https://pdg.lbl.gov/"
      },
      {
        title: "NIST CODATA Fundamental Physical Constants",
        type: "Reference",
        url: "https://physics.nist.gov/cuu/Constants/"
      },
      {
        title: "arXiv Physics Archive",
        type: "Research papers",
        url: "https://arxiv.org/archive/physics"
      },
      {
        title: "APS Journals",
        type: "Research journals",
        url: "https://journals.aps.org/"
      },
      {
        title: "CERN Open Data Portal",
        type: "Open experimental data",
        url: "https://opendata.cern.ch/"
      },
      {
        title: "LIGO Open Science Center",
        type: "Open experimental data",
        url: "https://www.gw-openscience.org/"
      },
      {
        title: "NASA ADS Literature Search",
        type: "Astrophysics literature database",
        url: "https://ui.adsabs.harvard.edu/"
      }
    ],
    assessments: [
      {
        label: "Full Test (v1)",
        url: "tests/physics/full-test-v1.md",
        tier: "Paid / proctored"
      },
      {
        label: "Practice Test (v1)",
        url: "tests/physics/practice-test-v1.md",
        tier: "Practice"
      },
      {
        label: "Sample Test (v1)",
        url: "tests/physics/sample-test-v1.md",
        tier: "Free sample"
      }
    ],
    samplePreview: [
      "Explain why energy conservation is useful for solving mechanics problems.",
      "Explain one key difference between classical determinism and quantum measurement outcomes.",
      "Derive normal modes for two coupled equal masses connected by springs."
    ]
  }
];

const trackTabsEl = document.getElementById("trackTabs");
const trackTitleEl = document.getElementById("trackTitle");
const trackTaglineEl = document.getElementById("trackTagline");
const trackMetadataEl = document.getElementById("trackMetadata");
const trackPrerequisitesEl = document.getElementById("trackPrerequisites");
const trackPrereqResourcesEl = document.getElementById("trackPrereqResources");
const trackDomainsEl = document.getElementById("trackDomains");
const trackTextbooksEl = document.getElementById("trackTextbooks");
const trackResourcesEl = document.getElementById("trackResources");
const trackAssessmentsEl = document.getElementById("trackAssessments");
const trackSamplePreviewEl = document.getElementById("trackSamplePreview");
const practiceCatalogEl = document.getElementById("practiceCatalog");

let activeTrackId = tracks[0].id;

function clear(el) {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}

function renderTabs() {
  clear(trackTabsEl);

  tracks.forEach((track) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `track-tab${track.id === activeTrackId ? " active" : ""}`;
    button.textContent = track.title;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(track.id === activeTrackId));
    button.addEventListener("click", () => {
      if (activeTrackId === track.id) return;
      activeTrackId = track.id;
      renderTabs();
      renderTrackDetail();
    });

    trackTabsEl.appendChild(button);
  });
}

function renderTrackDetail() {
  const track = tracks.find((candidate) => candidate.id === activeTrackId);
  if (!track) return;

  trackTitleEl.textContent = track.title;
  trackTaglineEl.textContent = track.tagline;

  clear(trackMetadataEl);
  Object.entries(track.metadata).forEach(([label, value]) => {
    const wrapper = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    wrapper.appendChild(dt);
    wrapper.appendChild(dd);
    trackMetadataEl.appendChild(wrapper);
  });

  if (trackPrerequisitesEl) {
    clear(trackPrerequisitesEl);
    track.prerequisites.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      trackPrerequisitesEl.appendChild(li);
    });
  }

  if (trackPrereqResourcesEl) {
    clear(trackPrereqResourcesEl);
    track.prereqResources.forEach((resource) => {
      const li = document.createElement("li");
      const anchor = document.createElement("a");
      anchor.href = resource.url;
      anchor.target = "_blank";
      anchor.rel = "noreferrer noopener";
      anchor.textContent = resource.title;
      li.appendChild(anchor);

      const meta = document.createElement("span");
      meta.textContent = ` (${resource.type})`;
      li.appendChild(meta);

      trackPrereqResourcesEl.appendChild(li);
    });
  }

  clear(trackDomainsEl);
  track.domains.forEach((domain) => {
    const li = document.createElement("li");
    li.textContent = `${domain.area}: ${domain.weight}`;
    trackDomainsEl.appendChild(li);
  });

  clear(trackTextbooksEl);
  track.textbooks.forEach((book) => {
    const li = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.href = book.url;
    anchor.target = "_blank";
    anchor.rel = "noreferrer noopener";
    anchor.textContent = book.title;
    li.appendChild(anchor);

    const meta = document.createElement("span");
    meta.textContent = ` (Source: ${book.source})`;
    li.appendChild(meta);

    trackTextbooksEl.appendChild(li);
  });

  clear(trackResourcesEl);
  track.resources.forEach((resource) => {
    const li = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.href = resource.url;
    anchor.target = "_blank";
    anchor.rel = "noreferrer noopener";
    anchor.textContent = resource.title;
    li.appendChild(anchor);

    const meta = document.createElement("span");
    meta.textContent = ` (${resource.type})`;
    li.appendChild(meta);

    trackResourcesEl.appendChild(li);
  });

  if (trackAssessmentsEl) {
    clear(trackAssessmentsEl);
    track.assessments.forEach((assessment) => {
      const li = document.createElement("li");
      const anchor = document.createElement("a");
      anchor.href = assessment.url;
      anchor.target = "_blank";
      anchor.rel = "noreferrer noopener";
      anchor.textContent = assessment.label;
      li.appendChild(anchor);

      const meta = document.createElement("span");
      meta.textContent = ` (${assessment.tier})`;
      li.appendChild(meta);

      if (assessment.tier.toLowerCase().includes("paid")) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = "Locked";
        li.appendChild(tag);
      }

      trackAssessmentsEl.appendChild(li);
    });
  }

  if (trackSamplePreviewEl) {
    clear(trackSamplePreviewEl);
    track.samplePreview.forEach((prompt) => {
      const li = document.createElement("li");
      li.textContent = prompt;
      trackSamplePreviewEl.appendChild(li);
    });
  }
}

function renderPracticeCatalog() {
  if (!practiceCatalogEl) return;

  clear(practiceCatalogEl);

  tracks.forEach((track) => {
    const card = document.createElement("article");
    card.className = "practice-card";

    const title = document.createElement("h3");
    title.textContent = track.title;
    card.appendChild(title);

    const summary = document.createElement("p");
    summary.textContent = "Full, practice, and sample forms for this exam track.";
    card.appendChild(summary);

    const list = document.createElement("ul");
    list.className = "practice-links";

    track.assessments.forEach((assessment) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = assessment.url;
      link.target = "_blank";
      link.rel = "noreferrer noopener";
      link.textContent = assessment.label;
      item.appendChild(link);

      const tier = document.createElement("span");
      tier.textContent = ` (${assessment.tier})`;
      item.appendChild(tier);

      if (assessment.tier.toLowerCase().includes("paid")) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = "Locked";
        item.appendChild(tag);
      }

      list.appendChild(item);
    });

    card.appendChild(list);
    practiceCatalogEl.appendChild(card);
  });
}

function setupWaitlistForm() {
  const form = document.getElementById("waitlistForm");
  const status = document.getElementById("formStatus");

  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const entry = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim().toLowerCase(),
      role: String(formData.get("role") || "").trim(),
      track: String(formData.get("track") || "").trim(),
      createdAt: new Date().toISOString()
    };

    const storageKey = "signalproof_waitlist";
    const existing = JSON.parse(localStorage.getItem(storageKey) || "[]");
    existing.push(entry);
    localStorage.setItem(storageKey, JSON.stringify(existing));

    status.textContent = "Saved locally. Next step: connect this form to your email CRM or backend API.";
    form.reset();
  });
}

renderTabs();
renderTrackDetail();
renderPracticeCatalog();
setupWaitlistForm();
