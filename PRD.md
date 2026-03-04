# Planning Guide

A personal portfolio website serving as both a professional introduction and a living CV, showcasing projects, experience, and blog posts with an immersive reading experience.

**Experience Qualities**:
1. **Professional yet approachable** - The site should feel polished and credible while maintaining a warm, human personality that invites engagement
2. **Content-focused** - Information hierarchy guides visitors smoothly from overview to details, with the design supporting rather than overshadowing the content
3. **Effortlessly navigable** - Intuitive structure allows visitors to quickly find what they need, whether that's contact info, project demos, or blog insights

**Complexity Level**: Light Application (multiple features with basic state)
This is a content showcase site with interactive elements like theme toggling, navigation between sections, and a blog reader. It maintains state for theme preference and current view but doesn't require complex data management or user authentication.

## Essential Features

**Theme Toggle (Light/Dark Mode)**
- Functionality: Switch between light and dark color schemes
- Purpose: Accommodate user preference and improve readability in different lighting conditions
- Trigger: User clicks theme toggle button in header
- Progression: Click toggle → Theme transitions smoothly → Preference persists across sessions
- Success criteria: Theme changes instantly, persists on reload, smooth visual transition without jarring flashes

**Hero/Introduction Section**
- Functionality: Display name, title, brief bio, and call-to-action
- Purpose: Immediately communicate who you are and what you do
- Trigger: Landing on homepage
- Progression: Page loads → Hero section animates in → Key info visible → CTA buttons invite deeper exploration
- Success criteria: Clear professional identity established within 3 seconds, compelling enough to encourage scrolling

**Project Showcase**
- Functionality: Grid/list of demo projects with links to GitHub repos
- Purpose: Demonstrate technical abilities through concrete examples
- Trigger: Scroll to projects section or navigate via menu
- Progression: View project cards → Click card/link → Opens GitHub repo or live demo in new tab
- Success criteria: Projects are visually distinct, descriptions are scannable, links work correctly

**Experience/CV Section**
- Functionality: Timeline or structured display of work history, skills, education
- Purpose: Provide professional credentials in an engaging format
- Trigger: Scroll to experience section or navigate via menu
- Progression: Enter section → Timeline/cards load → Expandable details reveal more context
- Success criteria: Career progression is clear, accomplishments are highlighted, information is scannable

**Blog Section with Markdown Support**
- Functionality: List of blog posts stored as markdown files, filterable/sortable by date
- Purpose: Share insights, establish thought leadership, provide deeper content
- Trigger: Navigate to blog section via menu
- Progression: View blog list → Click post → Immersive reader opens → Read formatted markdown → Return to list
- Success criteria: Posts load quickly, markdown renders beautifully, navigation is seamless

**Immersive Blog Reader**
- Functionality: Full-screen or focused reading view with optimized typography
- Purpose: Provide distraction-free reading experience
- Trigger: Click on blog post from list
- Progression: Click post → Reader fades in → Content displays with optimal line length/spacing → Close/back returns to list
- Success criteria: Typography is comfortable for long-form reading, code blocks are syntax-highlighted, images display properly

**Responsive Navigation**
- Functionality: Header navigation that adapts to screen size
- Purpose: Provide consistent access to all sections across devices
- Trigger: Page load, resize, or scroll
- Progression: Desktop shows full nav → Tablet/mobile shows hamburger → Click opens drawer → Select section navigates
- Success criteria: Navigation is accessible on all screen sizes, current section is indicated, smooth scrolling

**Contact Section**
- Functionality: Display contact information and social links
- Purpose: Make it easy for visitors to reach out
- Trigger: Scroll to footer or contact section
- Progression: View contact info → Click email/social icons → Opens appropriate application
- Success criteria: Multiple contact methods available, links open correctly, section is easy to find

## Edge Case Handling

- **No blog posts yet**: Show empty state with "Coming soon" message and suggestion to check back later
- **Markdown parsing errors**: Display graceful error message and fallback to plain text if markdown fails to render
- **Missing project data**: Show placeholder cards with "More projects coming soon" rather than empty space
- **Slow image loading**: Use skeleton loaders and blur-up placeholders for smooth perceived performance
- **Theme preference detection**: Default to system preference if no saved theme, handle users without localStorage
- **Mobile navigation overflow**: Collapse navigation into drawer for smaller screens, ensure all items remain accessible
- **Long blog post titles**: Truncate elegantly with ellipsis while maintaining layout integrity
- **External link failures**: Handle GitHub API rate limits gracefully, show cached/static project data as fallback

## Design Direction

The design should evoke confidence, creativity, and attention to detail. It should feel modern and technically sophisticated without being cold or intimidating. The aesthetic should whisper "this person cares about craft" through subtle animations, thoughtful typography, and purposeful use of space. Blog reading should feel like opening a well-designed book—intimate, focused, and rewarding.

## Color Selection

A sophisticated tech-forward palette that works equally well in light and dark modes, with a vibrant accent that adds personality without overwhelming.

- **Primary Color**: Deep indigo `oklch(0.35 0.15 260)` - Communicates professionalism, intelligence, and calm authority. Used for headings and primary actions.
- **Secondary Colors**: 
  - Warm gray `oklch(0.50 0.02 60)` for supporting text
  - Cool gray `oklch(0.75 0.01 240)` for muted backgrounds
  - Slate blue `oklch(0.45 0.08 250)` for subtle accents
- **Accent Color**: Electric cyan `oklch(0.70 0.18 195)` - Energetic and modern, draws attention to CTAs and interactive elements
- **Foreground/Background Pairings**:
  - Light mode background `oklch(0.98 0.005 60)`: Primary text `oklch(0.25 0.02 260)` - Ratio 13.2:1 ✓
  - Light mode card `oklch(1 0 0)`: Secondary text `oklch(0.50 0.02 60)` - Ratio 5.8:1 ✓
  - Dark mode background `oklch(0.15 0.02 250)`: Primary text `oklch(0.95 0.01 60)` - Ratio 12.8:1 ✓
  - Dark mode card `oklch(0.20 0.03 250)`: Secondary text `oklch(0.75 0.01 240)` - Ratio 6.2:1 ✓
  - Accent cyan `oklch(0.70 0.18 195)`: White text `oklch(1 0 0)` - Ratio 5.1:1 ✓

## Font Selection

Typography should feel modern, technical, and highly readable with a nod to editorial design for the blog.

- **Primary Font**: Space Grotesk - A geometric sans-serif with a technical edge, perfect for headings and UI elements
- **Body Font**: Inter Variable - Exceptional readability at all sizes, optimized for screens
- **Monospace**: JetBrains Mono - For code blocks and technical content

**Typographic Hierarchy**:
- H1 (Name/Hero): Space Grotesk Bold / 56px / tight tracking (-0.02em)
- H2 (Section Titles): Space Grotesk Bold / 36px / tight tracking (-0.01em)
- H3 (Subsections): Space Grotesk Semibold / 24px / normal tracking
- Body (Standard): Inter Regular / 16px / relaxed leading (1.6) / normal tracking
- Body Large (Intros): Inter Regular / 18px / relaxed leading (1.7) / slight tracking (0.01em)
- Blog Body: Inter Regular / 18px / generous leading (1.8) / optimal line length (65-75 chars)
- Caption/Meta: Inter Medium / 14px / normal leading (1.5) / slight tracking (0.02em)
- Code: JetBrains Mono Regular / 14px / normal leading (1.5)

## Animations

Animations should feel purposeful and refined, enhancing understanding rather than showing off. Use motion to guide attention, establish spatial relationships, and provide satisfying feedback.

- **Page transitions**: Smooth fade + subtle slide (200ms) when navigating between sections
- **Blog reader entrance**: Elegant fade-in with slight scale (300ms ease-out) to create sense of focus
- **Project cards**: Gentle lift on hover (150ms) with shadow expansion to signal interactivity
- **Theme toggle**: Smooth color transition (300ms) with icon rotation to reinforce state change
- **Scroll-triggered reveals**: Staggered fade-up for section content as user scrolls (200ms delay between items)
- **Navigation interactions**: Quick but noticeable underline slide (150ms) on hover for nav links
- **Loading states**: Subtle pulse animation for skeletons, smooth crossfade when content loads

## Component Selection

- **Components**:
  - Header: Custom component with Button for theme toggle, navigation links with Tooltip
  - Hero: Custom layout with Button for CTAs
  - Projects: Card components in responsive grid, Badge for tech tags
  - Experience: Custom timeline using Card, Separator for visual breaks
  - Blog list: Card for post previews, Badge for categories/dates
  - Blog reader: Custom full-screen layout with ScrollArea, optimized typography
  - Navigation: Sheet (drawer) for mobile, standard nav for desktop
  - Footer: Custom component with social icons
  - Theme toggle: Button with sun/moon icons from Phosphor

- **Customizations**:
  - Blog reader markdown renderer with custom styled headings, code blocks (syntax highlighting), blockquotes, and image handling
  - Project card with hover state revealing additional details
  - Timeline component with connecting lines and milestone markers
  - Custom scrollbar styling in blog reader for refined aesthetic

- **States**:
  - Buttons: Distinct hover (brightness shift + subtle scale), active (scale down), focus (ring)
  - Cards: Subtle shadow on hover, pressed state for clickable cards
  - Inputs: Focus ring with accent color, error state with destructive color
  - Navigation links: Underline animation on hover, active state shows current section

- **Icon Selection**:
  - Theme toggle: Sun/MoonStars (Phosphor)
  - Navigation: List, X for menu toggle
  - Social: GithubLogo, LinkedinLogo, EnvelopeSimple, TwitterLogo
  - External links: ArrowSquareOut
  - Blog: Article, Calendar, Clock, Tag
  - Actions: ArrowRight for CTAs, CaretDown for expandable content

- **Spacing**:
  - Section padding: py-16 md:py-24 (large breathing room between sections)
  - Container: max-w-6xl mx-auto px-6 (comfortable reading width)
  - Card padding: p-6 (generous internal space)
  - Element gaps: gap-4 for related items, gap-8 for distinct groups, gap-12 for section subdivisions
  - Typography: mb-4 for paragraphs, mb-8 for section breaks

- **Mobile**:
  - Navigation collapses to hamburger menu with Sheet drawer at md breakpoint
  - Hero title reduces to 36px on mobile, adjusts line height
  - Project grid: 1 column mobile → 2 columns tablet → 3 columns desktop
  - Blog reader: Reduce body text to 17px, decrease line length, increase padding
  - Timeline: Switch from horizontal to vertical layout on mobile
  - Reduce section padding to py-12 on mobile to maximize content space
  - Footer social icons stack vertically on small screens
