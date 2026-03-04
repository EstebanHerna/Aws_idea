import './BriefingCard.css'

function BriefingCard({ briefing }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="briefing-card">
      <div className="card-header">
        <h3>{briefing.meetingTitle}</h3>
        <span className="meeting-time">
          {formatDate(briefing.meetingTime)}
        </span>
      </div>
      <div className="card-body">
        <pre className="briefing-content">{briefing.briefing}</pre>
      </div>
      <div className="card-footer">
        <span className="status">{briefing.status}</span>
        <span className="timestamp">
          Generated: {formatDate(briefing.createAt || briefing.createdAt)}
        </span>
      </div>
    </div>
  )
}

export default BriefingCard