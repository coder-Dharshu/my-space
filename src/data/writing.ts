export interface Article {
  slug: string;
  title: string;
  summary: string;
  publishedDate: string;
  readTime: string;
  tags: string[];
  externalUrl?: string;
  status: "published" | "draft" | "upcoming";
}

export const writingData: Article[] = [
  {
    slug: "engineering-beyond-the-prompt-rag-failures",
    title: "Engineering Beyond the Prompt: Why Most Naive RAG Systems Fail in Production",
    summary:
      "A technical dissection of chunk boundary fragmentation, vocabulary mismatch in dense embeddings, and how cross-encoder re-ranking salvages retrieval precision.",
    publishedDate: "October 2024",
    readTime: "7 min read",
    tags: ["RAG", "Embeddings", "System Architecture", "Evaluation"],
    status: "published",
  },
  {
    slug: "deterministic-agentic-cycles-langgraph",
    title: "Deterministic State Machines in Agentic AI: Escaping Infinite Loops",
    summary:
      "Patterns for building cyclic multi-agent graphs with LangGraph, schema validation guards, cycle termination proofs, and human-in-the-loop checkpoints.",
    publishedDate: "August 2024",
    readTime: "9 min read",
    tags: ["Agents", "LangGraph", "State Machines", "Reliability"],
    status: "published",
  },
  {
    slug: "evaluating-llm-outputs-without-vibes",
    title: "Evaluating Retrieval & Generation Without 'Vibe Checks'",
    summary:
      "Implementing quantitative evaluation using the RAG Triad: measuring context relevance, groundedness, and answer faithfulness in continuous integration pipelines.",
    publishedDate: "June 2024",
    readTime: "6 min read",
    tags: ["Evaluation", "Ragas", "CI/CD", "Metrics"],
    status: "published",
  },
];

