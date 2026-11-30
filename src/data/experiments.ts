export interface AIExperiment {
  id: string;
  title: string;
  description: string;
  status: "Active" | "Completed" | "Prototype";
  technologies: string[];
  findings: string;
  githubUrl?: string;
}

export const experimentsData: AIExperiment[] = [
  {
    id: "colpali-visual-retrieval",
    title: "ColPali Multi-Vector Visual Retrieval Benchmark",
    description:
      "Benchmarking multi-vector visual retrieval models on complex PDF layouts with overlapping diagrams against traditional OCR + text chunking pipelines.",
    status: "Active",
    technologies: ["ColPali", "Vision-Language Models", "PyTorch", "Qdrant"],
    findings:
      "ColPali eliminates table parsing inaccuracies by embedding visual patches directly, but increases index storage size by 8x.",
    githubUrl: "https://github.com/coder-Dharshu",
  },
  {
    id: "semantic-cache-invalidation",
    title: "Context-Aware Semantic Cache Invalidation",
    description:
      "A prototype investigating dynamic thresholding for vector similarity caching in multi-turn conversational agents to prevent stale context re-use.",
    status: "Prototype",
    technologies: ["Redis", "FastAPI", "Cosine Distance", "Python"],
    findings:
      "Dynamic thresholding based on query intent classification reduces cache false hits by 34% compared to static cosine cutoffs.",
    githubUrl: "https://github.com/coder-Dharshu",
  },
  {
    id: "small-language-model-distillation",
    title: "Domain Fine-Tuning of Small Language Models (SLMs)",
    description:
      "Fine-tuning Qwen-2.5-3B and Llama-3.2-3B for strict JSON extraction tasks, evaluating accuracy parity against 70B parameter models at 1/10th the latency.",
    status: "Completed",
    technologies: ["LoRA", "Unsloth", "Hugging Face", "CUDA"],
    findings:
      "With targeted synthetic training data, a 3B parameter model matches frontier model schema compliance on single-document extraction tasks.",
    githubUrl: "https://github.com/coder-Dharshu",
  },
];

