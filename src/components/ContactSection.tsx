import { Button } from '@/components/ui/button'
import { GithubLogo, LinkedinLogo, EnvelopeSimple, TwitterLogo } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Let's Connect</h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out!
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button
              size="lg"
              onClick={() => window.location.href = 'mailto:your.email@example.com'}
            >
              <EnvelopeSimple className="mr-2" weight="fill" />
              Send Email
            </Button>
          </div>

          <div className="flex justify-center gap-4">
            <Button
              variant="outline"
              size="icon"
              className="hover:text-accent hover:border-accent"
              onClick={() => window.open('https://github.com/yourusername', '_blank')}
              aria-label="GitHub"
            >
              <GithubLogo weight="fill" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="hover:text-accent hover:border-accent"
              onClick={() => window.open('https://linkedin.com/in/yourusername', '_blank')}
              aria-label="LinkedIn"
            >
              <LinkedinLogo weight="fill" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="hover:text-accent hover:border-accent"
              onClick={() => window.open('https://twitter.com/yourusername', '_blank')}
              aria-label="Twitter"
            >
              <TwitterLogo weight="fill" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
