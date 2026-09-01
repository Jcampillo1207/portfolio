import type { Metadata } from "next"
import Link from "next/link"
import { RiArrowRightUpLine } from "@remixicon/react"
import { Header } from "../_components/header"
import { formatPostDate, publishedPosts } from "@/lib/posts"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on building products, frontend engineering and the occasional beer review.",
  openGraph: {
    type: "website",
    url: "/blog",
    title: "Blog — José Campillo",
    description:
      "Notes on building products, frontend engineering and the occasional beer review.",
  },
}

export default function BlogPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start">
      <Header />
      <section className="flex w-full flex-col gap-y-4 px-3 py-10 md:px-5 lg:max-w-xl lg:px-0">
        <h1 className="text-base font-semibold lg:text-lg">Blog</h1>
        <p className="text-sm tracking-normal text-muted-foreground">
          Notes on building products, frontend engineering and the occasional
          beer review <span className="self-baseline text-base">🍺</span>.
        </p>
        <div className="flex w-full flex-col items-start justify-start">
          {publishedPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex w-full flex-col gap-y-1 border-b py-3 first:pt-0 last:border-b-0 last:pb-0"
            >
              <span className="flex items-center justify-between gap-x-3">
                <h2 className="text-sm font-medium underline-offset-2 duration-300 ease-in-out group-hover:underline">
                  {post.title}
                </h2>
                <span className="flex shrink-0 items-center gap-x-2 text-xs text-muted-foreground">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <RiArrowRightUpLine className="size-4 duration-300 ease-in-out group-hover:text-foreground" />
                </span>
              </span>
              <p className="text-sm text-muted-foreground">
                {post.description}
              </p>
            </Link>
          ))}
          {publishedPosts.length === 0 && (
            <p className="text-sm text-muted-foreground">
              Nothing published yet. Check back soon.
            </p>
          )}
        </div>
      </section>
    </main>
  )
}
