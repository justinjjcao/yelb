import { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from 'recharts'

const COLORS = ['#5AA454', '#A10A28', '#C7B42C', '#AAAAAA']

const restaurants = [
  { id: 'ihop', name: 'IHOP', icon: '▦', color: '#374E61', link: 'http://www.ihop.com/', desc: 'Pancakes', tagline: 'for a powerful start!' },
  { id: 'chipotle', name: 'Chipotle', icon: '☁', color: '#d20059', link: 'https://www.chipotle.com/', desc: 'Burritos', tagline: 'for a mid-day break!' },
  { id: 'outback', name: 'Outback', icon: '◎', color: '#00A98C', link: 'https://www.outback.com/', desc: 'Blooming onion', tagline: 'what else?' },
  { id: 'bucadibeppo', name: 'Buca di Beppo', icon: '$', color: '#318700', link: 'http://www.bucadibeppo.com/', desc: 'Lasagne', tagline: 'this is heaven!' }
]

export default function App() {
  const [votes, setVotes] = useState([])
  const [stats, setStats] = useState({ hostname: '', pageviews: 0 })

  const appserver = window.location.origin

  const fetchVotes = async () => {
    try {
      const res = await fetch(`${appserver}/api/getvotes`)
      const data = await res.json()
      setVotes(data)
    } catch (e) { console.error('Error fetching votes:', e) }
  }

  const fetchStats = async () => {
    try {
      const res = await fetch(`${appserver}/api/getstats`)
      const data = await res.json()
      setStats(data)
    } catch (e) { console.error('Error fetching stats:', e) }
  }

  const vote = async (restaurant) => {
    try {
      await fetch(`${appserver}/api/${restaurant}`)
      fetchVotes()
    } catch (e) { console.error('Error voting:', e) }
  }

  useEffect(() => {
    fetchVotes()
    fetchStats()
  }, [])

  return (
    <div className="main-container">
      <header className="header">
        <div className="branding">
          <span className="icon">👤</span>
          <span className="title">Yelb</span>
        </div>
      </header>

      <div className="content-container">
        <div className="content-area">
          <div className="center">
            <h2 className="aligned-center">Welcome to Yelb, the only hub for healthy food recommendations!</h2>
            <div className="separator"></div>

            <div className="row">
              {restaurants.map(r => (
                <div key={r.id} className="col">
                  <div className="card">
                    <div className="card-header">
                      <span style={{ color: r.color, marginRight: 8 }}>{r.icon}</span>{r.name}
                    </div>
                    <ul className="list-group">
                      <li className="list-group-item">
                        <a href={r.link} target="_blank" rel="noopener noreferrer"><b>{r.desc}</b>, {r.tagline}</a>
                      </li>
                    </ul>
                    <div className="card-footer">
                      <button className="btn btn-primary" onClick={() => vote(r.id)}>Vote</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="spacer"></div>

            <div className="chart-container">
              <ResponsiveContainer width={700} height={200}>
                <PieChart>
                  <Pie data={votes} dataKey="value" nameKey="name" cx="30%" cy="50%" outerRadius={80} label={({ name, value }) => `${name}: ${value}`}>
                    {votes.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Legend layout="vertical" align="right" verticalAlign="middle" />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="row stats-row">
              <div className="col">
                <div className="card">
                  <ul className="list-group">
                    <li className="list-group-item">Number of page views so far: <b><u>{stats.pageviews}</u></b></li>
                  </ul>
                </div>
              </div>
              <div className="col">
                <div className="card">
                  <ul className="list-group">
                    <li className="list-group-item">App Server: <b><u>{stats.hostname}</u></b></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="spacer"></div>
            <div className="separator"></div>

            <div className="row">
              <div style={{ width: '100%' }}>
                <h3 className="aligned-left">Common Cloud Experiences Patterns and Libraries</h3>
              </div>
              <div className="col">
                <a href="https://react.dev" className="card clickable" target="_blank" rel="noopener noreferrer">
                  <div className="card-block">
                    <p className="card-text">⚛️ React</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
