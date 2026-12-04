// ============================================================================
// REVISION SCHEDULE v9 — REAL UoL EXAM TIMETABLE + 3-STAGE FORGETTING CURVE
// ============================================================================
// Official Exam Dates:
//   - COMP207 (Databases)            : Thu 14 Jan 2027, 14:30–16:30 (Mountford Hall)
//   - COMP228 (App Development)      : Mon 18 Jan 2027, 14:30–16:30 (Central Teaching Hub Rm A)
//   - COMP201 (Software Engineering) : Mon 25 Jan 2027, 14:30–16:30 (Mountford Hall)
//   - COMP219 (Advanced AI)          : Wed 27 Jan 2027, 14:30–16:30 (Mountford Hall)
//
// Features:
//   - Topics prioritised by exam proximity (COMP207 & COMP228 finish earliest).
//   - 3-stage forgetting curve ([2, 7, 18] days) clamped per module exam date.
//   - Dedicated inter-exam sprint blocks + 2 timed mocks per module.
// ============================================================================
window.SCHEDULE = {
  "planStart": "2026-11-30",
  "examStart": "2027-01-14",
  "intervals": [
    2,
    7,
    18
  ],
  "modules": {
    "COMP207": {
      "name": "Databases",
      "color": "#2563EB",
      "exam": "30 MCQs \u00b7 2h (60%)",
      "examDate": "2027-01-14",
      "examTime": "14:30\u201316:30",
      "venue": "Mountford Hall, Guild of Students (Bldg 501)"
    },
    "COMP228": {
      "name": "App Development",
      "color": "#D97706",
      "exam": "2h written (50%)",
      "examDate": "2027-01-18",
      "examTime": "14:30\u201316:30",
      "venue": "Room A, Central Teaching Hub (Bldg 221)"
    },
    "COMP201": {
      "name": "Software Engineering",
      "color": "#059669",
      "exam": "2h written (60%)",
      "examDate": "2027-01-25",
      "examTime": "14:30\u201316:30",
      "venue": "Mountford Hall, Guild of Students (Bldg 501)"
    },
    "COMP219": {
      "name": "Advanced AI",
      "color": "#7C3AED",
      "exam": "2h MCQ \u00b7 calc allowed",
      "examDate": "2027-01-27",
      "examTime": "14:30\u201316:30",
      "venue": "Mountford Hall, Guild of Students (Bldg 501)"
    }
  },
  "topics": [
    {
      "id": "207-1",
      "module": "COMP207",
      "mins": 90,
      "title": "L1\u20132: Relational Model & SQL DDL",
      "lectures": [
        "Lecture 1 \u2013 Course Intro & Relational Model",
        "Lecture 2 \u2013 SQL: DDL (CREATE TABLE, Constraints, CRUD)"
      ],
      "task": "Redo Wk 1 tutorial sheet without MySQL; trace PK/FK/UNIQUE constraint violations by hand."
    },
    {
      "id": "228-1",
      "module": "COMP228",
      "mins": 90,
      "title": "Set 0\u20131A: Swift 6.4 Basics, Classes & Structs",
      "lectures": [
        "Set 0 \u2013 Introduction (Admin & Module Structure)",
        "Set 1 (Pt 1) \u2013 Swift 6.4 Basics, Classes & Structs"
      ],
      "task": "Write Swift snippets by hand (structs vs classes, optionals). Explain value vs reference types."
    },
    {
      "id": "201-1",
      "module": "COMP201",
      "mins": 90,
      "title": "L1\u20132: SE Intro, Ethics & Software Processes",
      "lectures": [
        "Lecture 1 \u2013 Module Introduction (Attributes, Ethics, AI)",
        "Lecture 2 \u2013 Software Processes (Waterfall, Evolutionary, Incremental)"
      ],
      "task": "Recall 4 software attributes & ethical duties from memory; contrast Waterfall vs Incremental for 2 scenarios."
    },
    {
      "id": "219-1",
      "module": "COMP219",
      "mins": 60,
      "title": "L1\u20132: Intro & ML Overview",
      "lectures": [
        "Lecture 1 \u2013 Introduction",
        "Lecture 2 \u2013 Machine-Learning-overview"
      ],
      "task": "Drill Part 1 Basic Knowledge MCQs from 23/24 & 24/25 past papers on learning task types."
    },
    {
      "id": "207-2",
      "module": "COMP207",
      "mins": 90,
      "title": "L3\u20134: SQL Queries (SELECT, Joins & Subqueries)",
      "lectures": [
        "Lecture 3 \u2013 SQL Keys & Basic Queries",
        "Lecture 4 \u2013 Advanced SELECT, Joins & Subqueries"
      ],
      "task": "Redo Wk 2 SQL tutorial queries on paper; check NULL handling and join edge cases."
    },
    {
      "id": "201-2",
      "module": "COMP201",
      "mins": 90,
      "title": "L3A\u20133B: Spec/Design/Testing, Agile & SCRUM",
      "lectures": [
        "Lecture 3 \u2013 Software Processes (Design & Testing Stages)",
        "Lecture 3 \u2013 Agile & SCRUM (XP, INVEST User Stories, Kanban)"
      ],
      "task": "Write 3 INVEST user stories with testable acceptance criteria; contrast SCRUM roles & Kanban WIP limits."
    },
    {
      "id": "219-2",
      "module": "COMP219",
      "mins": 60,
      "title": "L3 & L5: Learning Basics & Safety/Reliability",
      "lectures": [
        "Lecture 3 \u2013 Learning-basics",
        "Lecture 5 \u2013 Safety and Reliability"
      ],
      "task": "Closed-book quiz on supervised/unsupervised/RL, generalisation, and AI safety/reliability concepts."
    },
    {
      "id": "228-2",
      "module": "COMP228",
      "mins": 90,
      "title": "Set 1B: Swift Methods, Memory Mgmt (ARC) & Foundation",
      "lectures": [
        "Set 1 (Pt 2) \u2013 Method Syntax, Message Passing, Memory Mgmt & Foundation"
      ],
      "task": "Explain ARC and retain cycles in 3 bullets; trace weak vs strong references in code."
    },
    {
      "id": "207-3",
      "module": "COMP207",
      "mins": 90,
      "title": "L5: VIEWs, UNION, GROUP BY & Intro to ACID",
      "lectures": [
        "Lecture 5 \u2013 Last Lecture on SQL (VIEWs, UNION, GROUP BY, ACID Intro)"
      ],
      "task": "Trace GROUP BY/HAVING vs WHERE outputs and Poll Everywhere traps without running SQL."
    },
    {
      "id": "201-3",
      "module": "COMP201",
      "mins": 90,
      "title": "L5\u20136: Software Requirements & Use Cases",
      "lectures": [
        "Lecture 5 \u2013 Software Requirements (Functional & Verifiable NFRs)",
        "Lecture 6 \u2013 Use Cases, Actors & Full Templates"
      ],
      "task": "Convert 4 vague goals into verifiable NFRs; draw a Use Case diagram with full template descriptions."
    },
    {
      "id": "219-3",
      "module": "COMP219",
      "mins": 90,
      "title": "L4: Probability & Linear Algebra Foundations",
      "lectures": [
        "Lecture 4 \u2013 Probability-Foundation-Linear-Algebra"
      ],
      "task": "Solve marginal, joint, conditional probability and Bayes rule questions with your exam calculator."
    },
    {
      "id": "207-4",
      "module": "COMP207",
      "mins": 90,
      "title": "L6: Transactions & ACID in MySQL",
      "lectures": [
        "Lecture 6 \u2013 On ACID (Transactions, Definitions & Examples)"
      ],
      "task": "Translate SQL blocks into low-level read/write operations; identify Atomicity/Isolation violations."
    },
    {
      "id": "201-4",
      "module": "COMP201",
      "mins": 90,
      "title": "L7\u20139: Hotel Case Study, RE Processes & Security",
      "lectures": [
        "Lecture 7 \u2013 Requirements Case Study: Hotel Booking",
        "Lectures 8 & 9 \u2013 RE Processes, Elicitation, Security & Bell-LaPadula"
      ],
      "task": "Write Given/When/Then criteria for a scenario; drill Bell-LaPadula (no read-up, no write-down) edge cases."
    },
    {
      "id": "219-4",
      "module": "COMP219",
      "mins": 120,
      "title": "L6\u20137: Decision Tree Learning (Entropy & Info Gain)",
      "lectures": [
        "Lecture 6 \u2013 Decision-Tree-Learning-1",
        "Lecture 7 \u2013 Decision-Tree-Learning-2"
      ],
      "task": "Compute Entropy, Conditional Entropy, and Information Gain by hand on a 6-row table using the formula sheet."
    },
    {
      "id": "228-3",
      "module": "COMP228",
      "mins": 90,
      "title": "Set 2A: iOS App Lifecycle, UIKit & MVC",
      "lectures": [
        "Set 2 (Pt 1) \u2013 App Lifecycle, UIKit, MVC & View Fundamentals"
      ],
      "task": "Draw the iOS App Lifecycle and MVC data-flow diagrams from memory without notes."
    },
    {
      "id": "207-5",
      "module": "COMP207",
      "mins": 90,
      "title": "L7: ACID Schedules, Shorthand & Isolation Levels",
      "lectures": [
        "Lecture 7 \u2013 Determining ACID Schedules & Isolation Levels"
      ],
      "task": "Test 5 shorthand schedules for dirty reads, non-repeatable reads, and phantom reads."
    },
    {
      "id": "201-5",
      "module": "COMP201",
      "mins": 90,
      "title": "L10: System Models (Context, DFDs & Statecharts)",
      "lectures": [
        "Lecture 10 \u2013 System Models (Context, Level 0/1 DFDs, Statecharts & FSMs)"
      ],
      "task": "Draw a Context diagram, Level 0 DFD, and a Statechart with guards/actions from a 1-paragraph brief."
    },
    {
      "id": "219-5",
      "module": "COMP219",
      "mins": 90,
      "title": "L8\u20139: Overfitting, k-NN & k-d Trees",
      "lectures": [
        "Lecture 8 \u2013 Overfitting",
        "Lecture 9 \u2013 knn (k-NN, Distance Metrics, Voronoi & k-d Trees)"
      ],
      "task": "Trace 1/2/3-NN on categorical tables; construct a 2D k-d tree by hand splitting on highest-variance median."
    },
    {
      "id": "207-6",
      "module": "COMP207",
      "mins": 120,
      "title": "L8\u20139: Conflict-Serialisability, Precedence Graphs & Locks",
      "lectures": [
        "Lecture 8 \u2013 Conflict-Serialisability & Precedence Graphs",
        "Lecture 9 \u2013 Locks, 2PL & Recoverable/Strict Schedules"
      ],
      "task": "Draw precedence graphs for 6 schedules by hand; classify recoverable, cascadeless, and strict."
    },
    {
      "id": "201-6",
      "module": "COMP201",
      "mins": 90,
      "title": "L11: FSM Apps, Semantic Data Models & Data Dict",
      "lectures": [
        "Lecture 11 \u2013 FSM Applications, Semantic Data Models, Data Dictionary & UML Intro"
      ],
      "task": "Build a predictive-text FSM tree and draft data dictionary entries for a sample entity-relation model."
    },
    {
      "id": "228-4",
      "module": "COMP228",
      "mins": 90,
      "title": "Set 2B: Storyboards, Target-Action, Nav & SwiftUI",
      "lectures": [
        "Set 2 (Pt 2) \u2013 Storyboards, Outlets/Actions, Target-Action, Nav Controllers & SwiftUI"
      ],
      "task": "Compare UIKit vs SwiftUI for a given app brief; trace Target-Action & segue data passing."
    },
    {
      "id": "219-6",
      "module": "COMP219",
      "mins": 90,
      "title": "L10: Linear Regression",
      "lectures": [
        "Lecture 10 \u2013 Linear Regression"
      ],
      "task": "Derive loss gradients, find critical points by hand, and solve past-paper regression MCQs."
    },
    {
      "id": "207-7",
      "module": "COMP207",
      "mins": 90,
      "title": "L10: Crash Recovery (Undo/Redo Logging)",
      "lectures": [
        "Lecture 10 \u2013 Logging & Crash Recovery (Undo, Redo, Undo/Redo & ARIES)"
      ],
      "task": "Run crash-recovery calculations on sample log files by hand and check Wk 4-5 tutorial solutions."
    },
    {
      "id": "201-7",
      "module": "COMP201",
      "mins": 120,
      "title": "L12\u201313: Petri Nets (Classical & High-Level)",
      "lectures": [
        "Lectures 12 & 13 \u2013 Modelling Based on Petri Nets (Markings, Deadlocks, Colour, Time, Hierarchy)"
      ],
      "task": "Compute all reachable markings and deadlocks by hand for 3 Petri nets (traffic lights, readers/writers)."
    },
    {
      "id": "219-7",
      "module": "COMP219",
      "mins": 90,
      "title": "L11: Gradient Descent & Optimisers",
      "lectures": [
        "Lecture 11 \u2013 Gradient Descent"
      ],
      "task": "Compute 3 manual Gradient Descent steps for a given learning rate; contrast SGD, Momentum, and Adam."
    },
    {
      "id": "207-8",
      "module": "COMP207",
      "mins": 90,
      "title": "L11: Deadlocks & Timestamp Scheduling",
      "lectures": [
        "Lecture 11 \u2013 Concurrency Control (Deadlocks, Wait-For Graphs & Timestamps)"
      ],
      "task": "Trace wait-for graphs and timestamp-ordering aborts on Wk 5 tutorial exercises under a 30m timer."
    },
    {
      "id": "228-5",
      "module": "COMP228",
      "mins": 90,
      "title": "Set 3: Data Persistence & Core Data",
      "lectures": [
        "Set 3 \u2013 iOS File System, Property Lists, UserDefaults, JSON/XML & Core Data"
      ],
      "task": "For 4 app scenarios (settings, cache, offline relational data), justify the exact storage choice."
    },
    {
      "id": "201-8",
      "module": "COMP201",
      "mins": 90,
      "title": "L14: Design Methodology & C4 Modelling",
      "lectures": [
        "Lecture 14 \u2013 Design Methodology (C1\u2013C4 Levels & Modular Decomposition)"
      ],
      "task": "Sketch C1, C2, and C3 diagrams for an online service; distinguish containers vs components."
    },
    {
      "id": "207-9",
      "module": "COMP207",
      "mins": 120,
      "title": "L12: MVCC, Relational Algebra & Query Plans",
      "lectures": [
        "Lecture 12 \u2013 MVCC, Relational Algebra & Optimising Query Plans"
      ],
      "task": "Convert SQL to relational algebra trees by hand, execute on small tables, verify in RelaX."
    },
    {
      "id": "219-8",
      "module": "COMP219",
      "mins": 90,
      "title": "L12: Naive Bayes",
      "lectures": [
        "Lecture 12 \u2013 Naive-Bayes"
      ],
      "task": "Calculate Naive Bayes class posteriors (with/without smoothing) on a tabular dataset using only a calculator."
    },
    {
      "id": "201-9",
      "module": "COMP201",
      "mins": 90,
      "title": "L15: Coupling, Cohesion & Encapsulation",
      "lectures": [
        "Lecture 15 \u2013 5 Design Principles, Coupling, Cohesion & Information Hiding"
      ],
      "task": "Recall all 5 design principles; diagnose poor coupling/cohesion in sample classes and refactor."
    },
    {
      "id": "228-6",
      "module": "COMP228",
      "mins": 90,
      "title": "Set 4: App Design, HCI & Cross-Platform",
      "lectures": [
        "Set 4 \u2013 HCI, Desktop vs Mobile, Prototyping, User-Testing & Cross-Platform Dev"
      ],
      "task": "Critique a mobile UI using HCI principles; list 3 concrete trade-offs of native vs cross-platform."
    },
    {
      "id": "207-10",
      "module": "COMP207",
      "mins": 90,
      "title": "L13: Indexing (B+ Trees vs Hash) & Physical Plans",
      "lectures": [
        "Lecture 13 \u2013 Indexes, B+ Trees, Hash Tables & Physical Query Plans"
      ],
      "task": "Choose optimal index (B+ tree vs Hash) for 5 SQL queries; compute worst-case lookup costs."
    },
    {
      "id": "219-9",
      "module": "COMP219",
      "mins": 90,
      "title": "L13\u201314: Adversarial Attacks & Defences (FGSM)",
      "lectures": [
        "Lecture 13 \u2013 Adversarial Attacks on Machine Learning",
        "Lecture 14 \u2013 Adversarial Defence & Assignment Briefing"
      ],
      "task": "Compute an FGSM perturbation x' = x + \u03b5\u00b7sign(\u2207J) by hand; map attack types to defences (links to CA1)."
    },
    {
      "id": "201-10",
      "module": "COMP201",
      "mins": 90,
      "title": "L16: Distributed Arch & Microservices",
      "lectures": [
        "Lecture 16 \u2013 Distributed Architectures, Microservices, Repository & Control Models"
      ],
      "task": "Compare Repository vs Microservices and Centralised vs Broadcast/Event-driven control in exam paragraphs."
    },
    {
      "id": "207-11",
      "module": "COMP207",
      "mins": 90,
      "title": "L14: Distributed DBMSs & Semi-Joins",
      "lectures": [
        "Lecture 14 \u2013 Distributed DBMSs, Fragmentation & Semi-Joins"
      ],
      "task": "Drill bit-cost calculations for simple transfer vs semi-join on Wk 7 exercises until automatic."
    },
    {
      "id": "219-10",
      "module": "COMP219",
      "mins": 90,
      "title": "L15\u201316: Deep Learning Intro & Functional View",
      "lectures": [
        "Lecture 15 \u2013 DL-intro",
        "Lecture 16 \u2013 DL-Functional-View-and-Features"
      ],
      "task": "Trace perceptron/MLP forward equations and activation functions; solve DL Part 1 MCQs."
    },
    {
      "id": "201-11",
      "module": "COMP201",
      "mins": 90,
      "title": "L17: Client-Server, Hexagonal & Resilience",
      "lectures": [
        "Lecture 17 \u2013 3-Tier, Thin/Fat Client, Hexagonal Architecture & Cache/Fallback"
      ],
      "task": "Draw Hexagonal architecture (core, ports, adapters) from memory; explain thin vs fat client trade-offs."
    },
    {
      "id": "228-7",
      "module": "COMP228",
      "mins": 90,
      "title": "Set 5: Web Services & External Data Sources",
      "lectures": [
        "Set 5 \u2013 Web Services, External APIs, JSON/XML & Mobile-First Design"
      ],
      "task": "Complete lecture exercises on REST/JSON parsing; draft 2 scenario exam answers on async loading."
    },
    {
      "id": "207-12",
      "module": "COMP207",
      "mins": 90,
      "title": "L15\u201316: XML, DTD & XPath",
      "lectures": [
        "Lecture 15 \u2013 XML, DTD & XPath",
        "Lecture 16 \u2013 XPath Conditions & Tree Queries"
      ],
      "task": "Check well-formedness vs DTD validity; write XPath expressions against a sample XML tree on paper."
    },
    {
      "id": "219-11",
      "module": "COMP219",
      "mins": 120,
      "title": "L17: Deep Learning Forward & Backward Pass",
      "lectures": [
        "Lecture 17 \u2013 DL-Forward-and-Backward-Computation"
      ],
      "task": "Perform a full manual forward pass and chain-rule backpropagation on a 2-layer computational graph."
    },
    {
      "id": "201-12",
      "module": "COMP201",
      "mins": 90,
      "title": "L18\u201319: OO Design Concepts & Hotel Noun Analysis",
      "lectures": [
        "Lecture 18 \u2013 Concepts of OO Design (State/Behaviour/Identity, Polymorphism)",
        "Lecture 19 \u2013 Case Study: Hotel Booking (Noun Analysis)"
      ],
      "task": "Run noun analysis on an unseen 1-paragraph spec to separate classes, attributes, and inferred classes."
    },
    {
      "id": "207-13",
      "module": "COMP207",
      "mins": 90,
      "title": "L17\u201318: XQuery & NoSQL Databases",
      "lectures": [
        "Lecture 17 \u2013 NoSQL Stores (Key-Value, Document, Column, Graph)",
        "Lecture 18 \u2013 XQuery, XML in SQL & NoSQL"
      ],
      "task": "Write FLWOR XQuery expressions by hand; contrast MongoDB, HBase, and Neo4j trade-offs."
    },
    {
      "id": "228-8",
      "module": "COMP228",
      "mins": 90,
      "title": "Set 6: Multimedia & SwiftUI",
      "lectures": [
        "Set 6 \u2013 Multimedia (Images, Video, Audio) & SwiftUI"
      ],
      "task": "Complete set exercises on media handling and declarative state updates in SwiftUI."
    },
    {
      "id": "219-12",
      "module": "COMP219",
      "mins": 90,
      "title": "L18: Convolutional Neural Networks (CNNs)",
      "lectures": [
        "Lecture 18 \u2013 DL-Convolutional-Neural-Networks"
      ],
      "task": "Calculate output feature-map dimensions (stride/padding), receptive fields, and parameter counts by hand."
    },
    {
      "id": "201-13",
      "module": "COMP201",
      "mins": 120,
      "title": "L20\u201321: UML Class Models & CRC Cards",
      "lectures": [
        "Lecture 20 \u2013 Essentials of Class Models (Multiplicity, Generalization, CRC)",
        "Lecture 21 \u2013 More on Class Models (Aggregation, Composition, XOR, Interfaces)"
      ],
      "task": "Draw a complete UML Class Diagram with multiplicities, navigability, XOR/association class, and CRC cards."
    },
    {
      "id": "207-14",
      "module": "COMP207",
      "mins": 90,
      "title": "L19\u201320: Data Warehouses, Data Mining & Exam Prep",
      "lectures": [
        "Lecture 19 \u2013 Data Warehousing & Security",
        "Lecture 20 \u2013 Data Analysis, Data Mining & Exam Briefing"
      ],
      "task": "Complete remaining Canvas quizzes and drill 15 unseen MCQs covering L15\u201320."
    },
    {
      "id": "219-13",
      "module": "COMP219",
      "mins": 90,
      "title": "L19: Recurrent Neural Networks (RNNs & LSTM)",
      "lectures": [
        "Lecture 19 \u2013 DL-RNN"
      ],
      "task": "Unroll an RNN computational graph by hand; explain vanishing gradients and how LSTM gates fix them."
    },
    {
      "id": "201-14",
      "module": "COMP201",
      "mins": 90,
      "title": "Interaction Diagrams (Sequence, Collab & Activity)",
      "lectures": [
        "Essentials of Interaction Diagrams (Collaboration, Sequence & Activity Diagrams)"
      ],
      "task": "Extract required class methods from a Sequence diagram; draw Sequence & Activity diagrams for a checkout flow."
    },
    {
      "id": "228-9",
      "module": "COMP228",
      "mins": 60,
      "title": "Set 7: Context, Sensors & AR",
      "lectures": [
        "Set 7 \u2013 Context, Spatial Awareness, Sensors & Augmented Reality"
      ],
      "task": "Draft 2 applied scenario answers combining location/sensors, battery constraints, and AR."
    },
    {
      "id": "201-15",
      "module": "COMP201",
      "mins": 90,
      "title": "Verification & Validation (Inspections & V-Model)",
      "lectures": [
        "Verification and Validation (Static vs Dynamic V&V, Inspections, Debugging, V-Model)"
      ],
      "task": "Contrast Verification vs Validation and Inspections vs Testing; draw the V-Model from memory."
    },
    {
      "id": "219-14",
      "module": "COMP219",
      "mins": 90,
      "title": "L20\u201321: Transformers & Agentic AI",
      "lectures": [
        "Lecture 20 \u2013 DL-Transformer",
        "Lecture 21 \u2013 Agentic AI"
      ],
      "task": "Trace Q/K/V self-attention dimensions & masking; contrast Chatbot vs ReAct Agent (think\u2192act\u2192observe)."
    },
    {
      "id": "201-16",
      "module": "COMP201",
      "mins": 120,
      "title": "Software Testing (Black/White-Box, Cyclomatic, OO)",
      "lectures": [
        "Software Testing (Pt 1) \u2013 Defect Testing, Black-Box & Equivalence Partitioning",
        "Software Testing (Pt 2) \u2013 Cyclomatic Complexity, Integration & OO Cluster Testing"
      ],
      "task": "Draw a control-flow graph, compute E-N+2, and derive equivalence partitions + boundary test cases."
    },
    {
      "id": "219-15",
      "module": "COMP219",
      "mins": 90,
      "title": "L22: Model Evaluation (ROC & PR Curves)",
      "lectures": [
        "Lecture 22 \u2013 Model-Evaluation"
      ],
      "task": "Compute Precision, Recall, F1, TPR, FPR from confusion matrices; interpret ROC vs PR on imbalanced data."
    },
    {
      "id": "201-17",
      "module": "COMP201",
      "mins": 90,
      "title": "Project Management (PERT, Slack & Risk)",
      "lectures": [
        "Project Management (Activity Networks, PERT, Early/Late Start-End, Slack, Risk)"
      ],
      "task": "Build a PERT network from a dependency table, compute slack for every task, and mark the critical path."
    },
    {
      "id": "219-16",
      "module": "COMP219",
      "mins": 120,
      "title": "L23\u201324: PGMs Intro, Graphs & Distributions",
      "lectures": [
        "Lecture 23 \u2013 PGM-intro",
        "Lecture 24 \u2013 PGM-Graphs and Distributions"
      ],
      "task": "Factorise joint distributions from Bayesian network DAGs and compute conditional probabilities by hand."
    },
    {
      "id": "201-18",
      "module": "COMP201",
      "mins": 60,
      "title": "Software Cost Estimation & CASE",
      "lectures": [
        "Software Cost Estimation (Productivity, LOC, Pricing Factors)",
        "CASE (Maven, Gradle, Git & Build Pipelines)"
      ],
      "task": "Recall effort/pricing factors and productivity traps (high vs low-level languages); explain CI/build pipelines."
    },
    {
      "id": "219-17",
      "module": "COMP219",
      "mins": 120,
      "title": "L25\u201326: PGM Reasoning Patterns & D-Separation",
      "lectures": [
        "Lecture 25 \u2013 PGM-Reasoning-Patterns",
        "Lecture 26 \u2013 PGM-D-separation (+ Labs 9-10)"
      ],
      "task": "Solve 10 D-separation queries (head-to-head, head-to-tail, tail-to-tail) by hand without notes."
    }
  ],
  "days": {
    "2026-11-30": {
      "studyWindows": [
        "09:00-13:00"
      ],
      "recall": 0,
      "recallWindow": "",
      "windows": "Free 09:00\u201314:00 (lectures 14\u201318)",
      "fixed": [
        {
          "id": "cw-1",
          "time": "13:00\u201314:00",
          "mins": 60,
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: Audit Portfolio & COMP201",
          "task": "List remaining COMP228 mini-app steps (due 11 Dec) and start first missing task."
        }
      ]
    },
    "2026-12-01": {
      "studyWindows": [
        "11:00-12:30"
      ],
      "recall": 0,
      "recallWindow": "",
      "windows": "Free 11:00\u201313:00, 16:00\u201317:00",
      "fixed": [
        {
          "id": "cw-2",
          "time": "16:00\u201317:00",
          "mins": 60,
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: COMP228 Portfolio Build",
          "task": "1h focused Xcode build on portfolio mini-apps."
        }
      ]
    },
    "2026-12-02": {
      "studyWindows": [],
      "recall": 4,
      "recallWindow": "09:00\u201310:00",
      "windows": "Free 09:00\u201310:00 \u00b7 Wed PM off",
      "fixed": []
    },
    "2026-12-03": {
      "studyWindows": [
        "10:00-12:00",
        "13:30-15:00"
      ],
      "recall": 2,
      "recallWindow": "16:30\u201317:00",
      "windows": "Free 10:00\u201312:00, 13:30\u201317:00",
      "fixed": [
        {
          "id": "cw-3",
          "time": "15:00\u201316:30",
          "mins": 90,
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: COMP228 Portfolio Build",
          "task": "1.5h guided steps + additional tasks on remaining mini-apps."
        }
      ]
    },
    "2026-12-04": {
      "studyWindows": [
        "09:00-10:30",
        "13:00-14:30"
      ],
      "recall": 4,
      "recallWindow": "10:30\u201311:00, 14:30\u201315:00",
      "windows": "Free 09:00\u201311:00, 13:00\u201315:00 (228 lab 15\u201317)",
      "fixed": []
    },
    "2026-12-05": {
      "studyWindows": [
        "10:00-13:00"
      ],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sat 10:00\u201314:00 (replaces Wed PM)",
      "fixed": [
        {
          "id": "cw-4",
          "time": "13:00\u201314:00",
          "mins": 60,
          "module": "COMP201",
          "type": "cw",
          "title": "Assignment: COMP228 / COMP201 Work",
          "task": "1h focused coursework progress."
        }
      ]
    },
    "2026-12-06": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sunday rest",
      "fixed": []
    },
    "2026-12-07": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-14:30"
      ],
      "recall": 6,
      "recallWindow": "14:30\u201316:00",
      "windows": "Free 09:00\u201316:00 (lunch 12\u201313; 201 at 16\u201317)",
      "fixed": []
    },
    "2026-12-08": {
      "studyWindows": [
        "11:00-14:00"
      ],
      "recall": 4,
      "recallWindow": "09:00\u201310:00",
      "windows": "Free 09\u201310, 11\u201314, 16\u201317 (228 at 10, 201 at 15)",
      "fixed": [
        {
          "id": "cw-4b",
          "time": "16:00\u201317:00",
          "mins": 60,
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: COMP228 Portfolio Polish",
          "task": "1h build & bug-fix on mini-apps before Friday submission."
        }
      ]
    },
    "2026-12-09": {
      "studyWindows": [],
      "recall": 4,
      "recallWindow": "09:00\u201310:00",
      "windows": "Free 09:00\u201310:00 \u00b7 Wed PM off",
      "fixed": []
    },
    "2026-12-10": {
      "studyWindows": [
        "10:00-12:00"
      ],
      "recall": 2,
      "recallWindow": "16:30\u201317:00",
      "windows": "Free 10:00\u201312:00, 13:30\u201317:00",
      "fixed": [
        {
          "id": "cw-5",
          "time": "13:30\u201316:30",
          "mins": 180,
          "module": "COMP228",
          "type": "cw",
          "title": "Assignment: Finalise & Zip COMP228 Portfolio",
          "task": "3h block to test all 3 final Xcode projects in simulator and zip for tomorrow."
        }
      ]
    },
    "2026-12-11": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-14:30"
      ],
      "recall": 2,
      "recallWindow": "14:30\u201315:00",
      "windows": "Free 09:00\u201312:00, 13:00\u201315:00 (228 lab 15\u201317)",
      "fixed": [
        {
          "id": "due-228",
          "time": "Deadline",
          "mins": 0,
          "module": "COMP228",
          "type": "deadline",
          "title": "Submit COMP228 Portfolio (Part 2)",
          "task": "Upload final zip folder of 3 mini-apps on Canvas."
        }
      ]
    },
    "2026-12-12": {
      "studyWindows": [
        "10:00-13:00"
      ],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sat 10:00\u201314:00 (replaces Wed PM)",
      "fixed": [
        {
          "id": "cw-6",
          "time": "13:00\u201314:00",
          "mins": 60,
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: Start COMP219 CA1",
          "task": "1h setup: read CA1 brief, configure repo, verify baseline run."
        }
      ]
    },
    "2026-12-13": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sunday rest",
      "fixed": []
    },
    "2026-12-14": {
      "studyWindows": [
        "09:00-12:00"
      ],
      "recall": 4,
      "recallWindow": "12:00\u201313:00",
      "windows": "Free 09:00\u201313:00, 14:00\u201316:00",
      "fixed": [
        {
          "id": "cw-7",
          "time": "14:00\u201316:00",
          "mins": 120,
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: COMP219 CA1 Attacks",
          "task": "2h block: implement adversarial attack pipeline & record baseline."
        }
      ]
    },
    "2026-12-15": {
      "studyWindows": [
        "11:00-14:00"
      ],
      "recall": 4,
      "recallWindow": "09:00\u201310:00",
      "windows": "Free 09\u201310, 11\u201314, 16\u201317",
      "fixed": [
        {
          "id": "cw-8",
          "time": "16:00\u201317:00",
          "mins": 60,
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: COMP219 CA1 Defences",
          "task": "1h block: implement defence mechanism & run controlled evaluations."
        }
      ]
    },
    "2026-12-16": {
      "studyWindows": [],
      "recall": 4,
      "recallWindow": "09:00\u201310:00",
      "windows": "Free 09:00\u201310:00 \u00b7 Wed PM off",
      "fixed": []
    },
    "2026-12-17": {
      "studyWindows": [
        "10:00-13:00"
      ],
      "recall": 4,
      "recallWindow": "16:00\u201317:00",
      "windows": "Free 10:00\u201313:00, 14:00\u201317:00",
      "fixed": [
        {
          "id": "cw-9",
          "time": "14:00\u201316:00",
          "mins": 120,
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: COMP219 CA1 Analysis & Report",
          "task": "2h block: generate robustness curves and write report."
        }
      ]
    },
    "2026-12-18": {
      "studyWindows": [
        "09:00-12:00"
      ],
      "recall": 4,
      "recallWindow": "14:00\u201315:00",
      "windows": "Free 09:00\u201312:00, 13:00\u201315:00",
      "fixed": [
        {
          "id": "cw-10",
          "time": "13:00\u201314:00",
          "mins": 60,
          "module": "COMP219",
          "type": "cw",
          "title": "Assignment: COMP219 CA1 Final Check",
          "task": "1h final reproducibility check & export."
        },
        {
          "id": "due-219",
          "time": "Deadline",
          "mins": 0,
          "module": "COMP219",
          "type": "deadline",
          "title": "Submit COMP219 CA1",
          "task": "Upload CA1: Resilience to Adversarial Attack on Canvas."
        }
      ]
    },
    "2026-12-19": {
      "studyWindows": [
        "10:00-14:00"
      ],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sat 10:00\u201314:00 (replaces Wed PM)",
      "fixed": []
    },
    "2026-12-20": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sunday rest",
      "fixed": []
    },
    "2026-12-21": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-16:00"
      ],
      "recall": 4,
      "recallWindow": "16:00\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313)",
      "fixed": []
    },
    "2026-12-22": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-16:00"
      ],
      "recall": 4,
      "recallWindow": "16:00\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313)",
      "fixed": []
    },
    "2026-12-23": {
      "studyWindows": [
        "09:00-11:00"
      ],
      "recall": 4,
      "recallWindow": "11:00\u201312:00",
      "windows": "09:00\u201312:00 \u00b7 Wed PM off",
      "fixed": []
    },
    "2026-12-24": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Christmas Eve",
      "fixed": []
    },
    "2026-12-25": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Christmas Day",
      "fixed": []
    },
    "2026-12-26": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Boxing Day",
      "fixed": []
    },
    "2026-12-27": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sunday rest",
      "fixed": []
    },
    "2026-12-28": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-15:00"
      ],
      "recall": 8,
      "recallWindow": "15:00\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313)",
      "fixed": []
    },
    "2026-12-29": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-15:00"
      ],
      "recall": 8,
      "recallWindow": "15:00\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313)",
      "fixed": []
    },
    "2026-12-30": {
      "studyWindows": [
        "09:00-11:00"
      ],
      "recall": 4,
      "recallWindow": "11:00\u201312:00",
      "windows": "09:00\u201312:00 \u00b7 Wed PM off",
      "fixed": []
    },
    "2026-12-31": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-16:00"
      ],
      "recall": 4,
      "recallWindow": "16:00\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313)",
      "fixed": []
    },
    "2027-01-01": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "New Year's Day",
      "fixed": []
    },
    "2027-01-02": {
      "studyWindows": [
        "10:00-13:00"
      ],
      "recall": 4,
      "recallWindow": "13:00\u201314:00",
      "windows": "Sat 10:00\u201314:00 (replaces Wed PM)",
      "fixed": []
    },
    "2027-01-03": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sunday rest",
      "fixed": []
    },
    "2027-01-04": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-15:30"
      ],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313)",
      "fixed": []
    },
    "2027-01-05": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-15:30"
      ],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313)",
      "fixed": []
    },
    "2027-01-06": {
      "studyWindows": [
        "09:00-11:00"
      ],
      "recall": 4,
      "recallWindow": "11:00\u201312:00",
      "windows": "09:00\u201312:00 \u00b7 Final syllabus & recall \u00b7 Wed PM off",
      "fixed": []
    },
    "2027-01-07": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-15:30"
      ],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313) \u00b7 Finish syllabus",
      "fixed": []
    },
    "2027-01-08": {
      "studyWindows": [
        "09:00-12:00",
        "13:00-15:30"
      ],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 (lunch 12\u201313) \u00b7 Wrap up final topics",
      "fixed": []
    },
    "2027-01-09": {
      "studyWindows": [],
      "recall": 4,
      "recallWindow": "13:00\u201314:00",
      "windows": "Sat 10:00\u201314:00 (replaces Wed PM)",
      "fixed": [
        {
          "id": "mock-207-1",
          "time": "10:00\u201313:00",
          "mins": 180,
          "module": "COMP207",
          "type": "mock",
          "title": "Mock 1: COMP207 (30 MCQs)",
          "task": "2h strict timed 30-MCQ paper + 1h review of every wrong option & edge case."
        }
      ]
    },
    "2027-01-10": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sunday rest",
      "fixed": []
    },
    "2027-01-11": {
      "studyWindows": [],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 \u00b7 COMP207 Sprint Day 1",
      "fixed": [
        {
          "id": "drill-207-sql",
          "time": "09:00\u201312:00",
          "mins": 180,
          "module": "COMP207",
          "type": "drill",
          "title": "COMP207 Drill: SQL, ACID & Serialisability",
          "task": "Timed pass through Wk 1\u20135 tutorial sheets, precedence graphs, and Undo/Redo crash recovery logs."
        },
        {
          "id": "drill-207-qp",
          "time": "13:00\u201315:30",
          "mins": 150,
          "module": "COMP207",
          "type": "drill",
          "title": "COMP207 Drill: RelAlg, Indexing, Distributed & XML",
          "task": "RelaX query trees, B+ tree vs Hash costs, semi-join bit calculations, and XPath/XQuery."
        }
      ]
    },
    "2027-01-12": {
      "studyWindows": [],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 \u00b7 COMP207 Sprint Day 2",
      "fixed": [
        {
          "id": "mock-207-2",
          "time": "09:00\u201312:00",
          "mins": 180,
          "module": "COMP207",
          "type": "mock",
          "title": "Mock 2: COMP207 (Full 30-MCQ Simulation)",
          "task": "2h strict exam conditions (no negative marking \u2014 answer all 30) + 1h error audit."
        },
        {
          "id": "drill-207-quiz",
          "time": "13:00\u201315:30",
          "mins": 150,
          "module": "COMP207",
          "type": "drill",
          "title": "COMP207 Drill: Weekly Canvas Quizzes & Traps",
          "task": "Re-solve all weekly Canvas assessment questions & Poll Everywhere traps closed-book."
        }
      ]
    },
    "2027-01-13": {
      "studyWindows": [],
      "recall": 6,
      "recallWindow": "10:30\u201312:00",
      "windows": "09:00\u201312:00 \u00b7 Wed PM off (pre-exam rest)",
      "fixed": [
        {
          "id": "drill-207-weak",
          "time": "09:00\u201310:30",
          "mins": 90,
          "module": "COMP207",
          "type": "drill",
          "title": "COMP207 Final Weak-Spot & Formula Check",
          "task": "Review every missed MCQ from Mocks 1\u20132, ACID definitions, and semi-join formulas. Stop at noon."
        }
      ]
    },
    "2027-01-14": {
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "EXAM DAY \u00b7 14:30 Mountford Hall",
      "fixed": [
        {
          "id": "prep-207",
          "time": "09:30\u201311:00",
          "mins": 90,
          "module": "COMP207",
          "type": "drill",
          "title": "Morning Warm-Up: COMP207 Key Traps",
          "task": "Light 90m scan of shorthand schedule rules, B+ trees, and XPath syntax. Eat lunch by 12:30."
        },
        {
          "id": "exam-207",
          "time": "14:30\u201316:30",
          "mins": 120,
          "module": "COMP207",
          "type": "exam",
          "title": "EXAM: COMP207 Database Development",
          "task": "Mountford Hall, Liverpool Guild of Students (Bldg 501). 2 hours \u00b7 30 MCQs \u00b7 Arrive by 14:10."
        }
      ]
    },
    "2027-01-15": {
      "studyWindows": [],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 \u00b7 COMP228 Sprint Day 1",
      "fixed": [
        {
          "id": "mock-228-1",
          "time": "09:00\u201312:00",
          "mins": 180,
          "module": "COMP228",
          "type": "mock",
          "title": "Mock 1: COMP228 (2h Written Scenarios)",
          "task": "2h timed written paper covering Swift 6.4, ARC, UIKit/MVC, and SwiftUI + 1h mark-scheme review."
        },
        {
          "id": "drill-228-core",
          "time": "13:00\u201315:30",
          "mins": 150,
          "module": "COMP228",
          "type": "drill",
          "title": "COMP228 Drill: Swift Memory, Lifecycle & Core Data",
          "task": "Write Swift structs/classes/ARC snippets by hand; drill storage trade-offs (Plist vs Core Data)."
        }
      ]
    },
    "2027-01-16": {
      "studyWindows": [],
      "recall": 4,
      "recallWindow": "13:00\u201314:00",
      "windows": "Sat 10:00\u201314:00 (replaces Wed PM) \u00b7 COMP228 Sprint Day 2",
      "fixed": [
        {
          "id": "mock-228-2",
          "time": "10:00\u201313:00",
          "mins": 180,
          "module": "COMP228",
          "type": "mock",
          "title": "Mock 2: COMP228 (Full 2h Written Paper)",
          "task": "2h timed paper focusing on HCI, Web APIs/JSON, Multimedia, and Context/Sensors/AR + 1h audit."
        }
      ]
    },
    "2027-01-17": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sunday rest before COMP228",
      "fixed": []
    },
    "2027-01-18": {
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "EXAM DAY \u00b7 14:30 Central Teaching Hub",
      "fixed": [
        {
          "id": "prep-228",
          "time": "09:30\u201311:00",
          "mins": 90,
          "module": "COMP228",
          "type": "drill",
          "title": "Morning Warm-Up: COMP228 Scenario Frameworks",
          "task": "Review MVC/App Lifecycle diagrams, ARC rules, and HCI principles. Lunch by 12:30."
        },
        {
          "id": "exam-228",
          "time": "14:30\u201316:30",
          "mins": 120,
          "module": "COMP228",
          "type": "exam",
          "title": "EXAM: COMP228 App Development",
          "task": "Room A, Central Teaching Hub (Bldg 221). 2 hours written \u00b7 Arrive by 14:10."
        }
      ]
    },
    "2027-01-19": {
      "studyWindows": [],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 \u00b7 Dual Sprint (201 + 219)",
      "fixed": [
        {
          "id": "mock-219-1",
          "time": "09:00\u201312:00",
          "mins": 180,
          "module": "COMP219",
          "type": "mock",
          "title": "Mock 1: COMP219 (2023/24 Past Paper)",
          "task": "2h strict exam conditions (calculator only) + 1h full error log."
        },
        {
          "id": "drill-201-uml",
          "time": "13:00\u201315:30",
          "mins": 150,
          "module": "COMP201",
          "type": "drill",
          "title": "COMP201 Drill: UML Class, Sequence & Statecharts",
          "task": "Draw complete Class (associations, XOR, CRC), Sequence, and Activity diagrams from briefs."
        }
      ]
    },
    "2027-01-20": {
      "studyWindows": [],
      "recall": 4,
      "recallWindow": "11:00\u201312:00",
      "windows": "09:00\u201312:00 \u00b7 Wed PM off",
      "fixed": [
        {
          "id": "drill-219-calc",
          "time": "09:00\u201311:00",
          "mins": 120,
          "module": "COMP219",
          "type": "drill",
          "title": "COMP219 Drill: Entropy, Backprop, CNNs & PGMs",
          "task": "Calculator-only manual calculations on Decision Trees, chain-rule gradients, and D-separation."
        }
      ]
    },
    "2027-01-21": {
      "studyWindows": [],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 \u00b7 Dual Sprint (201 + 219)",
      "fixed": [
        {
          "id": "mock-201-1",
          "time": "09:00\u201312:00",
          "mins": 180,
          "module": "COMP201",
          "type": "mock",
          "title": "Mock 1: COMP201 (Full 2h Written Paper)",
          "task": "2h timed written paper covering Requirements, Petri Nets, C4, Testing & PERT + 1h review."
        },
        {
          "id": "drill-219-m1fix",
          "time": "13:00\u201315:30",
          "mins": 150,
          "module": "COMP219",
          "type": "drill",
          "title": "COMP219 Drill: Fix Mock 1 Errors + k-NN/SVM/ROC",
          "task": "Re-solve every missed question from 2023/24 paper; drill k-d trees, FGSM, and ROC/PR curves."
        }
      ]
    },
    "2027-01-22": {
      "studyWindows": [],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 \u00b7 Dual Sprint (201 + 219)",
      "fixed": [
        {
          "id": "mock-219-2",
          "time": "09:00\u201312:00",
          "mins": 180,
          "module": "COMP219",
          "type": "mock",
          "title": "Mock 2: COMP219 (2024/25 Past Paper)",
          "task": "2h strict exam conditions (calculator only) + 1h full error log."
        },
        {
          "id": "drill-201-petri",
          "time": "13:00\u201315:30",
          "mins": 150,
          "module": "COMP201",
          "type": "drill",
          "title": "COMP201 Drill: Petri Nets, PERT & Cyclomatic Testing",
          "task": "Reachability/deadlock graphs, PERT slack/critical path, equivalence partitions & E-N+2."
        }
      ]
    },
    "2027-01-23": {
      "studyWindows": [],
      "recall": 4,
      "recallWindow": "13:00\u201314:00",
      "windows": "Sat 10:00\u201314:00 (replaces Wed PM)",
      "fixed": [
        {
          "id": "mock-201-2",
          "time": "10:00\u201313:00",
          "mins": 180,
          "module": "COMP201",
          "type": "mock",
          "title": "Mock 2: COMP201 (Full 2h Written Paper)",
          "task": "2h timed written paper + 1h mark-scheme audit before Monday's exam."
        }
      ]
    },
    "2027-01-24": {
      "off": true,
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "Sunday rest before COMP201",
      "fixed": []
    },
    "2027-01-25": {
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "EXAM DAY \u00b7 14:30 Mountford Hall",
      "fixed": [
        {
          "id": "prep-201",
          "time": "09:30\u201311:00",
          "mins": 90,
          "module": "COMP201",
          "type": "drill",
          "title": "Morning Warm-Up: COMP201 Notations & Definitions",
          "task": "Quick check of UML arrows, C4 levels, Coupling/Cohesion, and PERT formulas. Lunch by 12:30."
        },
        {
          "id": "exam-201",
          "time": "14:30\u201316:30",
          "mins": 120,
          "module": "COMP201",
          "type": "exam",
          "title": "EXAM: COMP201 Software Engineering I",
          "task": "Mountford Hall, Liverpool Guild of Students (Bldg 501). 2 hours written \u00b7 Arrive by 14:10."
        }
      ]
    },
    "2027-01-26": {
      "studyWindows": [],
      "recall": 6,
      "recallWindow": "15:30\u201317:00",
      "windows": "09:00\u201317:00 \u00b7 Final COMP219 Day",
      "fixed": [
        {
          "id": "drill-219-final1",
          "time": "09:00\u201312:00",
          "mins": 180,
          "module": "COMP219",
          "type": "drill",
          "title": "COMP219 Final Pass: Maths, ML & Adversarial",
          "task": "Re-work all missed questions from 23/24 & 24/25 papers on Probability, Trees, k-NN, Bayes & FGSM."
        },
        {
          "id": "drill-219-final2",
          "time": "13:00\u201315:30",
          "mins": 150,
          "module": "COMP219",
          "type": "drill",
          "title": "COMP219 Final Pass: Deep Learning, Transformers & PGMs",
          "task": "Manual backprop, CNN dimensions, self-attention masking, and PGM D-separation."
        }
      ]
    },
    "2027-01-27": {
      "studyWindows": [],
      "recall": 0,
      "recallWindow": "",
      "windows": "FINAL EXAM DAY \u00b7 14:30 Mountford Hall",
      "fixed": [
        {
          "id": "prep-219",
          "time": "09:30\u201311:00",
          "mins": 90,
          "module": "COMP219",
          "type": "drill",
          "title": "Morning Warm-Up: COMP219 Formula Sheet & Calculator",
          "task": "Verify calculator mode, review Entropy/Bayes/Backprop formulas, rest before 14:30."
        },
        {
          "id": "exam-219",
          "time": "14:30\u201316:30",
          "mins": 120,
          "module": "COMP219",
          "type": "exam",
          "title": "EXAM: COMP219 Advanced Artificial Intelligence",
          "task": "Mountford Hall, Liverpool Guild of Students (Bldg 501). 2 hours MCQ \u00b7 Calculators allowed \u00b7 Arrive by 14:10."
        }
      ]
    }
  }
};
