import { marked } from 'marked'

marked.setOptions({
  gfm: true,
  breaks: true,
})

export function parseMarkdown(markdown: string): string {
  return marked.parse(markdown) as string
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
