import { useState, useEffect } from 'react'
import './App.css'
import BriefingCard from './components/BriefingCard'
import axios from 'axios'

const API_URL = 'https://5pco9z85p9.execute-api.us-east-1.amazonaws.com/prod'

function App() {
  const [briefings, setBriefings] = useState([])
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    fetchBriefings()
  }, [])

  const fetchBriefings = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_URL}/briefings?userId=demo-user`)
      setBriefings(response.data.briefings || [])
    } catch (error) {
      console.error('Error fetching briefings:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateDemoBriefing = async () => {
    try {
      setGenerating(true)
      const demoData = {
        userId: 'demo-user',
        meetingTitle: 'Q2 Product Strategy Review',
        meetingTime: new Date(Date.now() + 86400000).toISOString(),
        emailsContext: [
          {
            from: 'product@company.com',
            subject: 'Q2 Roadmap Draft',
            snippet: 'Please review the attached roadmap. We need to prioritize features based on customer feedback.'
          },
          {
            from: 'ceo@company.com',
            subject: 'Strategic Priorities',
            snippet: 'Focus on retention metrics and enterprise features this quarter.'
          }
        ]
      }
      
      await axios.post(`${API_URL}/briefings`, demoData)
      await fetchBriefings()
    } catch (error) {
      console.error('Error generating briefing:', error)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>NexusMind</h1>
          <p className="subtitle">Personal Cognitive Load Balancer</p>
        </div>
        <button 
          onClick={generateDemoBriefing}
          disabled={generating}
          className="generate-btn"
        >
          {generating ? 'Generating...' : '+ Generate Demo Briefing'}
        </button>
      </header>

      <main className="main">
        {loading ? (
          <div className="loading">Loading briefings...</div>
        ) : briefings.length === 0 ? (
          <div className="empty-state">
            <h2>No briefings yet</h2>
            <p>Click "Generate Demo Briefing" to see NexusMind in action</p>
          </div>
        ) : (
          <div className="briefings-grid">
            {briefings.map((briefing, index) => (
              <BriefingCard key={index} briefing={briefing} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App