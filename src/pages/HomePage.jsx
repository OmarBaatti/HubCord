import { Link } from 'react-router-dom'
import DiscordWidget from '../features/discordStats/DiscordWidget.jsx'
import TeamSection from '../features/team/TeamSection.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

function HomePage() {
  useDocumentTitle()

  return (
    <div>
      <section className="hero bg-base-200 py-16">
        <div className="hero-content text-center">
          <div className="max-w-xl">
            <h1 className="text-4xl font-bold">Welcome to HubCord</h1>
            <p className="py-4 text-base-content/70">
              The companion site for our Discord community — guides, resources, and
              discussions, all in one place.
            </p>
            <div className="flex justify-center gap-3">
              <Link to="/library" className="btn btn-primary">
                Browse the library
              </Link>
              <Link to="/forum" className="btn btn-outline">
                Visit the forum
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-2">Live server stats</h2>
        <p className="text-base-content/70 mb-6">Pulled straight from our Discord server.</p>
        <DiscordWidget />
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Meet the team</h2>
        <TeamSection />
      </section>
    </div>
  )
}

export default HomePage