"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Users,
  Lock,
  Globe,
  Plus,
  Check,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";

import { getallcommunity } from "@/redux/features/community/communityAction";
import { useRouter } from "next/navigation";

const CATEGORIES = [
  "All",
  "Tech",
  "Gaming",
  "Music",
  "Art",
  "Sports",
  "Food",
  "Travel",
  "Books",
  "Movies",
  "Fashion",
];

function CommunityCard({ community }) {
  const [joined, setJoined] = useState(false);
  const router = useRouter()

  const initials = community.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

    
  return (
    <div onClick={()=>router.push(`/browse/browseOverview/${community.id}`)}   className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">

      {/* Banner */}
      <div className="h-10 bg-gradient-to-r from-blue-500 to-purple-500" />

      <div className="px-4 pb-4">

        {/* Avatar */}
        <div className="mb-3 flex items-end justify-between -mt-5">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 text-sm font-bold text-white shadow-sm border-2 border-white">
            {initials}
          </div>

          <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-500">
            {community.type}
          </span>

        </div>

        {/* Name */}
        <div className="mb-1 flex items-center gap-1.5">

          <h3 className="text-sm font-bold text-gray-900">
            {community.slug}
          </h3>

          <Globe size={11} className="text-gray-400" />

        </div>

        {/* Description */}
        <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-gray-500">
          {community.description}
        </p>

        {/* Stats */}
        <div className="mb-4 flex items-center gap-3">

          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Users size={11} />
            {community._count?.members || 0} members
          </span>

          <span className="text-xs text-gray-400">
            {community._count?.posts || 0} posts
          </span>

        </div>

        {/* Join Button */}
        <button
          onClick={() => setJoined(!joined)}
          className={[
            "flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-all",
            joined
              ? "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500"
              : "bg-blue-500 text-white hover:bg-blue-600",
          ].join(" ")}
        >
          {joined ? (
            <>
              <Check size={13} />
              Joined
            </>
          ) : (
            <>
              <Plus size={13} />
              Join
            </>
          )}
        </button>

      </div>
    </div>
  );
}

export default function BrowseCommunity() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const dispatch = useDispatch();

  const { communities = [] } = useSelector(
    (state) => state.community
  );

  useEffect(() => {
    dispatch(getallcommunity());
  }, [dispatch]);

  const filtered = communities.filter((community) => {
    const matchSearch =
      community.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      community.description
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchCategory =
      activeCategory === "All" ||
      community.type === activeCategory;

    return matchSearch && matchCategory;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">

      {/* Header */}
      <div className="mb-6">

        <h1 className="mb-1 text-2xl font-bold text-gray-900">
          Browse Communities
        </h1>

        <p className="text-sm text-gray-500">
          Find your people. Explore communities built around your interests.
        </p>

      </div>

      {/* Search */}
      <div className="mb-4 flex gap-3">

        <div className="relative flex-1">

          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search communities..."
            className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          />

        </div>

      </div>

      {/* Categories */}
      <div className="mb-6 flex flex-wrap gap-2">

        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={[
              "rounded-full px-3 py-1.5 text-xs font-medium transition-all",
              activeCategory === cat
                ? "bg-blue-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200",
            ].join(" ")}
          >
            {cat}
          </button>
        ))}

      </div>

      {/* Result count */}
      <p className="mb-4 text-xs text-gray-400">
        {filtered.length}{" "}
        {filtered.length === 1
          ? "community"
          : "communities"}{" "}
        found
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {filtered.map((community) => (
            <CommunityCard
              key={community.id}
              community={community}
            />
          ))}

        </div>
      ) : (
        <div className="py-16 text-center">

          <p className="mb-3 text-4xl">🔍</p>

          <p className="font-medium text-gray-600">
            No communities found
          </p>

          <p className="mt-1 text-sm text-gray-400">
            Try a different search or category
          </p>

        </div>
      )}

    </div>
  );
}