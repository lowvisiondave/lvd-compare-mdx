import { join } from "path";
import { readFile } from "fs/promises";

/**
 * Fetch MDX content from CMS, file system, or API
 * For this demo, we read from a local MDX file
 */
export async function getMdxContent(): Promise<string> {
  // In production, you would fetch MDX from CMS, API, or file system
  // const response = await fetch("https://api.example.com/content");
  // return response.text();

  // Read MDX file from content directory
  const filePath = join(process.cwd(), "content", "demo.mdx");
  const content = await readFile(filePath, "utf-8");
  return content;
}
