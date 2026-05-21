"use client";
import { useState, useEffect } from "react";
import { X } from "lucide-react";

const COMMUNITY_TYPES = [
  "Music",
  "Art",
  "Tech",
  "Movies",
  "Gaming",
  "Sports",
  "Food",
  "Travel",
  "Books",
  "Fashion",
];

export function CommunityPop1({ isOpen, onClose, onNext }) {
  const [type, setType] = useState("");

  // Close on Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose(false);
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKey);
    }

    return () => {
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  // Lock background scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Select only one tag
  const toggleTag = (tag) => {
    setType(tag);
  };

  const handleCancel = () => {
    setType("");
    onClose();
  };

  const handleNext = () => {
    if (!type) {
      alert("Please select one community type");
      return;
    }

    onNext({ type });

    setType("");
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={handleCancel}
      />

      {/* Modal */}
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-xl">

        {/* Header */}
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            Select Community Type
          </h2>

          <button
            onClick={handleCancel}
            className="rounded-full p-1.5 transition-colors hover:bg-gray-100"
            aria-label="Close"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Subtitle */}
        <p className="mb-6 text-sm text-gray-500">
          Choose one community type.
        </p>

        {/* Tags */}
        <div className="mb-8 flex flex-wrap gap-2">
          {COMMUNITY_TYPES.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={[
                "rounded-full px-4 py-2 text-sm font-medium transition-all",
                type === tag
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200",
              ].join(" ")}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Selected tag */}
        {type && (
          <p className="mb-4 text-xs text-blue-500">
            Selected: {type}
          </p>
        )}

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={handleCancel}
            className="rounded-xl px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleNext}
            className="rounded-xl bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600"
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}