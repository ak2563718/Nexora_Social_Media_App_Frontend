"use client";

import { useEffect, useState } from "react";

import {
  Users,
  TrendingUp,
  Shield,
  Globe,
  ThumbsUp,
  MessageCircle,
  Share2,
  Bookmark,
  Image,
  Link as LinkIcon,
  Smile,
  Send,
  Bell,
  BellOff,
  MoreHorizontal,
  Star,
} from "lucide-react";

import { useRouter, useParams } from "next/navigation";

import { useDispatch, useSelector } from "react-redux";

import { getCommunitybyId, joinCommunity } from "@/redux/features/community/communityAction";

// ─────────────────────────────────────────────
// Helper
// ─────────────────────────────────────────────

function formatCount(n) {
  if (!n) return 0;

  if (n >= 1000000) {
    return (n / 1000000).toFixed(1) + "M";
  }

  if (n >= 1000) {
    return (n / 1000).toFixed(1) + "k";
  }

  return n;
}

// ─────────────────────────────────────────────
// Post Creator
// ─────────────────────────────────────────────

function PostCreator({ onPost, communityName }) {
  const [text, setText] = useState("");

  const [focused, setFocused] = useState(false);

  const handlePost = () => {
    if (!text.trim()) return;

    onPost(text);

    setText("");

    setFocused(false);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

      <div className="p-4">

        <div className="flex gap-3">

          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
            Y
          </div>

          <div className="flex-1">

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setFocused(true)}
              rows={focused ? 3 : 1}
              placeholder={`Share something with ${
                communityName || "community"
              }...`}
              className="w-full resize-none outline-none text-sm"
            />

          </div>

        </div>

      </div>

      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 bg-gray-50">

        <div className="flex items-center gap-2">

          <button className="p-2 rounded-lg hover:bg-gray-200">
            <Image size={16} />
          </button>

          <button className="p-2 rounded-lg hover:bg-gray-200">
            <LinkIcon size={16} />
          </button>

          <button className="p-2 rounded-lg hover:bg-gray-200">
            <Smile size={16} />
          </button>

        </div>

        <button
          onClick={handlePost}
          disabled={!text.trim()}
          className="px-4 py-2 bg-blue-500 text-white rounded-xl text-sm font-semibold disabled:opacity-50"
        >
          <div className="flex items-center gap-2">
            <Send size={14} />
            Post
          </div>
        </button>

      </div>

    </div>
  );
}

// ─────────────────────────────────────────────
// Post Card
// ─────────────────────────────────────────────

function PostCard({ post }) {
  const [liked, setLiked] = useState(false);

  const [saved, setSaved] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

      {/* image */}

      {post?.imageUrl && (
        <div className="w-full h-60 overflow-hidden">
          <img
            src={post.imageUrl}
            alt="post"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-4">

        {/* author */}

        <div className="flex items-center justify-between mb-4">

          <div className="flex items-center gap-3">

            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
              {post?.author?.name?.charAt(0) || "U"}
            </div>

            <div>

              <h3 className="text-sm font-semibold text-gray-800">
                {post?.author?.name || "Unknown User"}
              </h3>

              <p className="text-xs text-gray-400">
                {new Date(post.createdAt).toLocaleDateString()}
              </p>

            </div>

          </div>

          <button className="p-2 rounded-lg hover:bg-gray-100">
            <MoreHorizontal size={16} />
          </button>

        </div>

        {/* content */}

        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          {post?.content}
        </p>

        {/* actions */}

        <div className="flex items-center gap-2 border-t pt-3">

          <button
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm transition ${
              liked
                ? "bg-blue-100 text-blue-600"
                : "hover:bg-gray-100 text-gray-600"
            }`}
          >
            <ThumbsUp size={14} />
            {liked ? 1 : 0}
          </button>

          <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm hover:bg-gray-100 text-gray-600">
            <MessageCircle size={14} />
            0
          </button>

          <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm hover:bg-gray-100 text-gray-600">
            <Share2 size={14} />
            0
          </button>

          <button
            onClick={() => setSaved(!saved)}
            className={`ml-auto p-2 rounded-lg transition ${
              saved
                ? "bg-blue-100 text-blue-600"
                : "hover:bg-gray-100 text-gray-500"
            }`}
          >
            <Bookmark size={15} />
          </button>

        </div>

      </div>

    </div>
  );
}

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────

export default function CommunityOverview() {

  const dispatch = useDispatch();

  const router = useRouter();

  const params = useParams();

  const { community, loading } = useSelector(
    (state) => state.community
  );

  const [posts, setPosts] = useState([]);

  const [joined, setJoined] = useState(false);

  const [notified, setNotified] = useState(false);

  const [sort, setSort] = useState("Hot");

  // fetch community
 console.log("community is getting or not and params too",community,params.id)

  useEffect(() => {
      dispatch(getCommunitybyId(params.id));
  }, [dispatch, params.id]);

  // sync posts

  useEffect(() => {

    if (community?.posts) {
      setPosts(community.posts);
    }

    if (community?.isJoined !== undefined) {
      setJoined(community.isJoined);
    }

  }, [community]);

  // add post locally

  const handleNewPost = (text) => {

    const newPost = {
      id: Date.now(),

      content: text,

      imageUrl: null,

      createdAt: new Date(),

      author: {
        name: "You",
      },
    };

    setPosts((prev) => [newPost, ...prev]);
  };

  // loading

  // if (loading) {
  //   return (
  //     <div className="h-screen flex justify-center items-center">
  //       Loading...
  //     </div>
  //   );
  // }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">

      {/* Banner */}

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden mb-6">

        <div className="h-32 bg-gradient-to-r from-orange-400 via-pink-500 to-rose-600" />

        <div className="px-5 pb-5">

          {/* header */}

          <div className="flex flex-wrap items-end justify-between gap-4 -mt-8 mb-5">

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 border-4 border-white flex items-center justify-center text-white text-2xl font-bold shadow-md">
              {community?.name?.charAt(0)}
            </div>

            <div className="flex items-center gap-2">

              {joined && (
                <button
                  onClick={() => setNotified(!notified)}
                  className="p-2 rounded-xl border border-gray-200 hover:bg-gray-100"
                >
                  {notified ? (
                    <Bell
                      size={16}
                      className="text-blue-500"
                    />
                  ) : (
                    <BellOff size={16} />
                  )}
                </button>
              )}


              <button
              onClick={()=>{
                console.log('clicked')
                dispatch(joinCommunity(community.id))}}
                className={`px-5 py-2 rounded-xl text-sm font-semibold transition ${
                  joined
                    ? "bg-gray-100 border border-gray-200 text-gray-700"
                    : "bg-blue-500 hover:bg-blue-600 text-white"
                }`}
              >
                {joined ? "Joined ✓" : "Join Community"}
              </button>

            </div>

          </div>

          {/* info */}

          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            {community?.name}
          </h1>

          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            {community?.description}
          </p>

          {/* stats */}

          <div className="flex flex-wrap gap-5 text-sm">

            <div className="flex items-center gap-1 text-gray-600">
              <Users size={14} />
              <span className="font-semibold text-gray-900">
                {formatCount(
                  community?.members?.length
                )}
              </span>
              members
            </div>

            <div className="flex items-center gap-1 text-gray-600">
              <Globe size={14} />
              {community?.type}
            </div>

            <div className="flex items-center gap-1 text-gray-600">
              <Star size={14} />
              {new Date(
                community?.createdAt
              ).toLocaleDateString()}
            </div>

          </div>

        </div>

      </div>

      {/* content */}

      <div className="flex gap-6 items-start">

        {/* feed */}

        <div className="flex-1 space-y-4">

          <PostCreator
            onPost={handleNewPost}
            communityName={community?.name}
          />

          {/* sort */}

          <div className="flex items-center gap-2">

            {["Hot", "New", "Top"].map((item) => (

              <button
                key={item}
                onClick={() => setSort(item)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  sort === item
                    ? "bg-blue-500 text-white"
                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

          {/* posts */}

          {posts?.length > 0 ? (

            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
              />
            ))

          ) : (

            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-gray-500">
              No Posts Found
            </div>

          )}

        </div>

        {/* sidebar */}

        <aside className="hidden lg:block w-72 space-y-4">

          {/* community info */}

          <div className="bg-white border border-gray-200 rounded-2xl p-4">

            <h2 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Shield
                size={14}
                className="text-blue-500"
              />
              Community Info
            </h2>

            <div className="space-y-2 text-sm text-gray-600">

              <p>
                <span className="font-semibold">
                  Name:
                </span>{" "}
                {community?.name}
              </p>

              <p>
                <span className="font-semibold">
                  Type:
                </span>{" "}
                {community?.type}
              </p>

              <p>
                <span className="font-semibold">
                  Slug:
                </span>{" "}
                {community?.slug}
              </p>

            </div>

          </div>

          {/* members */}

          <div className="bg-white border border-gray-200 rounded-2xl p-4">

            <h2 className="text-sm font-bold text-gray-900 mb-4">
              Members
            </h2>

            <div className="space-y-3">

              {community?.members?.map(
                (member, index) => (

                  <div
                    key={index}
                    className="flex items-center gap-3"
                  >

                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-bold">
                      {member?.name?.charAt(0)}
                    </div>

                    <div>

                      <p className="text-sm font-medium text-gray-800">
                        {member?.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        {member?.email}
                      </p>

                    </div>

                  </div>

                )
              )}

            </div>

          </div>

          {/* stats */}

          <div className="bg-white border border-gray-200 rounded-2xl p-4">

            <h2 className="text-sm font-bold text-gray-900 mb-4">
              Community Stats
            </h2>

            <div className="space-y-2 text-sm">

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Members
                </span>

                <span className="font-semibold">
                  {community?.members?.length || 0}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Posts
                </span>

                <span className="font-semibold">
                  {community?.posts?.length || 0}
                </span>
              </div>

            </div>

          </div>

        </aside>

      </div>

    </div>
  );
}