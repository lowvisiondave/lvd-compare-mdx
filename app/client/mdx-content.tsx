"use client";

import * as MDXComponents from "@/components/mdx-components";
import { MDXClient, type SerializeResult } from "next-mdx-remote-client/csr";

interface MdxContentProps {
  source: SerializeResult;
}

/**
 * Client component wrapper for MDXClient
 * Required because components prop must be defined in client component scope
 */
export function MdxContent({ source }: MdxContentProps) {
  // This component handles MDX rendering

  if ("error" in source && source.error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h2 className="text-red-800 font-semibold text-lg mb-2">Error</h2>
        <p className="text-red-600">{source.error.message}</p>
      </div>
    );
  }

  if (!("compiledSource" in source)) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h2 className="text-red-800 font-semibold text-lg mb-2">Error</h2>
        <p className="text-red-600">Failed to compile MDX</p>
      </div>
    );
  }

  return (
    <MDXClient
      compiledSource={source.compiledSource}
      frontmatter={source.frontmatter}
      scope={source.scope}
      components={MDXComponents}
    />
  );
}
