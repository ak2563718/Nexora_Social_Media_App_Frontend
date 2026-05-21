import PostCard from "../../../component/PostCard";

const EXPLORE_POSTS = [
  {
    id: 1,
    author: "Alex Chen",
    role: "AI Research Engineer",
    avatar: "AC",
    time: "3h ago",
    content:
      "LLMs are incredibly good at pattern matching but still struggle with genuine causal reasoning. The next frontier isn't bigger models — it's better architectures for multi-step inference.",
    likes: 334,
    comments: 102,
  },
  {
    id: 2,
    author: "Maria Santos",
    role: "Startup Founder",
    avatar: "MS",
    time: "8h ago",
    content:
      "Year 1 of building in public: We hit $0 → $12k MRR with zero paid ads. Distribution > product in the early days. Nobody tells you this enough.",
    likes: 587,
    comments: 193,
  },
];

export default function ExplorePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <h1 className="text-lg font-bold text-gray-800">Explore</h1>

      {/* Topic chips */}
      <div className="flex flex-wrap gap-2">
        {["AI", "Startups", "Design", "Engineering", "Career"].map((tag) => (
          <button
            key={tag}
            className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium hover:bg-blue-100 transition"
          >
            #{tag}
          </button>
        ))}
      </div>

      {EXPLORE_POSTS.map((post) => (
        <PostCard key={post.id} {...post} />
      ))}
    </div>
  );
}