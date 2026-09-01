import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { RiArrowLeftLine } from "@remixicon/react"
import { Header } from "../../_components/header"
import { formatPostDate, getPost, publishedPosts } from "@/lib/posts"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return publishedPosts.map((post) => ({ slug: post.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)

  if (!post) return {}

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: `${post.title} — José Campillo`,
      description: post.description,
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} — José Campillo`,
      description: post.description,
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)

  if (!post) notFound()

  const { default: Content } = await import(`@/content/blog/${slug}.mdx`)

  return (
    <main className="flex min-h-screen flex-col items-center justify-start">
      <Header />
      <article className="flex w-full flex-col gap-y-4 px-3 py-10 md:px-5 lg:max-w-xl lg:px-0">
        <Link
          href="/blog"
          className="group flex items-center gap-x-1.5 text-xs text-muted-foreground duration-300 ease-in-out hover:text-foreground"
        >
          <RiArrowLeftLine className="size-3.5" />
          <span className="underline-offset-2 group-hover:underline">
            All posts
          </span>
        </Link>
        <header className="flex flex-col gap-y-1">
          <h1 className="text-base font-semibold lg:text-lg">{post.title}</h1>
          <time
            dateTime={post.date}
            className="text-xs text-muted-foreground"
          >
            {formatPostDate(post.date)}
          </time>
        </header>
        <div className="w-full">
          <Content />
        </div>
      </article>
    </main>
  )
}
