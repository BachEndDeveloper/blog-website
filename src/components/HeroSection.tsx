import { Button } from '@/components/ui/button'
import { ArrowRight, GithubLogo, LinkedinLogo, EnvelopeSimple } from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface HeroSectionProps {
  onNavigate: (section: string) => void
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center py-16 md:py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_50%,oklch(0.70_0.18_195/0.12),transparent_50%),radial-gradient(circle_at_70%_60%,oklch(0.35_0.15_260/0.08),transparent_50%)]" />
      
      <div className="container mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Full-Stack Developer & Creative Problem Solver
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
            Crafting elegant solutions to complex problems. I build performant web applications
            with modern technologies and a focus on exceptional user experiences.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <Button
              size="lg"
              onClick={() => onNavigate('projects')}
              className="group"
            >
              View Projects
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate('contact')}
            >
              Get in Touch
            </Button>
          </div>

          <div className="flex gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="hover:text-accent"
              aria-label="GitHub"
            >
              <GithubLogo weight="fill" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:text-accent"
              aria-label="LinkedIn"
            >
              <LinkedinLogo weight="fill" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hover:text-accent"
              aria-label="Email"
            >
              <EnvelopeSimple weight="fill" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
