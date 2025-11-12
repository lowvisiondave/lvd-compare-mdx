import * as MDXComponents from "@/components/mdx-components";
import { ErrorBoundary } from "@/components/error-boundary";
import { PerformanceMonitor } from "@/components/performance-monitor";
import { demoMDXString } from "@/lib/demo-mdx";
import { prepareMdx } from "@/lib/prepare-mdx";
import { MDXRemote } from "next-mdx-remote-client/rsc";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Server-Side Rendering (MDXRemote) | MDX Comparison",
  description: "Server-side MDX rendering using MDXRemote with React Server Components and minimal client JavaScript",
};

export default async function ServerPage() {
  // In production, you would fetch MDX content from a CMS, API, or file system
  // For this demo, we use a local MDX string
  const mdxSource = demoMDXString;

  // Prepare MDX with syntax highlighting (shared with client route)
  const { source } = await prepareMdx(mdxSource);

  return (
    <main className="min-h-screen">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Server-Side Rendering (MDXRemote)</h1>
          <p className="text-xl text-blue-100">
            This page demonstrates 100% server-side MDX rendering using{" "}
            <code className="bg-blue-700 px-2 py-1 rounded">MDXRemote</code>. Raw MDX content
            is pre-processed with server-side syntax highlighting, then rendered
            entirely on the server with async server components.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm">
            <span className="bg-green-500 rounded-full w-3 h-3" />
            <span>MDXRemote (RSC) • Server Highlighting • Minimal Client JS</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8 prose prose-lg max-w-none">
          <ErrorBoundary>
            <PerformanceMonitor route="server">
              <MDXRemote
                source={source}
                components={MDXComponents}
              />
            </PerformanceMonitor>
          </ErrorBoundary>
        </div>
      </div>

      <footer className="bg-gray-800 text-white py-6 px-4 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400 text-sm">Server-side rendering with minimal client JavaScript</p>
        </div>
      </footer>
    </main>
  );
}
