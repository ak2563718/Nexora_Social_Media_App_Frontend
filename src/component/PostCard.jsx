import { ThumbsUp, MessageCircle, Share2, Bookmark } from "lucide-react";

export default function PostCard({ author, role, avatar, time, content, likes, comments }) {
  return (
    <article className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">

      {/* Author row */}
      <div className="flex items-start justify-between p-4 pb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
            {avatar}
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{author}</p>
            <p className="text-xs text-gray-400">{role} · {time}</p>
          </div>
        </div>
        <button className="p-1.5 rounded-lg hover:bg-gray-100 transition">
          <Bookmark size={16} className="text-gray-400" />
        </button>
      </div>

      {/* Content */}
      <div className="px-4 pb-4">
        <p className="text-sm text-gray-800 leading-relaxed">{content}</p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 px-4 py-3 border-t border-gray-100">
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition">
          <ThumbsUp size={15} />
          <span>{likes}</span>
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-500 hover:bg-gray-100 transition">
          <MessageCircle size={15} />
          <span>{comments}</span>
        </button>
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-500 hover:bg-gray-100 transition ml-auto">
          <Share2 size={15} />
          <span>Share</span>
        </button>
      </div>

    </article>
  );
}