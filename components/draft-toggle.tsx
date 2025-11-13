"use client";

import { toggleDraftMode } from "@/lib/draft-mode";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

interface DraftToggleProps {
  initialValue: boolean;
}

export function DraftToggle({ initialValue }: DraftToggleProps) {
  const [isDraft, setIsDraft] = useState(initialValue);
  const router = useRouter();
  const pathname = usePathname();
  const isClientPage = pathname?.includes("/client");
  const color = isClientPage ? "purple" : "blue";

  const handleToggle = async () => {
    const newValue = !isDraft;
    setIsDraft(newValue);

    // Call the server action to toggle draft mode
    await toggleDraftMode(newValue);

    // Refresh the page to apply the new rendering mode
    router.refresh();
  };

  const activeColor = color === "purple" ? "bg-purple-500" : "bg-blue-500";

  return (
    <button
      onClick={handleToggle}
      className="flex items-center gap-1.5 px-1 py-0.5 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors cursor-pointer"
      type="button"
      title={`Click to toggle ${isDraft ? "static" : "dynamic"} rendering`}
    >
      <span
        className={`text-xs px-2 py-0.5 rounded-full transition-colors ${
          !isDraft ? "text-gray-700 font-medium" : "text-gray-500"
        }`}
      >
        Static
      </span>
      <span
        className={`text-xs px-2 py-0.5 rounded-full transition-colors ${
          isDraft ? "text-white font-medium" : "text-gray-500"
        } ${isDraft ? activeColor : ""}`}
      >
        Dynamic
      </span>
    </button>
  );
}
