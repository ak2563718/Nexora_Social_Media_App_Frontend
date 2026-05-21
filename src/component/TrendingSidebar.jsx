import { TrendingUp } from 'lucide-react';

export function TrendingSidebar() {
  const trendingTopics = [
    {
      title: 'AI in Software Development',
      posts: '2.3k posts',
    },
    {
      title: 'Remote Work Culture',
      posts: '1.8k posts',
    },
    {
      title: 'Web3 Technologies',
      posts: '1.5k posts',
    },
  ];

  const suggestions = [
    {
      name: 'Sarah Johnson',
      title: 'Product Manager at Tech Corp',
      mutualConnections: 12,
    },
    {
      name: 'Mike Chen',
      title: 'Senior Developer at StartupXYZ',
      mutualConnections: 8,
    },
  ];

  return (
    <aside className="hidden xl:block fixed top-16 right-0 w-80 h-[calc(100vh-64px)] overflow-y-auto p-4">

      {/* TRENDING TOPICS */}
      <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-4 shadow-sm">

        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-5 h-5 text-blue-600" />

          <h2 className="font-semibold text-gray-900 text-lg">
            Trending Topics
          </h2>
        </div>

        <div className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <div
              key={index}
              className="cursor-pointer hover:bg-gray-50 p-3 rounded-xl transition-all duration-200"
            >
              <p className="font-medium text-sm text-gray-900 leading-5">
                {topic.title}
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {topic.posts}
              </p>
            </div>
          ))}
        </div>
      </div>

      
    </aside>
  );
}