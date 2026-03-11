import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Vairix Onboarding',
  description: 'Client onboarding management platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <nav className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-8">
                <a href="/" className="text-xl font-bold text-indigo-600">
                  Vairix Onboarding
                </a>
                <div className="flex gap-4">
                  <a
                    href="/"
                    className="text-sm font-medium text-gray-700 hover:text-indigo-600"
                  >
                    Dashboard
                  </a>
                  <a
                    href="/clients"
                    className="text-sm font-medium text-gray-700 hover:text-indigo-600"
                  >
                    Clients
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  )
}
