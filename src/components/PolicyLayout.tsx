import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import './PolicyLayout.css'

type PolicyLayoutProps = {
  title?: string
  appName: string
  androidPackage: string
  lastUpdated: string
  children: ReactNode
}

export default function PolicyLayout({
  title = 'Privacy Policy',
  appName,
  androidPackage,
  lastUpdated,
  children,
}: PolicyLayoutProps) {
  return (
    <main className="policy">
      <Link to="/" className="back-link">
        ← All privacy policies
      </Link>
      <header className="policy-header">
        <h1>{title}</h1>
        <p className="subtitle">
          {appName} <span className="dot">·</span> {androidPackage}
        </p>
        <p className="updated">Last updated: {lastUpdated}</p>
      </header>
      {children}
    </main>
  )
}
