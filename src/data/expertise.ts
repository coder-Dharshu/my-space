export interface SkillItem {
  name: string;
  note?: string;
  level: "applied" | "familiar";
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  skills: SkillItem[];
  principles?: string[];
}

export const expertiseData: ExpertiseCategory[] = [
  {
    id: "ai-ml-llm",
    title: "AI, Machine Learning & LLM Engineering",
    subtitle: "Models, training, fine-tuning & inference",
    description:
      "Hands-on experience building LLM-powered applications with structured prompt pipelines, embedding models, and retrieval orchestration. Familiar with transformer architectures and practical fine-tuning techniques.",
    skills: [
      { name: "LangChain", level: "applied", note: "Used in RAG pipelines and agent orchestration" },
      { name: "LangGraph", level: "applied", note: "Stateful multi-agent workflow graphs" },
      { name: "LlamaIndex", level: "applied", note: "Document indexing and retrieval" },
      { name: "Hugging Face Transformers", level: "applied", note: "Embeddings and local inference" },
      { name: "PyTorch", level: "familiar", note: "Model experimentation and fine-tuning" },
      { name: "Prompt Engineering", level: "applied" },
      { name: "DSPy", level: "familiar", note: "Declarative LM programming" },
    ],
    principles: [
      "Hallucination mitigation via structured grounding and citation enforcement",
      "Token budget management and context-window efficiency",
      "Systematic evaluation over subjective prompt quality assessment",
    ],
  },
  {
    id: "rag-retrieval",
    title: "Retrieval-Augmented Generation",
    subtitle: "Indexing, search & context delivery",
    description:
      "Designed and implemented production-oriented RAG architectures featuring hybrid dense-sparse search, structural chunking strategies, and cross-encoder re-ranking pipelines.",
    skills: [
      { name: "Hybrid Dense + Sparse Retrieval", level: "applied" },
      { name: "BM25 / Sparse Indexing", level: "applied" },
      { name: "Cross-Encoder Re-Ranking (BGE)", level: "applied" },
      { name: "Reciprocal Rank Fusion (RRF)", level: "applied" },
      { name: "Structural / Semantic Chunking", level: "applied" },
      { name: "Ragas Evaluation Framework", level: "applied", note: "Faithfulness, recall & relevance metrics" },
      { name: "HyDE (Hypothetical Document Embedding)", level: "familiar" },
    ],
    principles: [
      "Structure-preserving chunking over naive token slicing",
      "Two-stage retrieval for precision over single vector-similarity pass",
      "Quantitative evaluation in CI/CD instead of qualitative vibe checks",
    ],
  },
  {
    id: "agentic-systems",
    title: "Agentic AI Systems",
    subtitle: "Orchestration, state machines & verification",
    description:
      "Built stateful multi-agent systems using LangGraph with deterministic execution graphs, cycle-breaking safeguards, and human-in-the-loop verification gates.",
    skills: [
      { name: "LangGraph State Machines", level: "applied" },
      { name: "Multi-Agent Orchestration", level: "applied" },
      { name: "Agent Memory & Checkpointing", level: "applied" },
      { name: "Tool Calling & Function Routing", level: "applied" },
      { name: "Zero-Trust Citation Verification", level: "applied" },
    ],
    principles: [
      "Explicit state graphs over uncontrolled autonomous swarms",
      "Deterministic validation gates before final output generation",
      "Audit checkpoints enabling inspectable and debuggable agent runs",
    ],
  },
  {
    id: "backend",
    title: "Backend & API Development",
    subtitle: "APIs, async workers & data contracts",
    description:
      "Built FastAPI-based async services with Pydantic-enforced data contracts, Redis-based task queues for long-running document processing, and streaming response endpoints.",
    skills: [
      { name: "Python", level: "applied" },
      { name: "FastAPI", level: "applied", note: "Async REST APIs with Pydantic v2" },
      { name: "Pydantic v2", level: "applied", note: "Strict data validation and JSON schema" },
      { name: "Redis / Celery", level: "applied", note: "Async task queues for batch processing" },
      { name: "Server-Sent Events (SSE)", level: "applied", note: "Token streaming" },
      { name: "Flask", level: "familiar" },
      { name: "TypeScript / Node.js", level: "familiar" },
    ],
  },
  {
    id: "databases-retrieval",
    title: "Databases & Retrieval Systems",
    subtitle: "Vector stores, relational & caching",
    description:
      "Applied experience with vector databases, PostgreSQL vector extensions, and Redis semantic caching for AI applications requiring fast and filtered retrieval.",
    skills: [
      { name: "Qdrant", level: "applied", note: "HNSW indexing, payload filtering" },
      { name: "PostgreSQL + pgvector", level: "applied", note: "Vector search alongside relational data" },
      { name: "ChromaDB", level: "applied", note: "Lightweight embedded vector store" },
      { name: "Redis", level: "applied", note: "Semantic caching and task queuing" },
      { name: "SQL", level: "applied" },
      { name: "Pinecone", level: "familiar" },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure & Developer Tools",
    subtitle: "Containers, tracing & deployment",
    description:
      "Uses Docker for reproducible development environments, Git and GitHub Actions for version control and CI workflows, and observability tools for tracing LLM-powered services.",
    skills: [
      { name: "Docker & Docker Compose", level: "applied" },
      { name: "Git & GitHub Actions", level: "applied" },
      { name: "Linux / POSIX", level: "applied" },
      { name: "Langfuse", level: "applied", note: "LLM tracing and span analytics" },
      { name: "OpenCV & PyMuPDF", level: "applied", note: "Document preprocessing pipelines" },
      { name: "AWS (S3, EC2 basics)", level: "familiar" },
      { name: "MLflow", level: "familiar" },
    ],
  },
];
