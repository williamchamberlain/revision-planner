// ============================================================================
// REVISION SCHEDULE (ADAPTIVE QUEUE CONFIG)
// ============================================================================
// How to refactor when your exam timetable drops:
//   1. `topics`  -> Ordered list of 39 deep blocks. Reorder freely; unchecked
//                   topics automatically flow into open `deep` slots from today.
//   2. `days`    -> Daily capacity:
//                     deep:   number of 2h topic slots available that day
//                     recall: number of 15m forgetting-curve burst slots
//                     fixed:  assignments, deadlines, drills, and mocks
//   3. Keep each item's `id` unchanged so checkmarks, notes, and recall stay.
// ============================================================================
window.SCHEDULE = {
  "planStart": "2026-11-30",
  "examStart": "2027-01-11",
  "intervals": [
    2,
    6,
    14
  ],
  "modules": {
    "COMP228": {
      "name": "App Development",
      "color": "#D97706",
      "exam": "2h written (50%)"
    },
    "COMP207": {
      "name": "Databases",
      "color": "#2563EB",
      "exam": "30 MCQs (60%)"
    },
    "COMP201": {
      "name": "Software Engineering",
      "color": "#059669",
      "exam": "2h written (60%)"
    },
    "COMP219": {
      "name": "Advanced AI",
      "color": "#7C3AED",
      "exam": "2h MCQ (calc allowed)"
    }
  },
  "topics": [
    {
      "id": "228-1",
      "module": "COMP228",
      "title": "Swift 6.4 Basics & Memory",
      "task": "Write Swift snippets by hand (structs vs classes, optionals). Explain ARC/memory leaks in 3 bullets."
    },
    {
      "id": "201-1",
      "module": "COMP201",
      "title": "Processes, Agile & SCRUM",
      "task": "Write 3 INVEST user stories with testable acceptance criteria; contrast Waterfall vs SCRUM."
    },
    {
      "id": "207-1",
      "module": "COMP207",
      "title": "SQL, DDL & Relational Model",
      "task": "Redo Wk 1-2 tutorials & Poll Everywhere quizzes without MySQL; trace column-order/constraint traps."
    },
    {
      "id": "219-1",
      "module": "COMP219",
      "title": "ML Foundations & Safety",
      "task": "Drill Part 1 Basic Knowledge MCQs from 24/25 & 25/26 papers; distinguish exact definitions."
    },
    {
      "id": "228-2",
      "module": "COMP228",
      "title": "iOS Fundamentals, MVC & UIKit",
      "task": "Draw iOS App Lifecycle & MVC data-flow from memory. Compare UIKit vs SwiftUI for a brief."
    },
    {
      "id": "219-2",
      "module": "COMP219",
      "title": "Probability & Linear Algebra",
      "task": "Solve marginal/conditional probability table questions with exam calculator."
    },
    {
      "id": "219-3",
      "module": "COMP219",
      "title": "Decision Trees & Info Gain",
      "task": "Compute Entropy & Information Gain by hand on a 6-row dataset using the exam formula sheet."
    },
    {
      "id": "207-2",
      "module": "COMP207",
      "title": "Transactions & ACID",
      "task": "Translate SQL blocks into shorthand schedules; test 5 schedules for ACID violations."
    },
    {
      "id": "201-2",
      "module": "COMP201",
      "title": "Requirements Engineering",
      "task": "Convert vague goals into verifiable NFRs; draw a Use Case diagram with full templates."
    },
    {
      "id": "228-3",
      "module": "COMP228",
      "title": "Data Persistence & Core Data",
      "task": "Justify exact storage choice (UserDefaults, Plist, JSON, Core Data) for 4 app scenarios."
    },
    {
      "id": "201-3",
      "module": "COMP201",
      "title": "System Models, DFDs & Statecharts",
      "task": "Draw a Level 0 DFD and a deadlock-free Statechart with guards/actions from a brief."
    },
    {
      "id": "207-3",
      "module": "COMP207",
      "title": "Serialisability & Crash Recovery",
      "task": "Draw precedence graphs for conflict-serialisability; run Undo/Redo recovery by hand."
    },
    {
      "id": "219-4",
      "module": "COMP219",
      "title": "Overfitting, k-NN & k-d Trees",
      "task": "Trace 1/2/3-NN on categorical tables; trace edited k-NN deletion/growth order sensitivity."
    },
    {
      "id": "228-4",
      "module": "COMP228",
      "title": "App Design & HCI",
      "task": "Critique a mobile UI with HCI principles; compare native vs cross-platform trade-offs."
    },
    {
      "id": "219-5",
      "module": "COMP219",
      "title": "Linear Regression & Gradient Descent",
      "task": "Find critical points via differentiation; compute 3 manual Gradient Descent steps."
    },
    {
      "id": "219-6",
      "module": "COMP219",
      "title": "Naive Bayes",
      "task": "Calculate Naive Bayes class posteriors on a small tabular dataset without code."
    },
    {
      "id": "207-4",
      "module": "COMP207",
      "title": "Concurrency Control & Deadlocks",
      "task": "Redo Wk 5-6 tutorials & weekly Canvas quizzes under a 30-min timer."
    },
    {
      "id": "201-4",
      "module": "COMP201",
      "title": "Petri Nets",
      "task": "Calculate reachable states and deadlocks for 3 Petri nets (traffic lights, readers/writers)."
    },
    {
      "id": "201-5",
      "module": "COMP201",
      "title": "Design Principles, C4 & Cohesion",
      "task": "Sketch C1-C3 diagrams for a web app; classify examples by all 7 cohesion levels."
    },
    {
      "id": "219-7",
      "module": "COMP219",
      "title": "Adversarial ML",
      "task": "Map attack methods (FGSM etc.) to defences; directly supports CA1."
    },
    {
      "id": "207-5",
      "module": "COMP207",
      "title": "Relational Algebra & Query Plans",
      "task": "Draw query trees by hand from SQL, execute on sample tables, verify in RelaX."
    },
    {
      "id": "219-8",
      "module": "COMP219",
      "title": "Deep Learning Forward/Backprop",
      "task": "Run a manual forward and backward pass (chain rule gradients) on a 2-layer graph."
    },
    {
      "id": "228-5",
      "module": "COMP228",
      "title": "Web Services & External APIs",
      "task": "Complete set lecture exercises; draft 2 scenario questions on JSON/XML & mobile-first APIs."
    },
    {
      "id": "201-6",
      "module": "COMP201",
      "title": "Distributed Architecture & Hexagonal",
      "task": "Write concise trade-off comparisons: Repository vs Microservices, Thin vs Fat, Hexagonal."
    },
    {
      "id": "207-6",
      "module": "COMP207",
      "title": "Indexing: B+ Trees vs Hash",
      "task": "Pick optimal index (btree vs hash) for 5 SQL queries; compute worst-case lookup costs."
    },
    {
      "id": "219-9",
      "module": "COMP219",
      "title": "CNNs & RNNs",
      "task": "Calculate output feature-map sizes and parameter counts for a given CNN."
    },
    {
      "id": "201-7",
      "module": "COMP201",
      "title": "OO Design & UML Class Models",
      "task": "Run noun analysis on a 1-paragraph spec; draw full UML Class Diagram with multiplicities & CRC cards."
    },
    {
      "id": "228-6",
      "module": "COMP228",
      "title": "Multimedia & SwiftUI",
      "task": "Complete set exercises on images/audio/video handling and declarative SwiftUI state."
    },
    {
      "id": "207-7",
      "module": "COMP207",
      "title": "Distributed DBs & Semi-Joins",
      "task": "Drill bit-cost calculations for simple transfer vs semi-join until automatic."
    },
    {
      "id": "219-10",
      "module": "COMP219",
      "title": "Transformers & Agentic AI",
      "task": "Trace self-attention dimensions; contrast RNN vs Transformer and Chatbot vs ReAct Agent."
    },
    {
      "id": "201-8",
      "module": "COMP201",
      "title": "Sequence & Activity Diagrams",
      "task": "Extract methods from a Sequence diagram; draw Sequence & Activity diagrams for checkout flow."
    },
    {
      "id": "207-8",
      "module": "COMP207",
      "title": "XML, DTD, XPath & XQuery",
      "task": "Write XPath/XQuery expressions against a sample XML tree on paper."
    },
    {
      "id": "219-11",
      "module": "COMP219",
      "title": "Model Evaluation: ROC & PR",
      "task": "Compute Precision, Recall, F1, TPR, FPR from confusion matrix; interpret ROC vs PR."
    },
    {
      "id": "228-7",
      "module": "COMP228",
      "title": "Context, Sensors & AR",
      "task": "Draft 2 scenario answers applying spatial awareness, sensors, and AR constraints."
    },
    {
      "id": "201-9",
      "module": "COMP201",
      "title": "V&V, Testing & Cyclomatic Complexity",
      "task": "Draw control-flow graph, compute E-N+2, and derive equivalence partitions + boundary tests."
    },
    {
      "id": "207-9",
      "module": "COMP207",
      "title": "L16-20 Final Topics",
      "task": "Cover final untaught lectures (NoSQL, Data Warehouses/Mining) and complete remaining Canvas quizzes."
    },
    {
      "id": "219-12",
      "module": "COMP219",
      "title": "PGMs Part 1: Graphs & Distributions",
      "task": "Factorise joint distributions from Bayesian network graphs by hand."
    },
    {
      "id": "201-10",
      "module": "COMP201",
      "title": "Project Mgmt, PERT & Cost",
      "task": "Build Activity Network, compute Early/Late times & Slack, identify critical path."
    },
    {
      "id": "219-13",
      "module": "COMP219",
      "title": "PGMs Part 2: D-Separation & Inference",
      "task": "Solve 10 D-separation queries (head-to-head, head-to-tail, tail-to-tail) by hand."
    }
  ],
  "days": {
    "2026-11-30": {
      "deep": 2,
      "recall": 0,
      "slots": [
        "09:00-11:00",
        "11:00-13:00"
      ],
      "fixed": [
        {
          "id": "cw-1",
          "time": "13:00-14:00",
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: Audit Portfolio & COMP201",
          "task": "List remaining COMP228 mini-app tasks (due 11 Dec) and any COMP201 A2 deliverables; start first task."
        }
      ]
    },
    "2026-12-01": {
      "deep": 1,
      "recall": 0,
      "slots": [
        "11:00-13:00"
      ],
      "fixed": [
        {
          "id": "cw-2",
          "time": "16:00-17:00",
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: COMP228 / COMP201 Block",
          "task": "1h focused coursework build."
        }
      ]
    },
    "2026-12-02": {
      "deep": 0,
      "recall": 4,
      "slots": [],
      "note": "Wed PM off",
      "fixed": []
    },
    "2026-12-03": {
      "deep": 2,
      "recall": 2,
      "slots": [
        "10:00-12:00",
        "13:00-15:00"
      ],
      "fixed": [
        {
          "id": "cw-3",
          "time": "15:00-16:30",
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: COMP228 Portfolio Build",
          "task": "1.5h guided steps + additional tasks on mini-apps."
        }
      ]
    },
    "2026-12-04": {
      "deep": 2,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "13:00-15:00"
      ],
      "fixed": []
    },
    "2026-12-05": {
      "deep": 1,
      "recall": 0,
      "slots": [
        "10:00-12:00"
      ],
      "fixed": [
        {
          "id": "cw-4",
          "time": "12:30-14:30",
          "module": "COMP201",
          "type": "cw",
          "title": "Assignment: COMP228 / COMP201 Deep Work",
          "task": "2h uninterrupted coursework session (replaces Wed PM)."
        }
      ]
    },
    "2026-12-06": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "fixed": []
    },
    "2026-12-07": {
      "deep": 2,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "11:00-13:00"
      ],
      "fixed": []
    },
    "2026-12-08": {
      "deep": 1,
      "recall": 4,
      "slots": [
        "11:00-13:00"
      ],
      "fixed": []
    },
    "2026-12-09": {
      "deep": 0,
      "recall": 4,
      "slots": [],
      "note": "Wed PM off",
      "fixed": []
    },
    "2026-12-10": {
      "deep": 1,
      "recall": 2,
      "slots": [
        "10:00-12:00"
      ],
      "fixed": [
        {
          "id": "cw-5",
          "time": "13:00-16:30",
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: Finalise & Zip COMP228 Portfolio",
          "task": "3.5h block to complete, test in Xcode simulator, and zip final 3 mini-apps."
        }
      ]
    },
    "2026-12-11": {
      "deep": 2,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "13:00-15:00"
      ],
      "fixed": [
        {
          "id": "due-228",
          "time": "Deadline",
          "module": "COMP228",
          "type": "deadline",
          "title": "Submit COMP228 Portfolio (Part 2)",
          "task": "Upload final zip archive on Canvas before deadline."
        }
      ]
    },
    "2026-12-12": {
      "deep": 1,
      "recall": 0,
      "slots": [
        "10:00-12:00"
      ],
      "fixed": [
        {
          "id": "cw-6",
          "time": "12:30-14:30",
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: Start COMP219 CA1",
          "task": "2h setup: read CA1 spec, configure environment, run baseline model."
        }
      ]
    },
    "2026-12-13": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "fixed": []
    },
    "2026-12-14": {
      "deep": 2,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "11:00-13:00"
      ],
      "fixed": [
        {
          "id": "cw-7",
          "time": "14:00-16:00",
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: COMP219 CA1 Attacks",
          "task": "2h block: implement adversarial attack pipeline & verify baseline."
        }
      ]
    },
    "2026-12-15": {
      "deep": 2,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "11:00-13:00"
      ],
      "fixed": [
        {
          "id": "cw-8",
          "time": "14:00-16:00",
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: COMP219 CA1 Defences",
          "task": "2h block: implement defence mechanism & log controlled experiments."
        }
      ]
    },
    "2026-12-16": {
      "deep": 1,
      "recall": 4,
      "slots": [
        "09:00-11:00"
      ],
      "note": "Wed PM off",
      "fixed": []
    },
    "2026-12-17": {
      "deep": 2,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "11:00-13:00"
      ],
      "fixed": [
        {
          "id": "cw-9",
          "time": "14:00-16:00",
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: COMP219 CA1 Analysis & Report",
          "task": "2h block: plot learning/robustness curves and draft report."
        }
      ]
    },
    "2026-12-18": {
      "deep": 2,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "11:00-13:00"
      ],
      "fixed": [
        {
          "id": "cw-10",
          "time": "14:00-16:00",
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: COMP219 CA1 Final Check",
          "task": "2h block: verify reproducibility, clean code, export final submission."
        },
        {
          "id": "due-219",
          "time": "Deadline",
          "module": "COMP219",
          "type": "deadline",
          "title": "Submit COMP219 CA1",
          "task": "Upload CA1: Resilience to Adversarial Attack on Canvas."
        }
      ]
    },
    "2026-12-19": {
      "deep": 2,
      "recall": 0,
      "slots": [
        "10:00-12:00",
        "12:30-14:30"
      ],
      "fixed": []
    },
    "2026-12-20": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "fixed": []
    },
    "2026-12-21": {
      "deep": 3,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "11:00-13:00",
        "14:00-16:00"
      ],
      "fixed": []
    },
    "2026-12-22": {
      "deep": 3,
      "recall": 4,
      "slots": [
        "09:00-11:00",
        "11:00-13:00",
        "14:00-16:00"
      ],
      "fixed": []
    },
    "2026-12-23": {
      "deep": 1,
      "recall": 4,
      "slots": [
        "09:00-11:00"
      ],
      "note": "Wed PM off",
      "fixed": []
    },
    "2026-12-24": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "note": "Christmas Eve",
      "fixed": []
    },
    "2026-12-25": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "note": "Christmas Day",
      "fixed": []
    },
    "2026-12-26": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "note": "Boxing Day",
      "fixed": []
    },
    "2026-12-27": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "fixed": []
    },
    "2026-12-28": {
      "deep": 2,
      "recall": 8,
      "slots": [
        "09:00-11:00",
        "11:00-13:00"
      ],
      "fixed": [
        {
          "id": "drill-1",
          "time": "16:00-17:00",
          "module": "COMP207",
          "type": "drill",
          "title": "Problem Sheets: SQL, ACID & RelAlg",
          "task": "Timed pass through toughest COMP207 tutorial sheets without solutions."
        }
      ]
    },
    "2026-12-29": {
      "deep": 2,
      "recall": 8,
      "slots": [
        "09:00-11:00",
        "11:00-13:00"
      ],
      "fixed": [
        {
          "id": "drill-2",
          "time": "16:00-17:00",
          "module": "COMP201",
          "type": "drill",
          "title": "Diagram Drill: UML, Petri & PERT",
          "task": "Draw one clean diagram of each type from scratch under time pressure."
        }
      ]
    },
    "2026-12-30": {
      "deep": 1,
      "recall": 4,
      "slots": [
        "09:00-11:00"
      ],
      "note": "Wed PM off",
      "fixed": []
    },
    "2026-12-31": {
      "deep": 1,
      "recall": 12,
      "slots": [
        "09:00-11:00"
      ],
      "fixed": [
        {
          "id": "drill-3",
          "time": "15:00-17:00",
          "module": "COMP219",
          "type": "drill",
          "title": "Calculation Drill: Trees, Backprop, PGM",
          "task": "Calculator-only manual calculations across formula-heavy COMP219 topics."
        }
      ]
    },
    "2027-01-01": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "note": "New Year's Day",
      "fixed": []
    },
    "2027-01-02": {
      "deep": 0,
      "recall": 8,
      "slots": [],
      "fixed": [
        {
          "id": "drill-4",
          "time": "12:30-14:30",
          "module": "COMP228",
          "type": "drill",
          "title": "Applied Scenarios & Weak-Topic Clearance",
          "task": "Write timed paragraph answers for unseen COMP228 briefs + clear remaining Shaky/Blank cards."
        }
      ]
    },
    "2027-01-03": {
      "off": true,
      "deep": 0,
      "recall": 0,
      "slots": [],
      "fixed": []
    },
    "2027-01-04": {
      "deep": 0,
      "recall": 4,
      "slots": [],
      "fixed": [
        {
          "id": "mock-219-1",
          "time": "09:00-12:00",
          "module": "COMP219",
          "type": "mock",
          "title": "Mock 1: COMP219 (2023/24 Paper)",
          "task": "2h strict exam conditions (calculator only) + 1h error audit."
        },
        {
          "id": "mock-207-1",
          "time": "13:00-16:00",
          "module": "COMP207",
          "type": "mock",
          "title": "Mock 1: COMP207 (30 MCQs)",
          "task": "2h strict timed mock + 1h review of every missed option."
        }
      ]
    },
    "2027-01-05": {
      "deep": 0,
      "recall": 4,
      "slots": [],
      "fixed": [
        {
          "id": "mock-201-1",
          "time": "09:00-12:00",
          "module": "COMP201",
          "type": "mock",
          "title": "Mock 1: COMP201 (2h Written)",
          "task": "2h timed written paper + 1h mark-scheme audit."
        },
        {
          "id": "mock-228-1",
          "time": "13:00-16:00",
          "module": "COMP228",
          "type": "mock",
          "title": "Mock 1: COMP228 (2h Written)",
          "task": "2h timed scenario paper + 1h review."
        }
      ]
    },
    "2027-01-06": {
      "deep": 0,
      "recall": 4,
      "slots": [],
      "note": "Wed PM off",
      "fixed": [
        {
          "id": "fix-m1",
          "time": "09:00-11:00",
          "module": "COMP219",
          "type": "drill",
          "title": "Fix Mock 1 Errors (All 4 Modules)",
          "task": "Re-solve every missed question from Mock 1 closed-book."
        }
      ]
    },
    "2027-01-07": {
      "deep": 0,
      "recall": 4,
      "slots": [],
      "fixed": [
        {
          "id": "mock-219-2",
          "time": "09:00-12:00",
          "module": "COMP219",
          "type": "mock",
          "title": "Mock 2: COMP219 (2024/25 Paper)",
          "task": "2h strict exam conditions + 1h error audit."
        },
        {
          "id": "mock-207-2",
          "time": "13:00-16:00",
          "module": "COMP207",
          "type": "mock",
          "title": "Mock 2: COMP207 (30 MCQs)",
          "task": "2h strict timed mock + 1h review."
        }
      ]
    },
    "2027-01-08": {
      "deep": 0,
      "recall": 4,
      "slots": [],
      "fixed": [
        {
          "id": "mock-201-2",
          "time": "09:00-12:00",
          "module": "COMP201",
          "type": "mock",
          "title": "Mock 2: COMP201 (2h Written)",
          "task": "2h timed written paper + 1h review."
        },
        {
          "id": "mock-228-2",
          "time": "13:00-16:00",
          "module": "COMP228",
          "type": "mock",
          "title": "Mock 2: COMP228 (2h Written)",
          "task": "2h timed scenario paper + 1h review."
        }
      ]
    },
    "2027-01-09": {
      "deep": 0,
      "recall": 8,
      "slots": [],
      "fixed": [
        {
          "id": "fix-m2",
          "time": "10:00-12:00",
          "module": "COMP207",
          "type": "drill",
          "title": "Targeted Drills on Lowest Mock 2 Topics",
          "task": "Only drill topics scoring below 75% in Mock 2."
        }
      ]
    },
    "2027-01-10": {
      "deep": 0,
      "recall": 4,
      "slots": [],
      "note": "Stop by 12:00",
      "fixed": [
        {
          "id": "light-final",
          "time": "10:00-11:00",
          "module": "COMP219",
          "type": "drill",
          "title": "Light Formula & Key Concept Review",
          "task": "Stop by noon. Rest before exams start 11 Jan."
        }
      ]
    }
  }
};
