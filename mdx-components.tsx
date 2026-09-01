import type { MDXComponents } from "mdx/types"
import Link from "next/link"

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="mt-10 text-base font-semibold first:mt-0 lg:text-lg">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mt-10 text-base font-semibold first:mt-0">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 text-sm font-semibold first:mt-0">{children}</h3>
    ),
    p: ({ children }) => (
      <p className="mt-4 text-sm tracking-normal text-muted-foreground first:mt-0">
        {children}
      </p>
    ),
    a: ({ href, children }) => {
      const isExternal = href?.startsWith("http")
      return (
        <Link
          href={href ?? "#"}
          {...(isExternal
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="font-light text-foreground underline underline-offset-2"
        >
          {children}
        </Link>
      )
    },
    ul: ({ children }) => (
      <ul className="mt-4 list-disc space-y-1 pl-5 text-sm tracking-normal text-muted-foreground">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm tracking-normal text-muted-foreground">
        {children}
      </ol>
    ),
    li: ({ children }) => <li className="pl-1">{children}</li>,
    blockquote: ({ children }) => (
      <blockquote className="mt-4 border-l-2 pl-4 text-sm text-muted-foreground italic">
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-10" />,
    code: ({ children }) => (
      <code className="rounded-sm bg-muted px-1 py-0.5 text-xs">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="mt-4 w-full overflow-x-auto rounded-md border bg-muted p-3 text-xs [&_code]:bg-transparent [&_code]:p-0">
        {children}
      </pre>
    ),
    img: (props) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img {...props} alt={props.alt ?? ""} className="mt-4 w-full rounded-md border" />
    ),
    ...components,
  }
}
