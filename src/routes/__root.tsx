import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Nompumelelo Komo | Construction Graduate',
      },
      {
        name: 'description',
        content:
          'Portfolio of Nompumelelo Komo, a Construction Graduate skilled in building technology, project coordination, and site management.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Education', href: '/#education' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
]

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
          <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
            <Link
              to="/"
              className="font-display text-xl font-extrabold tracking-wide uppercase"
            >
              N. Komo
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wide">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="opacity-80 hover:opacity-100 hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="/#contact"
              className="hidden sm:inline-flex items-center gap-2 bg-accent text-accent-foreground text-sm font-semibold uppercase tracking-wide px-4 py-2 rounded-sm hover:brightness-95 transition"
            >
              Hire Me
            </a>
          </div>
          <div className="hazard-rule" />
        </header>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
