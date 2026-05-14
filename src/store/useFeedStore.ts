import { create } from "zustand";
import type { Article } from "../types";

export type ViewMode = "list" | "grid" | "compact";
export type SortOrder = "newest" | "oldest";

// MOCK DATA
const mockArticles: Article[] = [
  {
    id: "1",
    feedTitle: "Smashing Magazine",
    feedIconColor: "bg-red-500",
    timeAgo: "2h ago",
    title: "Practical Guide To Designing For Colorblind Users",
    snippet:
      "Color blindness affects roughly 8% of men and 0.5% of women worldwide.",
    category: "Design",
    categoryColor: "bg-pink-100 text-pink-700",
    isUnread: true,
    content:
      "<p>Color blindness affects roughly 8% of men and 0.5% of women worldwide. Yet most interfaces rely heavily on color to convey meaning, status, and hierarchy.</p><h3>The Solution</h3><p>Here is how to design interfaces that work for everyone without sacrificing visual richness. Always pair color with another visual indicator, such as icons, patterns, or text labels.</p>",
  },
  {
    id: "2",
    feedTitle: "Cloudflare Blog",
    feedIconColor: "bg-orange-500",
    timeAgo: "3h ago",
    title: "How We Reduced P99 Latency by 60%",
    snippet:
      "Our engineering team spent the last quarter rethinking how we cache at the edge.",
    category: "Backend & DevOps",
    categoryColor: "bg-yellow-100 text-yellow-800",
    isUnread: true,
    content:
      "<p>Our engineering team spent the last quarter rethinking how we cache at the edge. The result: dramatically lower tail latency for our most demanding customers.</p><p>We achieved this by implementing a new edge-first caching tier written in Rust.</p>",
  },
  {
    id: "3",
    feedTitle: "CSS-Tricks",
    feedIconColor: "bg-blue-500",
    timeAgo: "5h ago",
    title: "Container Queries In Real-World Layouts",
    snippet:
      "Build components that adapt to their parent rather than the viewport.",
    category: "Frontend",
    categoryColor: "bg-blue-100 text-blue-700",
    isUnread: false,
    content:
      "<p>Container queries allow components to respond to the size of their parent element instead of the browser window.</p>",
  },
  {
    id: "4",
    feedTitle: "MDN Blog",
    feedIconColor: "bg-green-600",
    timeAgo: "6h ago",
    title: "New JavaScript Features You Should Know",
    snippet:
      "A roundup of the latest ECMAScript additions supported by modern browsers.",
    category: "Frontend",
    categoryColor: "bg-blue-100 text-blue-700",
    isUnread: true,
    content:
      "<p>Modern JavaScript now includes features like Array grouping, top-level await, and improved temporal APIs.</p>",
  },
  {
    id: "5",
    feedTitle: "Figma Blog",
    feedIconColor: "bg-purple-500",
    timeAgo: "8h ago",
    title: "Design Systems That Scale",
    snippet: "How teams maintain consistency across hundreds of components.",
    category: "Design",
    categoryColor: "bg-pink-100 text-pink-700",
    isUnread: false,
    content:
      "<p>Strong design systems reduce duplication and improve collaboration between designers and engineers.</p>",
  },
  {
    id: "6",
    feedTitle: "Vercel Blog",
    feedIconColor: "bg-black",
    timeAgo: "10h ago",
    title: "Introducing Faster Edge Functions",
    snippet: "A new runtime architecture improves cold starts and throughput.",
    category: "Backend & DevOps",
    categoryColor: "bg-yellow-100 text-yellow-800",
    isUnread: true,
    content:
      "<p>Our latest runtime reduces startup times and enables more responsive applications worldwide.</p>",
  },
  {
    id: "7",
    feedTitle: "The Pragmatic Engineer",
    feedIconColor: "bg-indigo-500",
    timeAgo: "12h ago",
    title: "How Engineering Teams Grow Without Slowing Down",
    snippet:
      "Processes that help organizations scale while preserving developer productivity.",
    category: "General Tech",
    categoryColor: "bg-gray-100 text-gray-700",
    isUnread: false,
    content:
      "<p>High-performing teams focus on autonomy, clear ownership, and pragmatic tooling choices.</p>",
  },
  {
    id: "8",
    feedTitle: "Hacker News Best",
    feedIconColor: "bg-orange-600",
    timeAgo: "14h ago",
    title: "SQLite in Production at Massive Scale",
    snippet: "Why small, embedded databases continue to power serious systems.",
    category: "General Tech",
    categoryColor: "bg-gray-100 text-gray-700",
    isUnread: true,
    content:
      "<p>SQLite is widely used in production because of its simplicity, reliability, and excellent performance.</p>",
  },
  {
    id: "9",
    feedTitle: "Simon Willison's Weblog",
    feedIconColor: "bg-teal-500",
    timeAgo: "16h ago",
    title: "Building Local AI Tools With SQLite",
    snippet:
      "Combining embeddings, vector search, and SQL for practical AI apps.",
    category: "AI & ML",
    categoryColor: "bg-violet-100 text-violet-700",
    isUnread: true,
    content:
      "<p>SQLite paired with embeddings provides a lightweight way to build local search and AI-powered applications.</p>",
  },
  {
    id: "10",
    feedTitle: "Hugging Face Blog",
    feedIconColor: "bg-yellow-500",
    timeAgo: "18h ago",
    title: "Fine-Tuning Small Language Models",
    snippet: "How to adapt compact models for domain-specific tasks.",
    category: "AI & ML",
    categoryColor: "bg-violet-100 text-violet-700",
    isUnread: false,
    content:
      "<p>Parameter-efficient fine-tuning techniques make customization possible even on modest hardware.</p>",
  },
  {
    id: "11",
    feedTitle: "Kent C. Dodds",
    feedIconColor: "bg-rose-500",
    timeAgo: "1d ago",
    title: "Testing React Components With Confidence",
    snippet: "Focus on user behavior instead of implementation details.",
    category: "Frontend",
    categoryColor: "bg-blue-100 text-blue-700",
    isUnread: true,
    content:
      "<p>Tests should resemble how users interact with your application to provide meaningful coverage.</p>",
  },
  {
    id: "12",
    feedTitle: "Nielsen Norman Group",
    feedIconColor: "bg-cyan-600",
    timeAgo: "1d ago",
    title: "Common UX Mistakes in Dashboard Design",
    snippet: "Avoid clutter and highlight the most important metrics.",
    category: "Design",
    categoryColor: "bg-pink-100 text-pink-700",
    isUnread: false,
    content:
      "<p>Dashboards should prioritize actionable information and reduce unnecessary visual noise.</p>",
  },
];

interface FeedState {
  articles: Article[];
  viewMode: ViewMode;
  sortOrder: SortOrder;
  setViewMode: (mode: ViewMode) => void;
  toggleSortOrder: () => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  articles: mockArticles,
  viewMode: "list",
  sortOrder: "newest",
  setViewMode: (mode) => set({ viewMode: mode }),
  toggleSortOrder: () =>
    set((state) => ({
      sortOrder: state.sortOrder === "newest" ? "oldest" : "newest",
    })),
}));
