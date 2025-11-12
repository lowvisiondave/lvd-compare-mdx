import { codeToHtml } from "shiki";

/**
 * Pre-highlight code blocks with Shiki
 * This is shared by both apps to ensure identical highlighting
 */
async function highlightCodeBlocks(mdxSource: string): Promise<Map<number, { html: string; filename?: string }>> {
  const codeBlockRegex = /```(\w+)(?::([^\n]+))?\n([\s\S]*?)```/g;
  const highlightedBlocks = new Map<number, { html: string; filename?: string }>();
  const matches = [...mdxSource.matchAll(codeBlockRegex)];

  for (let i = 0; i < matches.length; i++) {
    const [, lang, filename, code] = matches[i];
    try {
      const html = await codeToHtml(code.trim(), {
        lang: lang || "typescript",
        theme: "dark-plus",
      });
      highlightedBlocks.set(i, { html, filename: filename || undefined });
    } catch (error) {
      console.error("Error highlighting code:", error);
      highlightedBlocks.set(
        i,
        { html: `<pre class="bg-gray-900 p-4 rounded"><code>${code.trim()}</code></pre>`, filename: filename || undefined }
      );
    }
  }

  return highlightedBlocks;
}

/**
 * Replace code blocks with placeholders that pass the HTML directly as props
 * The HTML is embedded in the MDX as a string prop
 */
function replaceCodeBlocks(mdxSource: string, highlightedBlocks: Map<number, { html: string; filename?: string }>): string {
  const codeBlockRegex = /```(\w+)(?::([^\n]+))?\n([\s\S]*?)```/g;
  let index = 0;

  return mdxSource.replace(codeBlockRegex, () => {
    const block = highlightedBlocks.get(index++);
    if (!block) return "";

    const { html, filename } = block;
    // Escape the HTML for safe embedding in JSX
    const escapedHtml = html.replace(/`/g, "\\`").replace(/\$/g, "\\$");
    const escapedFilename = filename ? filename.replace(/`/g, "\\`").replace(/\$/g, "\\$") : "";
    const filenameProp = escapedFilename ? ` filename={\`${escapedFilename}\`}` : "";
    return `<CodeBlock html={\`${escapedHtml}\`}${filenameProp} />`;
  });
}

export interface PreparedMdx {
  source: string; // MDX source with code blocks replaced
}

/**
 * Prepare MDX with server-side syntax highlighting
 * This function is shared by both apps to ensure identical highlighting
 */
export async function prepareMdx(source: string): Promise<PreparedMdx> {
  // Highlight all code blocks
  const highlightedBlocks = await highlightCodeBlocks(source);

  // Replace code blocks with custom component that receives HTML as prop
  const processedSource = replaceCodeBlocks(source, highlightedBlocks);

  return {
    source: processedSource,
  };
}
