import { Link } from 'react-router-dom'
import './Home.css'

type AppEntry = {
  path: string
  name: string
  androidPackage: string
}

// Add an entry here whenever a new app's policy page is added to src/App.tsx.
const APPS: AppEntry[] = [{ path: '/rewally', name: 'Rewally', androidPackage: 'com.dreek.rewally' }]

export default function Home() {
  return (
    <main className="home">
      <header className="home-header">
        <h1>Privacy Policies</h1>
        <p className="subtitle">Privacy policies for our apps, published here for the Google Play Store.</p>
      </header>
      <ul className="app-list">
        {APPS.map((app) => (
          <li key={app.path}>
            <Link to={app.path} className="app-link">
              <span className="app-name">{app.name}</span>
              <span className="app-package">{app.androidPackage}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
