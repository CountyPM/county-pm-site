// lib/mdx-render.tsx
//
// Shared MDXRemote settings for blog posts and FAQ answers.
//
// remark-gfm turns on GitHub-flavored Markdown: pipe tables, strikethrough,
// autolinked URLs, footnotes and task lists. Without it, a Markdown table in a
// post renders as one run-on paragraph of pipes (seen on the Appreciation Bet
// post, Dec 2026). Every table in content/blog depends on this.
//
// Tables are wrapped in a horizontally scrollable container so wide tables
// stay readable on phones without forcing the whole page to scroll sideways.
import type { ComponentPropsWithoutRef } from 'react'
import remarkGfm from 'remark-gfm'

export const mdxOptions = {
  mdxOptions: {
    remarkPlugins: [remarkGfm],
  },
}

export const mdxComponents = {
  table: (props: ComponentPropsWithoutRef<'table'>) => (
    <div className="table-scroll">
      <table {...props} />
    </div>
  ),
}
