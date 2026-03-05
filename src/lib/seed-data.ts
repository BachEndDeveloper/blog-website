import type { Project, Experience, Skill, BlogPost } from './types'

export const defaultProjects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
  {
    id: '2',
    title: 'Real-Time Chat Application',
    description: 'WebSocket-based chat app with rooms, direct messaging, and file sharing capabilities.',
    tags: ['TypeScript', 'Socket.io', 'Redis', 'Express'],
    githubUrl: 'https://github.com',
  },
  {
    id: '3',
    title: 'Task Management Tool',
    description: 'Collaborative project management tool with kanban boards, time tracking, and team analytics.',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    githubUrl: 'https://github.com',
    demoUrl: 'https://example.com',
  },
]

export const defaultExperiences: Experience[] = [
  {
    id: '1',
    title: 'Senior Full-Stack Developer',
    company: 'Tech Innovations Inc.',
    period: '2021 - Present',
    description: 'Leading development of cloud-based SaaS products, managing a team of 5 developers, and architecting scalable solutions.',
    achievements: [
      'Reduced application load time by 60% through performance optimization',
      'Implemented CI/CD pipeline reducing deployment time from hours to minutes',
      'Mentored junior developers and established coding standards',
    ],
  },
  {
    id: '2',
    title: 'Full-Stack Developer',
    company: 'Digital Solutions Co.',
    period: '2018 - 2021',
    description: 'Developed and maintained multiple client projects using modern web technologies and best practices.',
    achievements: [
      'Built 10+ production applications serving over 50k users',
      'Introduced React and TypeScript to the tech stack',
      'Collaborated with design team to improve UX across all products',
    ],
  },
  {
    id: '3',
    title: 'Junior Developer',
    company: 'StartUp Labs',
    period: '2016 - 2018',
    description: 'Started career building responsive websites and learning full-stack development fundamentals.',
    achievements: [
      'Contributed to 5+ successful product launches',
      'Implemented responsive designs for mobile-first approach',
    ],
  },
]

export const defaultSkills: Skill[] = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vue.js'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    category: 'DevOps',
    items: ['Docker', 'AWS', 'CI/CD', 'Git', 'Linux'],
  },
  {
    category: 'Tools',
    items: ['VS Code', 'Figma', 'Postman', 'Jest', 'Webpack'],
  },
]

export const defaultBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Getting Started with React Server Components',
    excerpt: 'An in-depth look at React Server Components and how they can improve your application performance.',
    content: `# Getting Started with React Server Components

React Server Components represent a paradigm shift in how we build React applications. This new feature allows components to render on the server, reducing the amount of JavaScript sent to the client.

## What are Server Components?

Server Components are React components that run exclusively on the server. Unlike traditional server-side rendering (SSR), these components never hydrate on the client, which means:

- Zero JavaScript bundle size for these components
- Direct access to backend resources
- Improved performance for data-heavy components

## Key Benefits

1. **Reduced Bundle Size**: Components don't ship to the client
2. **Better Performance**: Less JavaScript to parse and execute
3. **Simplified Data Fetching**: Access databases directly in your components

## Example

\`\`\`tsx
// ServerComponent.tsx
async function ServerComponent() {
  const data = await db.query('SELECT * FROM users');
  
  return (
    <div>
      {data.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
\`\`\`

Server Components are the future of React development, offering significant performance improvements while maintaining the component-based architecture we love.`,
    publishDate: '2024-01-15',
    tags: ['React', 'Performance', 'Server Components'],
    slug: 'react-server-components',
  },
  {
    id: '2',
    title: 'Building Scalable APIs with Node.js',
    excerpt: 'Best practices for designing and implementing scalable REST APIs using Node.js and Express.',
    content: `# Building Scalable APIs with Node.js

Creating a scalable API requires careful planning and adherence to best practices. Let's explore how to build APIs that can grow with your application.

## Architecture Principles

A well-designed API should be:
- **Stateless**: Each request contains all necessary information
- **Cacheable**: Responses should indicate if they can be cached
- **Layered**: Architecture should support intermediary layers

## Implementation Tips

### 1. Use Proper HTTP Methods

\`\`\`javascript
// GET - Retrieve resources
app.get('/api/users', async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});

// POST - Create resources
app.post('/api/users', async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});
\`\`\`

### 2. Implement Rate Limiting

Rate limiting protects your API from abuse and ensures fair usage.

### 3. Version Your API

Always version your API to maintain backward compatibility as you evolve your endpoints.

With these practices, you'll build APIs that can handle growth gracefully.`,
    publishDate: '2024-01-08',
    tags: ['Node.js', 'API', 'Backend'],
    slug: 'scalable-apis-nodejs',
  },
]
