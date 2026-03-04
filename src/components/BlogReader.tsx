import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { type BlogPost } from '@/lib/types'
import { parseMarkdown, formatDate } from '@/lib/markdown'
import { X, Calendar } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'

interface BlogReaderProps {
  post: BlogPost | null
  onClose: () => void
}

export function BlogReader({ post, onClose }: BlogReaderProps) {
  if (!post) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm"
        onClick={onClose}
      >
        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="pointer-events-auto w-screen max-w-4xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex h-full flex-col bg-background shadow-2xl">
                  <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background px-6 py-4">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Calendar weight="bold" />
                      <span>{formatDate(post.publishDate)}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={onClose}
                      aria-label="Close"
                    >
                      <X className="text-foreground" />
                    </Button>
                  </div>

                  <ScrollArea className="flex-1">
                    <article className="mx-auto max-w-3xl px-6 py-12">
                      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-tight">
                        {post.title}
                      </h1>
                      
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-8">
                          {post.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div
                        className="prose prose-lg dark:prose-invert max-w-none
                          prose-headings:font-bold prose-headings:tracking-tight
                          prose-h1:text-3xl prose-h1:mb-4 prose-h1:mt-8
                          prose-h2:text-2xl prose-h2:mb-3 prose-h2:mt-6
                          prose-h3:text-xl prose-h3:mb-2 prose-h3:mt-4
                          prose-p:text-lg prose-p:leading-relaxed prose-p:mb-4
                          prose-a:text-accent prose-a:no-underline hover:prose-a:underline
                          prose-strong:font-semibold prose-strong:text-foreground
                          prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
                          prose-pre:bg-muted prose-pre:border prose-pre:border-border
                          prose-blockquote:border-l-accent prose-blockquote:border-l-4 prose-blockquote:pl-4 prose-blockquote:italic
                          prose-ul:my-4 prose-ol:my-4
                          prose-li:my-1"
                        dangerouslySetInnerHTML={{ __html: parseMarkdown(post.content) }}
                      />
                    </article>
                  </ScrollArea>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
