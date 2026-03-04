import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Toaster } from '@/components/ui/sonner'
import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { ExperienceSection } from '@/components/ExperienceSection'
import { BlogSection } from '@/components/BlogSection'
import { BlogReader } from '@/components/BlogReader'
import { ContactSection } from '@/components/ContactSection'
import type { BlogPost, Project, Experience, Skill } from '@/lib/types'

function App() {
  const [currentSection, setCurrentSection] = useState('home')
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
  const [projects] = useKV<Project[]>('projects', [])
  const [experiences] = useKV<Experience[]>('experiences', [])
  const [skills] = useKV<Skill[]>('skills', [])
  const [blogPosts] = useKV<BlogPost[]>('blog-posts', [])

  const handleNavigate = (section: string) => {
    setCurrentSection(section)
    const element = document.getElementById(section)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    } else if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePostClick = (post: BlogPost) => {
    setSelectedPost(post)
  }

  const handleCloseReader = () => {
    setSelectedPost(null)
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'projects', 'experience', 'blog', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element && element.offsetTop <= scrollPosition) {
          setCurrentSection(section)
          break
        } else if (scrollPosition < 100) {
          setCurrentSection('home')
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen">
      <Header onNavigate={handleNavigate} currentSection={currentSection} />
      
      <main>
        <div id="home">
          <HeroSection onNavigate={handleNavigate} />
        </div>
        
        <ProjectsSection projects={projects || []} />
        <ExperienceSection experiences={experiences || []} skills={skills || []} />
        <BlogSection posts={blogPosts || []} onPostClick={handlePostClick} />
        <ContactSection />
      </main>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto max-w-6xl px-6 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
        </div>
      </footer>

      <BlogReader post={selectedPost} onClose={handleCloseReader} />
      <Toaster />
    </div>
  )
}

export default App