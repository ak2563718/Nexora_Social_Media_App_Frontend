"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

import {
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getallPosts } from "@/redux/features/post/postAction";
import { useRouter } from "next/navigation";



function ImageWithFallback({ src, alt, className }) {
  const fallbackImage =
    "https://via.placeholder.com/500x500?text=Image+Not+Found";

  return (
    <Image
      src={src || fallbackImage}
      alt={alt}
      width={800}
      height={600}
      className={className}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallbackImage;
      }}
    />
  );
}

function PostCard({
  id,
  title,
  content,
  imageUrl,
  createdAt,
  author,
  _count,
}) {

  const router = useRouter()
  // Convert date into readable format
  const timeAgo = new Date(createdAt).toLocaleDateString();

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:border-gray-300">

      {/* HEADER */}
      <div className="flex items-start justify-between p-4 sm:p-5">

        <div className="flex min-w-0 items-start gap-3">

          {/* AVATAR */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-purple-400 font-semibold text-white">
            {author?.name
              ?.split(" ")
              ?.map((n) => n[0])
              ?.join("")}
          </div>

          {/* USER INFO */}
          <div className="min-w-0">

            <div className="flex flex-wrap items-center gap-2">

              <h3 className="truncate text-sm font-semibold text-gray-900">
                {author?.name}
              </h3>

            </div>

            <p className="mt-1 text-xs text-gray-500">
              {timeAgo}
            </p>

          </div>
        </div>

        {/* MORE BUTTON */}
        <button className="shrink-0 text-gray-400 transition-colors hover:text-gray-600">
          <MoreHorizontal className="h-5 w-5" />
        </button>

      </div>

      {/* TITLE */}
      <div className="px-4 sm:px-5">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">
          {title}
        </h2>
      </div>

      {/* CONTENT */}
      <div className="px-4 pb-4 sm:px-5">

        <p className="break-words text-sm leading-6 text-gray-800">
          {content}
        </p>

      </div>

      {/* IMAGE */}
      {imageUrl && (
        <div  className="aspect-[4/3] w-full overflow-hidden bg-gray-100">

          <ImageWithFallback
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />

        </div>
      )}

      {/* ACTIONS */}
      <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3 sm:px-5">

        {/* LEFT ACTIONS */}
        <div className="flex items-center gap-3 overflow-x-auto sm:gap-5">

          {/* UPVOTES */}
          <button className="flex shrink-0 items-center gap-1 text-gray-600 transition-colors hover:text-blue-600">
            <ThumbsUp className="h-5 w-5" />

            <span  className="text-sm font-medium">
              {_count?.votes || 0}
            </span>
          </button>

          {/* DOWNVOTE */}
          <button className="flex shrink-0 items-center gap-1 text-gray-600 transition-colors hover:text-red-600">
            <ThumbsDown className="h-5 w-5" />
          </button>

          {/* COMMENTS */}
          <button onClick={()=>router.push(`/postOverview/${id}`)} className="flex shrink-0 items-center gap-1 text-gray-600 transition-colors hover:text-blue-600">
            <MessageCircle className="h-5 w-5" />

            <span className="text-sm font-medium">
              {_count?.comments || 0}
            </span>
          </button>

          {/* SHARE */}
          <button className="flex shrink-0 items-center gap-1 text-gray-600 transition-colors hover:text-blue-600">
            <Share2 className="h-5 w-5" />

            <span className="hidden text-sm font-medium sm:inline">
              Share
            </span>
          </button>

        </div>

        {/* BOOKMARK */}
        <button className="shrink-0 text-gray-600 transition-colors hover:text-blue-600">
          <Bookmark className="h-5 w-5" />
        </button>

      </div>
    </article>
  );
}

export default function Feed() {
  const { posts, hasMore, postLoading} = useSelector((state)=>state.post);
  const dispatch = useDispatch();
  const [ page, setPage ] = useState(1);
  
  useEffect(()=>{
    setPage(1)
  },[])

  useEffect(()=>{
    dispatch(getallPosts(page))
  },[page])


  useEffect(() => {
  const handleScroll = () => {
    if (
      window.innerHeight +
        document.documentElement.scrollTop +
        100 >=
        document.documentElement.scrollHeight * 0.66 &&
      !postLoading &&
      hasMore
    ) {
      setPage((prev) => prev + 1);
    }
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, [hasMore, postLoading]);

  

  return (
    <section className="w-full">

      <div className="w-full max-w-2xl mx-auto py-4 sm:py-6 space-y-5">

        {posts.map((post, index) => (
          <PostCard key={index} {...post} />
        ))}

      </div>

    </section>
  );
}