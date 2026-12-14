import type { CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";
const images = import.meta.glob<{ default: ImageMetadata }>(
  "/src/content/blog/images/*",
  { eager: true },
);
export function postImage(
  post: CollectionEntry<"blog">,
): ImageMetadata | string | undefined {
  const path =
    post.data.image || post.body.match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1];
  if (!path) return undefined;
  return (
    images[`/src/content/blog/${path.replace(/^\.\//, "")}`]?.default ||
    (post.data.image ? path : undefined)
  );
}
export function readingMinutes(post: CollectionEntry<"blog">): number {
  return Math.max(1, Math.ceil(post.body.trim().split(/\s+/).length / 200));
}
export function postCategory(post: CollectionEntry<"blog">): string {
  if (post.data.tags?.includes("cybersecurity")) return "Cybersecurity";
  if (
    post.data.tags?.some((tag) =>
      ["infra", "terraform", "ansible"].includes(tag),
    )
  )
    return "Infrastructure";
  return post.data.tags?.[0] || "Field notes";
}
