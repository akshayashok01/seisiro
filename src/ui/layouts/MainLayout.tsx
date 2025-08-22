import { ReactNode, useEffect } from 'react'

/**
 * Main Layout Component
 *
 * Provides the main application layout structure.
 * React 18 compatible implementation.
 */

interface MainLayoutProps {
  children: ReactNode
  title?: string
  description?: string
}

export function MainLayout({
  children,
  title = 'React Clean Architecture App',
  description = 'A React 18 application following Clean Architecture principles',
}: MainLayoutProps) {
  // Update document title and meta description
  useEffect(() => {
    document.title = title

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', description)
    } else {
      const meta = document.createElement('meta')
      meta.name = 'description'
      meta.content = description
      document.head.appendChild(meta)
    }
  }, [title, description])

  return (
    <div className="app">
      <header className="app-header">
        <nav className="main-nav">
          <div className="nav-brand">
            <h1>Clean Architecture App</h1>
          </div>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/users">Users</a></li>
            <li><a href="/about">About</a></li>
          </ul>
        </nav>
      </header>

      <main className="app-main">
        {children}
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 React Clean Architecture App. Built with React 18.</p>
      </footer>
    </div>
  )
}
