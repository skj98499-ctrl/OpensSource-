"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import Button from "@/components/ui/Button";
import {
  addBookmark,
  getBookmarkSnapshot,
  isBookmarked,
  removeBookmark,
  subscribeToBookmarks,
} from "@/lib/bookmarks";

type BookmarkButtonProps = {
  projectId: number;
};

const BookmarkButton = ({ projectId }: BookmarkButtonProps) => {
  const bookmarkSnapshot = useSyncExternalStore(
    subscribeToBookmarks,
    getBookmarkSnapshot,
    () => ""
  );

  const [feedback, setFeedback] = useState<"saved" | "removed" | null>(null);

  const bookmarked =
    bookmarkSnapshot !== "" && isBookmarked(projectId);

  useEffect(() => {
    if (!feedback) {
      return;
    }

    const timer = setTimeout(() => {
      setFeedback(null);
    }, 1800);

    return () => {
      clearTimeout(timer);
    };
  }, [feedback]);

  const handleBookmark = () => {
    if (bookmarked) {
      removeBookmark(projectId);
      setFeedback("removed");
    } else {
      addBookmark(projectId);
      setFeedback("saved");
    }
  };

  return (
    <div className="relative">
      <Button
        variant={bookmarked ? "primary" : "secondary"}
        onClick={handleBookmark}
        aria-pressed={bookmarked}
        aria-label={
          bookmarked
            ? "Remove project from saved projects"
            : "Save project"
        }
        fullWidth
        className="sm:w-auto"
      >
        {bookmarked ? "★ Saved" : "☆ Save"}
      </Button>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="
            absolute bottom-full right-0 z-20 mb-2
            whitespace-nowrap rounded-lg border border-gray-200
            bg-white px-3 py-2 text-xs font-medium text-gray-700 shadow-lg
            dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200
          "
        >
          {feedback === "saved"
            ? "✓ Project saved"
            : "Project removed"}
        </div>
      )}
    </div>
  );
};

export default BookmarkButton;
