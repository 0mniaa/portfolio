export type Role = {
  org: string
  title: string
  dates: string
  bullets: string[]
}

export const roles: Role[] = [
  {
    org: 'DMO',
    title: 'AI Engineer (Part-time)',
    dates: 'Oct 2026 — Present',
    bullets: [
      'Building LLM solutions and AI agents that automate 3 business workflows, saving about 10 hours a week.',
      'Improved answer accuracy from 74% to 86% using LangChain and LangGraph.',
    ],
  },
  {
    org: 'Digitions',
    title: 'Artificial Intelligence Engineer',
    dates: 'Jan 2025 — Aug 2026',
    bullets: [
      'Took 3 generative AI services to production as modular microservices built on open-source foundation models.',
      'Built RAG pipelines from raw data to hybrid search over 10,000+ chunks, cutting hallucinated answers by 20%.',
      'Created multi-step LLM workflows in LangChain and LangGraph, and the backend linking model runtimes, vector databases, REST APIs and data pipelines.',
      'Containerised services with Docker and set up CUDA and C++ bindings, making local inference 1.5x faster.',
      'Benchmarked models and tuned retrieval, latency and overall performance.',
    ],
  },
  {
    org: 'Digital Egypt Pioneers Initiative (MCIT)',
    title: 'Generative AI Trainee',
    dates: 'Jun 2025 — Dec 2025',
    bullets: [
      'Selected for the MCIT scholarship in the AI and Data Science track, Generative AI Professional path.',
      'Delivered Medical Assistant, an end-to-end clinical question-answering system (see Work).',
      'Completed the Business English Track (Round 3) by OTO Courses.',
    ],
  },
]

export const education = {
  school: 'Sadat City University',
  faculty: 'Faculty of Computers and Artificial Intelligence',
  degree: 'BSc Computer Science and Artificial Intelligence',
  dates: 'Oct 2022 — Jul 2026',
}

export const stack: { group: string; items: string[] }[] = [
  { group: 'LLMs and agents', items: ['LLM applications', 'AI agents', 'Multi-agent systems', 'LangChain', 'LangGraph', 'Prompt engineering', 'Tool use', 'MCP', 'Fine-tuning'] },
  { group: 'RAG and search', items: ['RAG pipelines', 'Embeddings', 'Hybrid search', 'BM25', 'Reciprocal rank fusion', 'Cross-encoder reranking', 'FAISS', 'pgvector', 'OCR'] },
  { group: 'Models and ML', items: ['PyTorch', 'Hugging Face', 'Sentence Transformers', 'Qwen', 'BGE', 'Machine learning', 'Deep learning', 'NLP', 'Computer vision', 'Recommender systems'] },
  { group: 'Backend and deployment', items: ['Python', 'C++', 'SQL', 'FastAPI', 'REST APIs', 'Microservices', 'Docker', 'Kubernetes', 'CUDA', 'llama.cpp (GGUF)'] },
  { group: 'Evaluation and tools', items: ['nDCG, precision and recall', 'Model benchmarking', 'Latency optimisation', 'Text-to-SQL', 'Gradio'] },
]
