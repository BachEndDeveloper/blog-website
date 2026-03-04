export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  publishDate: string
  tags?: string[]
  slug: string
}

export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  githubUrl: string
  demoUrl?: string
  imageUrl?: string
}

export interface Experience {
  id: string
  title: string
  company: string
  period: string
  description: string
  achievements?: string[]
}

export interface Skill {
  category: string
  items: string[]
}
