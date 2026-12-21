export type CaseStudy = {
  goal: string;
  contributions: string[];
  approach?: string;
  result?: string;
  measurement?: string;
};

// Résumé-sourced descriptions; Meridian Market's scope comes from the user's description.
// Keep benchmark conditions alongside results to distinguish local tests from live usage.
export const caseStudies: Record<string, CaseStudy> = {
  "Sakhi Sahayak": {
    goal: "Support women's safety through distress detection, emergency response, and safer route planning.",
    contributions: [
      "Built real-time location tracking, live monitoring, and emergency response workflows using React, Node.js, Express, MongoDB, and Socket.io.",
      "Integrated Sarvam AI speech-to-text, LangGraph, and LLM-based threat detection for distress signals in English, Hindi, and Marathi.",
      "Developed a safe-routing engine using Dijkstra's algorithm, crime-density mapping, and MongoDB geospatial queries.",
    ],
    approach: "The platform connects multilingual distress detection to SOS workflows, while the routing engine uses location and crime-density information to suggest safer routes and nearby safe zones.",
    result: "Implemented multilingual distress detection, SOS workflows, and geospatial route suggestions in one safety platform.",
  },
  IntelliCredit: {
    goal: "Automate financial research and credit analysis while keeping the basis for recommendations explainable.",
    contributions: [
      "Automated research, credit scoring, and DOCX report generation using Python, LangGraph, and Groq.",
      "Built an explainable scoring engine across seven weighted risk categories on a 0–100 scale, mapped to the 5 Cs of Credit.",
      "Integrated nine research tools and ChromaDB retrieval-augmented generation with transparent recommendations and decision traces.",
    ],
    approach: "The workflow moves from research to risk scoring and then report generation. Weighted categories and decision traces make the recommendation's basis inspectable.",
    result: "Retrieved five chunks from 1,000 synthetic document chunks in 25.2 ms median, with 31.4 ms p95 latency.",
    measurement: "Local benchmark reported in my résumé: 50 warm queries, including query embedding. These timings describe the measured retrieval workload, not end-to-end analysis or production performance.",
  },
  Tweetube: {
    goal: "Build a social platform with posts, comments, likes, follows, media uploads, and authenticated access.",
    contributions: [
      "Built 19 REST API endpoints across five MongoDB models for social features and JWT authentication.",
      "Used a compound index to improve feed-query performance and compared it against a collection scan.",
      "Integrated Cloudinary uploads with a 50 MB limit, bcrypt password hashing, and endpoint rate limiting.",
    ],
    approach: "The Node.js and Express backend manages social data in MongoDB, with Cloudinary handling uploaded media. Feed-query indexing addresses a measured database access bottleneck.",
    result: "Measured 93.6% lower median feed-query latency with the compound index: 2.7 ms versus 42.3 ms for a collection scan.",
    measurement: "Local benchmark reported in my résumé: 100 paired measurements on 50,000 synthetic posts. This measures the database query, not full-page load time or production traffic.",
  },
  "Meridian Market": {
    goal: "Build a shopping website for online retail.",
    contributions: ["Developed Meridian Market as a shopping website project."],
  },
};
