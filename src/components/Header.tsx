import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useTheme } from '@/hooks/use-theme'
import { Sun, MoonStars, List, X } from '@phosphor-icons/react'
import { useState } from 'react'

interface HeaderProps {
  onNavigate: (section: string) => void
  currentSection: string
}

export function Header({ onNavigate, currentSection }: HeaderProps) {
  const { theme, toggleTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ]

  const handleNavClick = (section: string) => {
    onNavigate(section)
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <button
          onClick={() => handleNavClick('home')}
          className="text-xl font-bold tracking-tight hover:text-accent transition-colors"
        >
          Portfolio
        </button>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative text-sm font-medium transition-colors hover:text-accent ${
                currentSection === item.id ? 'text-accent' : 'text-foreground'
              }`}
            >
              {item.label}
              {currentSection === item.id && (
                <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 bg-accent" />
              )}
            </button>
          ))}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="ml-2"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <MoonStars className="text-foreground" />
            ) : (
              <Sun className="text-foreground" />
            )}
          </Button>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <MoonStars className="text-foreground" />
            ) : (
              <Sun className="text-foreground" />
            )}
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <List className="text-foreground" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <div className="flex flex-col gap-6 mt-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left text-lg font-medium transition-colors hover:text-accent ${
                      currentSection === item.id ? 'text-accent' : 'text-foreground'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
