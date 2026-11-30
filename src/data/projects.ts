export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface TechChoice {
  technology: string;
  role: string;
  whyChosen: string;
}

export interface Challenge {
  challenge: string;
  resolution: string;
}

export interface TradeOff {
  decision: string;
  rationale: string;
  alternativeConsidered: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  featured: boolean;
  period?: string;
  githubUrl?: string;
  techStack: string[];
  summary: {
    problemSolved: string;
    myImplementation: string;
    engineeringDecisions: string;
  };
  caseStudy: {
    problemStatement: string;
    motivation: string;
    architectureOverview: string;
    systemWorkflow: WorkflowStep[];
    technologyChoices: TechChoice[];
    implementationDetails: string[];
    engineeringChallenges: Challenge[];
    tradeOffsAndDecisions: TradeOff[];
    limitations: string[];
    futureImprovements: string[];
  };
}

export const projectsData: Project[] = [
  {
    slug: "end-to-end-rag-document-intelligence",
    title: "End-to-End RAG Document Intelligence",
    tagline:
      "A hybrid retrieval pipeline with structural chunking, dense/sparse indexing, cross-encoder re-ranking and citation-grounded generation",
    category: "RAG Systems",
    featured: true,
    period: "2024",
    githubUrl: "https://github.com/coder-Dharshu/RAG",
    techStack: [
      "Python",
      "LangChain",
      "Qdrant",
      "FastAPI",
      "Hugging Face",
      "BGE-Reranker",
      "Redis",
      "Docker",
    ],
    summary: {
      problemSolved:
        "Standard naive RAG implementations fail on complex documents because arbitrary token-based chunking fragments tables and severs headings from their content, leading to low-precision retrieval and hallucinated answers.",
      myImplementation:
        "Built a full ingestion and query pipeline featuring markdown-aware structural chunking, hybrid dense embedding + BM25 sparse indexing in Qdrant, Reciprocal Rank Fusion to merge candidate pools, BGE-Reranker-Large for cross-encoder re-scoring, and a generation step that enforces inline citations tied to specific chunk IDs.",
      engineeringDecisions:
        "Chose Qdrant for native payload filtering and HNSW performance. Added a cross-encoder re-ranking stage despite its latency overhead because it decisively filtered false-positive semantic matches from the bi-encoder pass, reducing irrelevant context delivered to the LLM.",
    },
    caseStudy: {
      problemStatement:
        "Technical documents — manuals, specifications, regulatory filings — contain nested section hierarchies, dense tables and domain-specific acronyms. Fixed-size chunking (e.g. 500 tokens, 50-token overlap) tears across table rows, disconnects subheadings from body text and delivers semantically impoverished fragments to the generation model, producing answers that either hallucinate or miss critical detail.",
      motivation:
        "The goal was to treat document structure as a first-class concern throughout the RAG pipeline — not just at retrieval time, but from the parsing stage onward. This project explores the full lifecycle: structural extraction, hierarchy-preserving chunking, hybrid search, re-ranking and strict grounded generation.",
      architectureOverview:
        "Ingestion and query are fully decoupled. During ingestion, documents are parsed into structural trees preserving outline hierarchy. Chunks embed both dense sentence vectors and sparse BM25 keyword signals. At query time, parallel search across both indices is merged via RRF, top candidates pass through a cross-encoder, and generation is constrained to cite specific chunk IDs.",
      systemWorkflow: [
        {
          step: "01",
          title: "Document Parsing & Structural Extraction",
          description:
            "Raw PDFs, DOCX and Markdown files are normalised. Tables are extracted as self-contained markdown entities. Section headers are catalogued into an outline tree so every chunk inherits a breadcrumb path.",
        },
        {
          step: "02",
          title: "Structure-Preserving Chunking",
          description:
            "Documents are split along semantic header boundaries rather than arbitrary token counts. Each chunk is prefixed with its breadcrumb (e.g. Document › Section 2 › Table 1) before embedding, preserving parent context.",
        },
        {
          step: "03",
          title: "Hybrid Indexing — Dense + Sparse",
          description:
            "Chunks are vectorised with a dense embedding model and simultaneously indexed into a BM25 sparse index to preserve exact keyword signals, codes and acronyms that embeddings may not capture.",
        },
        {
          step: "04",
          title: "Parallel Retrieval & Reciprocal Rank Fusion",
          description:
            "At query time, dense similarity search and BM25 keyword search run in parallel. Top-30 candidates from each are merged using the Reciprocal Rank Fusion algorithm to produce a unified ranked pool.",
        },
        {
          step: "05",
          title: "Cross-Encoder Re-Ranking",
          description:
            "The fused pool passes through BGE-Reranker-Large, which re-scores each candidate using full query-document cross-attention. The top 5 highest-scoring chunks are selected as the final context.",
        },
        {
          step: "06",
          title: "Citation-Grounded Generation",
          description:
            "The LLM is prompted with a strict constraint requiring all factual claims to cite [Chunk N]. A secondary pass checks that every cited chunk ID actually appeared in the retrieved context.",
        },
      ],
      technologyChoices: [
        {
          technology: "Qdrant",
          role: "Vector database",
          whyChosen:
            "Native HNSW vector indexing, metadata payload filtering and a Rust-based runtime that provides consistent sub-millisecond search latency.",
        },
        {
          technology: "BGE-Reranker-Large",
          role: "Cross-encoder re-ranking",
          whyChosen:
            "Bi-encoder cosine similarity is fast but lacks token-level cross-attention. A cross-encoder jointly reads query and candidate text, substantially improving precision for the final context window.",
        },
        {
          technology: "FastAPI + AsyncIO",
          role: "Query API",
          whyChosen:
            "Handles concurrent queries with native async support and validates all payloads via Pydantic before entering the retrieval pipeline.",
        },
      ],
      implementationDetails: [
        "Custom chunking engine that respects markdown header boundaries and keeps code blocks and tables intact as atomic units.",
        "Query pre-processing layer that classifies query intent and applies HyDE (hypothetical document embedding) for concise or ambiguous queries.",
        "Streaming response over Server-Sent Events to minimise perceived latency at first token.",
        "Ragas evaluation harness measuring Faithfulness, Context Precision and Answer Relevance against a hand-labelled test set.",
      ],
      engineeringChallenges: [
        {
          challenge:
            "Table fragmentation: naive chunkers split 20-row technical tables into individual row fragments, rendering each row meaningless in isolation.",
          resolution:
            "Wrote a table extractor that treats each table as a single atomic chunk, preserving column headers within any sub-chunk if the table must be split.",
        },
        {
          challenge:
            "Vocabulary mismatch: specific part numbers, regulatory codes and acronyms failed semantic vector similarity because embeddings captured general meaning over exact token identity.",
          resolution:
            "Hybrid search with BM25 sparse scoring ensures exact keyword matches are surfaced alongside semantic results and weighted via RRF.",
        },
      ],
      tradeOffsAndDecisions: [
        {
          decision: "Adding a cross-encoder re-ranking stage at the cost of additional latency.",
          rationale:
            "Reduction in irrelevant context passed to the LLM meaningfully lowered hallucination frequency and reduced total token spend on each query.",
          alternativeConsidered: "Pure bi-encoder cosine similarity for end-to-end speed.",
        },
        {
          decision: "Deploying embedding and re-ranking models locally via Hugging Face ONNX runtime.",
          rationale:
            "Deterministic latency, no external API rate limits, and sensitive documents stay within the controlled network boundary.",
          alternativeConsidered: "Third-party hosted embedding APIs.",
        },
      ],
      limitations: [
        "Cross-encoder re-ranking requires dedicated GPU or high-vCPU resources to remain fast under concurrent load.",
        "Complex multi-column visual PDF layouts with overlapping figures still require additional preprocessing.",
      ],
      futureImprovements: [
        "Integrate ColPali for native visual-document retrieval without text extraction loss.",
        "Add GraphRAG entity-relationship extraction for multi-hop reasoning across related documents.",
      ],
    },
  },
  {
    slug: "intelligent-document-processing-platform",
    title: "Intelligent Document Processing Platform",
    tagline:
      "Asynchronous document ingestion with computer vision preprocessing, multi-engine OCR and schema-validated structured extraction",
    category: "Document Intelligence",
    featured: true,
    period: "2024",
    githubUrl: "https://github.com/coder-Dharshu/Test",
    techStack: [
      "Python",
      "FastAPI",
      "Pydantic v2",
      "PyMuPDF",
      "OpenCV",
      "Tesseract OCR",
      "Redis",
      "Docker",
    ],
    summary: {
      problemSolved:
        "Direct LLM extraction from raw OCR output is fragile: noisy scanned documents produce garbled text, and LLMs frequently return type-inconsistent or incomplete JSON that breaks downstream database ingestion.",
      myImplementation:
        "Architected an async pipeline — FastAPI intake endpoint, Redis-backed task queue, OpenCV preprocessing (deskew, binarise, perspective-correct), hybrid text extraction (native digital layer for clean PDFs, OCR for scanned pages), structured LLM extraction via Pydantic v2 schemas, and a two-pass self-correction loop that feeds ValidationError output back to the model.",
      engineeringDecisions:
        "Separated digital-layer extraction from raster OCR to avoid running expensive OCR on clean PDFs. Used Redis Queue rather than synchronous HTTP processing so the API layer never times out on 50+ page documents.",
    },
    caseStudy: {
      problemStatement:
        "Invoices, receipts, contracts and regulatory filings arrive as scanned PDFs, mobile photographs or poorly structured digital documents. Raw OCR output is noisy and unstructured. Direct LLM extraction without preprocessing frequently returns malformed JSON, mistyped field values (e.g. string currency instead of float) and omitted required fields — all of which break downstream database schemas.",
      motivation:
        "The objective was to build a document extraction pipeline that is both format-agnostic and schema-safe. Rather than patching output with post-processing regexes, the system enforces schema compliance at the extraction layer and uses a targeted self-correction loop to resolve validation errors automatically.",
      architectureOverview:
        "Ingestion → Redis queue → CV preprocessing (deskew, binarise, clean) → Hybrid text extraction (digital or OCR) → Layout detection → LLM structured extraction with Pydantic schema → Validation & self-correction loop → Persistence.",
      systemWorkflow: [
        {
          step: "01",
          title: "Document Upload & Job Dispatch",
          description:
            "Client submits a document with a target schema identifier. FastAPI validates the payload, stores the file, and pushes a job ID to the Redis task queue. The API immediately returns HTTP 202 with the job ID.",
        },
        {
          step: "02",
          title: "Computer Vision Preprocessing",
          description:
            "PyMuPDF renders each page. OpenCV detects skew via Hough transforms, applies adaptive thresholding (Otsu binarisation), and corrects perspective on mobile-captured documents.",
        },
        {
          step: "03",
          title: "Hybrid Text Extraction",
          description:
            "Pages with an embedded digital text layer are extracted directly using PyMuPDF. Pages without one — scanned rasters — are routed to Tesseract OCR with bounding-box coordinates preserved.",
        },
        {
          step: "04",
          title: "Schema-Constrained Extraction",
          description:
            "Extracted text is formatted with spatial context and submitted to the LLM with a strict system prompt that includes the target Pydantic JSON Schema definition.",
        },
        {
          step: "05",
          title: "Pydantic Validation & Self-Correction",
          description:
            "The model output is validated against the Pydantic v2 schema. When validation fails, the specific ValidationError messages are appended to the prompt and the model is called again for targeted correction.",
        },
      ],
      technologyChoices: [
        {
          technology: "Pydantic v2",
          role: "Data validation and JSON schema enforcement",
          whyChosen:
            "Rust-backed validation engine and deep integration with modern structured-output LLM frameworks. Provides precise error messages reusable in the correction loop.",
        },
        {
          technology: "OpenCV + PyMuPDF",
          role: "Image preprocessing and PDF rendering",
          whyChosen:
            "Deterministic C-binding performance for image manipulation, deskew and rasterisation without unpredictable Python-level overhead.",
        },
        {
          technology: "Redis Queue",
          role: "Asynchronous task orchestration",
          whyChosen:
            "Lightweight, observable queue that decouples long-running document processing from the API request lifecycle, preventing HTTP timeout failures on large batches.",
        },
      ],
      implementationDetails: [
        "OpenCV pipeline: Otsu binarisation → Hough transform skew detection → affine rotation → perspective correction.",
        "Separation of native digital-layer extraction from raster OCR saves processing time on clean PDFs.",
        "Self-correction loop passes specific Pydantic ValidationError trace fields back to the model, targeting exact offending keys rather than re-running full extraction.",
        "Custom Pydantic validators sanitise currency strings (e.g. '$1,200.50' → 1200.50) before schema validation triggers.",
      ],
      engineeringChallenges: [
        {
          challenge:
            "Skewed and low-contrast mobile document uploads caused OCR to produce garbage tokens and misaligned text.",
          resolution:
            "Built a multi-step image normalisation pipeline with adaptive contrast enhancement and automated perspective transform applied before any text extraction.",
        },
        {
          challenge:
            "LLMs frequently returned string representations of numeric fields (e.g. currency, quantity) instead of float or integer types expected by the schema.",
          resolution:
            "Defined custom Pydantic validators that automatically parse and typecast common string-encoded numeric formats before schema validation triggers.",
        },
      ],
      tradeOffsAndDecisions: [
        {
          decision: "Asynchronous job queue instead of synchronous HTTP processing.",
          rationale:
            "Guarantees zero HTTP timeout failures for multi-page document batches. The tradeoff is a polling or webhook pattern on the client side.",
          alternativeConsidered: "Synchronous streaming response over HTTP.",
        },
        {
          decision: "Skipping OCR on pages with a digital text layer.",
          rationale:
            "OCR on already-encoded digital pages adds latency and often introduces transcription artifacts not present in the original text layer.",
          alternativeConsidered: "Uniform rasterisation and OCR of all pages regardless of content type.",
        },
      ],
      limitations: [
        "Handwritten annotations and cursive signatures still produce low OCR confidence scores.",
        "Extremely complex multi-page nested tables that span page breaks require custom stitching logic not yet implemented.",
      ],
      futureImprovements: [
        "Integrate LayoutLMv3 or a YOLO-document model for spatial segmentation of complex multi-column layouts.",
        "Add a human-in-the-loop review interface for documents with extraction confidence scores below a configurable threshold.",
      ],
    },
  },
  {
    slug: "pramaan-agentic-ai-legal-assistant",
    title: "PRAMAAN — Agentic AI Legal Research Assistant",
    tagline:
      "A stateful multi-agent legal research system built on LangGraph with deterministic citation verification and zero-trust hallucination control",
    category: "Agentic Systems",
    featured: true,
    period: "2024",
    githubUrl: "https://github.com/coder-Dharshu/Pramaan",
    techStack: [
      "Python",
      "LangGraph",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Docker",
    ],
    summary: {
      problemSolved:
        "General-purpose LLMs cannot perform reliable legal research because single-turn prompts lack iterative verification and regularly hallucinate non-existent case citations, making output legally unusable.",
      myImplementation:
        "Designed a LangGraph state graph with four specialised agent nodes: a Query Decomposition planner, a Statutory Retrieval agent querying a pgvector-indexed legal corpus, a Precedent Analyser extracting ratio decidendi, and an Adversarial Fact-Checker that cross-references every cited case against a canonical docket registry before output is generated.",
      engineeringDecisions:
        "Modelled the entire research workflow as a cyclic directed graph with explicit termination conditions and schema-typed state passing between nodes, rather than using an open-ended autonomous agent loop.",
    },
    caseStudy: {
      problemStatement:
        "Legal practitioners cannot rely on conversational LLMs. Single-shot prompts invent plausible-sounding court citations that do not exist, misinterpret jurisdictional distinctions and cannot verify whether a statute has been amended or superseded. A dependable legal assistant must execute multi-step research, formulate sub-hypotheses, verify primary sources and critically challenge its own retrieved material.",
      motivation:
        "PRAMAAN was designed to explore whether agentic architectures with explicit verification nodes can make LLM-generated legal research sufficiently trustworthy for use as a research aid. The core thesis: a hallucination cannot survive a deterministic citation-verification gate.",
      architectureOverview:
        "The system is a LangGraph state machine. A shared Pydantic state object carries the legal question, the research plan, retrieved statutes, precedent excerpts, critic notes and draft output. The graph routes between nodes based on retrieval confidence scores and verification results, with a mandatory critic pass before any output is surfaced.",
      systemWorkflow: [
        {
          step: "01",
          title: "Issue Intake & Query Decomposition",
          description:
            "The Master Orchestrator node parses the legal scenario, identifies applicable domains (e.g. contract law, constitutional provisions) and produces a structured research plan listing required sub-queries.",
        },
        {
          step: "02",
          title: "Statutory & Precedent Retrieval",
          description:
            "Dedicated retrieval nodes query a pgvector-indexed corpus of statutes and judgments using metadata-filtered semantic search (jurisdiction, court hierarchy, date range).",
        },
        {
          step: "03",
          title: "Precedent Analysis",
          description:
            "The Analyser node assesses whether retrieved judgments are binding or merely persuasive authority for the scenario and extracts the core legal principle (ratio decidendi).",
        },
        {
          step: "04",
          title: "Adversarial Citation Verification",
          description:
            "The Critic node independently queries the canonical docket registry for every case citation produced by the retrieval and analysis nodes. Any citation not found in the registry is stripped and flagged.",
        },
        {
          step: "05",
          title: "Legal Memorandum Synthesis",
          description:
            "Only after all citations pass the verification gate does the synthesis node compile a structured legal memorandum with background, issue statement, legal analysis and cited authorities.",
        },
      ],
      technologyChoices: [
        {
          technology: "LangGraph",
          role: "Agent state machine orchestration",
          whyChosen:
            "Provides explicit, debuggable control over cyclic graph execution with deterministic conditional routing — unlike black-box ReAct loops that cannot guarantee cycle termination.",
        },
        {
          technology: "PostgreSQL + pgvector",
          role: "Legal corpus storage and vector retrieval",
          whyChosen:
            "A single operational database handles both structured relational data (statute sections, amendment history, court hierarchy) and HNSW vector retrieval without a separate vector store.",
        },
        {
          technology: "Pydantic State Schema",
          role: "Inter-node state typing",
          whyChosen:
            "All messages passing between agent nodes must conform to a typed Pydantic model, eliminating runtime type errors during graph traversal.",
        },
      ],
      implementationDetails: [
        "Graph-level cycle counter prevents infinite reasoning loops; the graph halts and surfaces an incomplete-research notice after a configurable iteration limit.",
        "Docket registry is a locally indexed database; citation verification never makes speculative external HTTP calls that could return false positives.",
        "LangGraph checkpointing allows saving the full execution state at any node and resuming or branching research workflows.",
        "Human-in-the-loop approval gate is enforced before the final memorandum is exported.",
      ],
      engineeringChallenges: [
        {
          challenge:
            "Early agent prototypes generated divergent sub-queries that drifted far from the original legal question.",
          resolution:
            "Implemented a structured Query Plan contract: the Orchestrator produces a typed manifest that sub-agents cannot expand. Any scope extension requires explicit re-planning.",
        },
        {
          challenge:
            "LLMs generated convincingly formatted but fictitious case citations, indistinguishable from real ones by format alone.",
          resolution:
            "Built a zero-trust citation filter: every citation must resolve in the local docket registry. Unresolvable citations are stripped before the synthesis stage and cannot appear in output.",
        },
      ],
      tradeOffsAndDecisions: [
        {
          decision: "Cyclic graph with mandatory critic node over a faster linear RAG pipeline.",
          rationale:
            "In legal research, an incorrect citation has potentially severe consequences. The added latency of multi-agent verification is a deliberate and necessary trade-off for output trustworthiness.",
          alternativeConsidered: "Single-step RAG with standard LLM generation.",
        },
        {
          decision: "Schema-typed state separation between internal agent notes and external memorandum output.",
          rationale:
            "Keeps the client-facing output clean and formatted while preserving full reasoning traces for engineering inspection without mixing the two concerns.",
          alternativeConsidered: "Streaming raw chain-of-thought directly to the end user.",
        },
      ],
      limitations: [
        "The current legal corpus covers a specific jurisdiction subset; cross-jurisdictional conflict-of-law analysis is not yet supported.",
        "Multi-agent reasoning incurs higher token cost than single-pass retrieval.",
      ],
      futureImprovements: [
        "Automated ingestion of real-time court docket updates and gazette notifications into the retrieval corpus.",
        "Collaborative multi-user sessions with role-based guidance in the legal drafting interface.",
      ],
    },
  },
  {
    slug: "nutriaudit-ai",
    title: "NutriAudit AI — Food Database Completeness Reviewer (PS 134)",
    tagline:
      "A hybrid neuro-symbolic food database governance platform pairing deterministic validation rules and 7 physical anomaly checks with grounded GenAI triage and Pinecone RAG",
    category: "Neuro-Symbolic AI",
    featured: false,
    period: "2025",
    techStack: [
      "Python",
      "Flask",
      "Pydantic",
      "Pandas",
      "Openpyxl",
      "Pinecone",
      "Groq API",
      "Google Gemini",
      "Tailwind CSS",
      "Pytest",
    ],
    summary: {
      problemSolved:
        "Global food databases and dietary platforms often suffer from missing allergen declarations, truncated ingredient lists, duplicate SKUs, and physically impossible nutritional concentrations where hallucinated or imputed fixes pose direct clinical risk.",
      myImplementation:
        "Built a two-stage neuro-symbolic pipeline: Stage 1 runs local deterministic symbolic validation across 10 weighted attributes (CRITICAL 20%, HIGH 10%, LOW 3.33%), zero-hallucination placeholder sanitization, duplicate SKU detection, and 7 cross-field mathematical/chemical anomaly checks; Stage 2 invokes on-demand grounded GenAI triage (Groq/Gemini failover) backed by Pinecone serverless RAG (16,091 vectors, multilingual-e5-large).",
      engineeringDecisions:
        "Enforced strict zero-imputation governance (missing sugar is flagged as missing_high rather than guessed as 0g, and sodium/salt are kept decoupled) while isolating GenAI triage behind deterministic validation to eliminate unnecessary LLM cost on clean records.",
    },
    caseStudy: {
      problemStatement:
        "Consumer health platforms and OpenFoodFacts-style catalogs frequently contain incomplete or contradictory product records—missing allergens, placeholder tokens ('n/a', 'tbd', 'unknown'), duplicate barcodes, or physical contradictions such as >100g macronutrients per 100g product or energy exceeding 900 kcal/100g. In clinical dietetics and anaphylaxis prevention, fabricating or silently imputing missing nutritional figures is unacceptable.",
      motivation:
        "NutriAudit AI (PS 134) was engineered to prove that high-stakes catalog auditing requires deterministic symbolic verification first, paired with retrieval-grounded AI explanations only when auditors inspect flagged anomalies.",
      architectureOverview:
        "Raw CSV/XLSX datasets (552-row demo subset, 16,091-row full catalog, 2,000-row synthetic catalog, or secure user uploads) enter a zero-hallucination sanitizer before Stage 1 symbolic validation in backend/validator.py. Flagged records enter the prioritized review queue (CRITICAL/HIGH/LOW) where Stage 2 invokes Groq/Gemini deep triage grounded in Pinecone verified-safe vectors (is_verified_safe == True).",
      systemWorkflow: [
        {
          step: "01",
          title: "Multi-Dataset Ingestion & Sanitization",
          description:
            "Loads CSV or multi-sheet XLSX files via Pandas/Openpyxl and converts placeholder strings ('n/a', 'tbd', 'unknown', NaN/Inf) into strict None without imputing missing values.",
        },
        {
          step: "02",
          title: "Deterministic Symbolic Validation ($0 Cost)",
          description:
            "Scores 10 mandatory attributes (CRITICAL: ingredients, allergens at 20%; HIGH: calories, protein, sugar, sodium, serving_size at 10%; LOW: carbs, fat, fiber at 3.33%) and checks duplicate SKUs.",
        },
        {
          step: "03",
          title: "7 Physical & Chemical Anomaly Checks",
          description:
            "Audits negative values, >100g/100g concentration limits, 900 kcal/100g thermodynamic ceiling, added vs. total sugars, sugar vs. carbs, saturated vs. total fat, and NaCl sodium-to-salt contradictions.",
        },
        {
          step: "04",
          title: "Pinecone Serverless RAG Retrieval",
          description:
            "Queries the 1024-d multilingual-e5-large Pinecone index (16,091 vectors in food-products namespace) filtered strictly to is_verified_safe == True reference products, with automatic local similarity fallback.",
        },
        {
          step: "05",
          title: "Grounded GenAI Triage & Auditor Assistants",
          description:
            "Executes POST /api/audit/<id> and product/catalog chat assistants across Groq (Qwen) and Gemini failover, backed by Flask REST security allowlists and 10 passing Pytest verification tests.",
        },
      ],
      technologyChoices: [
        {
          technology: "Deterministic Symbolic Engine + Zero-Hallucination Contract",
          role: "Stage 1 Real-Time Auditor",
          whyChosen:
            "Guarantees 100% deterministic math/chemical verification at zero inference cost and strictly forbids ungrounded field imputation (ZERO_HALLUCINATION_GUARANTEE = True).",
        },
        {
          technology: "Pinecone Serverless (multilingual-e5-large)",
          role: "Verified Safe Reference Retrieval",
          whyChosen:
            "Stores 16,091 1024-d catalog vectors with metadata filtering (is_verified_safe == True) so GenAI triage only references anomaly-free products.",
        },
        {
          technology: "Flask REST + Groq / Gemini Multi-Model Failover",
          role: "Backend API & Resilient Inference",
          whyChosen:
            "Provides lightweight REST endpoints (/api/datasets, /api/records, /api/audit/<id>, /api/upload) with werkzeug secure_filename protection, static file allowlisting, and rule-based offline fallback.",
        },
      ],
      implementationDetails: [
        "Built 10 automated Pytest/Unittest contract tests (test_nutriaudit.py) covering zero-hallucination normalization, cross-field math anomalies, XLSX ingestion, duplicate SKU detection, and static file access control.",
        "Hardened static asset serving in backend/main.py with ALLOWED_STATIC_FILES allowlist returning 403 Forbidden for .env, .git/, backend/, or tests/ traversal attempts.",
        "Implemented Neo-Brutalist single-page auditor UI with a dynamic SVG safety speed dial, priority queue filters, and a client-side RFC-4180 CSV parser fallback.",
      ],
      engineeringChallenges: [
        {
          challenge:
            "Preventing GenAI triage models from guessing missing allergen or nutritional fields during compliance reviews.",
          resolution:
            "Separated symbolic missing-field detection from GenAI explanation, enforced strict None normalization, and explicitly constrained triage prompts against fabricating numeric baselines.",
        },
        {
          challenge:
            "Supporting hot-swappable catalogs up to 16,091 rows alongside custom user XLSX/CSV uploads without path traversal risk.",
          resolution:
            "Sanitized uploaded filenames with werkzeug secure_filename, categorized dynamic uploads cleanly, and implemented paginated /api/records filtering.",
        },
      ],
      tradeOffsAndDecisions: [
        {
          decision: "Keep sodium and salt strictly decoupled rather than computing salt = sodium * 2.5.",
          rationale:
            "Food formulations contain mineral binders and non-NaCl sodium additives; synthetic conversion risks corrupting clinical nutrition integrity.",
          alternativeConsidered: "Automatic stoichiometric conversion between sodium and salt fields.",
        },
      ],
      limitations: [
        "External RAG and LLM triage require network access to Pinecone/Groq/Gemini unless running on the built-in local similarity and rule-based fallback.",
      ],
      futureImprovements: [
        "Automated batch supplier outreach export workflows and barcode OCR ingestion integration.",
      ],
    },
  },
];
