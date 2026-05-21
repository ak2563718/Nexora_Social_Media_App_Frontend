"use client";

import { useState } from "react";

import {
  Heart,
  MessageCircle,
  Share2,
  Send,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";



export function PostOverview({post}) {

  const [comments, setComments] = useState(
    post.comments
  );

  const [newComment, setNewComment] =
    useState("");

  const [likes, setLikes] = useState(
    post.likes
  );

  const [isLiked, setIsLiked] =
    useState(false);


  // add comment

  const handleAddComment = () => {

    if (newComment.trim()) {

      const comment = {
        id: Date.now(),

        author: "You",

        avatar:
          "https://images.unsplash.com/photo-1672229092597-634c07cdc1d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",

        text: newComment,

        timestamp: "Just now",
      };

      setComments([...comments, comment]);

      setNewComment("");
    }
  };

  // enter key

  const handleKeyPress = (e) => {

    if (
      e.key === "Enter" &&
      !e.shiftKey
    ) {

      e.preventDefault();

      handleAddComment();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">

      <div className="max-w-2xl mx-auto px-4">

        <div className="bg-white rounded-lg shadow-md">

          {/* Header */}

          <div className="flex items-center gap-3 p-4">

            <img
              src={post?.avatar}
              alt={post?.author}
              className="w-12 h-12 rounded-full object-cover"
            />

            <div className="flex-1">

              <h3 className="font-semibold text-gray-700">
                {post.author}
              </h3>

              <p className="text-sm text-gray-500">
                {post?.timestamp}
              </p>

            </div>

          </div>

          {/* Content */}

          <div className="px-4 pb-3">

            <p className="text-gray-800">
              {post.content}
            </p>

          </div>

          {/* Image */}

          {post?.image && (
            <img
              src={post?.image}
              alt="Post image"
              className="w-full h-96 object-cover"
            />
          )}

          {/* Stats */}

          <div className="px-4 py-3 flex items-center justify-between text-sm text-gray-500">

            <span>
              {post?.likes} likes
            </span>

            <span>
              {post?.comments.length} comments ·{" "}
            </span>

          </div>

          {/* Divider */}

          <div className="border-t border-gray-200"></div>

          {/* Comments */}

         

          {/* Divider */}

          <div className="border-t border-gray-200"></div>

          {/* Actions */}

          <div className="px-4 py-3">

            {/* Buttons */}

            <div className="flex items-center justify-around mb-4">

              {/* Like */}

              <button
                onClick={()=>console.log('clicked')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors`}
              >
              
              <ThumbsUp className=" text-gray-600"/>

                <span className="text-gray-600">Like {post?.likes}</span>

              </button>
              <button
                onClick={()=>console.log('clicked')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors`}
              >
              
              <ThumbsDown className=" text-gray-600"/>

                <span className="text-gray-600"> UnLike {post?.dislikes}</span>

              </button>

              {/* Comment */}

              <button className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-600">

                <MessageCircle className="w-5 h-5" />

                <span>Comment</span>

              </button>

              {/* Share */}

            </div>

            {/* Add Comment */}

            <div className="flex gap-3 items-start">

              <img
                src="https://images.unsplash.com/photo-1672229092597-634c07cdc1d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100"
                alt="Your avatar"
                className="w-8 h-8 rounded-full object-cover flex-shrink-0"
              />

              <div className="flex-1 flex gap-2">

                <input
                  type="text"
                  value={newComment}
                  onChange={(e) =>
                    setNewComment(
                      e.target.value
                    )
                  }
                  onKeyDown={handleKeyPress}
                  placeholder="Write a comment..."
                  className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >

                  <Send className="w-4 h-4" />

                </button>

              </div>

            </div>
             <div className="px-4 py-4">

            {comments.length > 0 ? (

              <div className="space-y-4 mb-4">

                {comments?.map((comment) => (

                  <div
                    key={comment.id}
                    className="flex gap-3"
                  >

                    <img
                      src={comment.avatar}
                      alt={comment.author}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />

                    <div className="flex-1">

                      <div className="bg-gray-100 rounded-lg px-3 py-2">

                        <p className="font-semibold text-sm">
                          {comment.author}
                        </p>

                        <p className="text-sm text-gray-800">
                          {comment.text}
                        </p>

                      </div>

                      <p className="text-xs text-gray-500 mt-1 ml-3">
                        {comment.timestamp}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

            ) : (

              <p className="text-center text-gray-500 text-sm mb-4">
                No comments yet. Be the first
                to comment!
              </p>

            )}

          </div>

          </div>

        </div>

      </div>

    </div>
  );
}