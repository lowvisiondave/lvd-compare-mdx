import { cn } from "@/lib/utils";

interface CodeBlockProps {
  html: string;
  filename?: string;
  className?: string;
}

/**
 * Simple CodeBlock component styled like VS Code
 * Clean, minimal design with dark background
 */
export function CodeBlock({ html, filename, className }: CodeBlockProps) {
  if (!html) {
    return (
      <pre
        className={cn(
          "bg-[#252526] text-[#d4d4d4] p-4 my-4 rounded-md text-sm font-mono overflow-x-auto",
          className
        )}
      >
        <code>Code block not found</code>
      </pre>
    );
  }

  return (
    <div className={cn("my-4 rounded-md overflow-hidden", className)}>
      {filename && (
        <div className="bg-[#1e1e1e] px-4 py-2 border-b border-[#3e3e42]">
          <span className="text-[#858585] text-xs font-mono">{filename}</span>
        </div>
      )}
      <div
        className={cn(
          "bg-[#252526] overflow-x-auto",
          "[&_pre]:bg-transparent [&_pre]:p-4 [&_pre]:m-0",
          "[&_code]:text-sm [&_code]:font-mono",
          "[&_.shiki]:bg-transparent"
        )}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki generated HTML is safe
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
