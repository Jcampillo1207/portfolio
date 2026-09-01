export type Post = {
  slug: string
  title: string
  description: string
  /** ISO date, e.g. "2026-08-25" */
  date: string
  draft?: boolean
}

export const posts: Post[] = [
  {
    slug: "hello-world",
    title: "Hello world",
    description:
      "Why I finally added a blog to this site, and what I plan to write here.",
    date: "2026-08-25",
  },
]

export const publishedPosts = posts
  .filter((post) => !post.draft)
  .sort((a, b) => b.date.localeCompare(a.date))

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug && !post.draft)
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}
