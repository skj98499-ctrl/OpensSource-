"use client";

import { useEffect, useState } from "react";

import Button from "@/components/ui/Button";

type ShareButtonProps = {
  projectPath: string;
};

export default function ShareButton({ projectPath }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }

    const timer = setTimeout(() => {
      setCopied(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, [copied]);

  const handleCopy = async () => {
    const fullUrl = `${window.location.origin}${projectPath}`;

    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        onClick={handleCopy}
        aria-label="Copy project link to clipboard"
      >
        {copied ? "✓ Link Copied" : "Share Link"}
      </Button>

      {copied && (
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
          Link copied to clipboard
        </div>
      )}
    </div>
  );
}
