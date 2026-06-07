import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Ticket, Clock, CheckCircle, AlertTriangle } from 'lucide-react'
import api from '../api/axios'
import Badge from '../components/Badge'
import './Dashboard.css'

export default function Dashboard() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    api.get('/tickets').then(r => {
      setTickets(r.data)
      setLoading(false)
    })
  }, [])

  const stats = {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    in_progress: tickets.filter(t => t.status === 'in_progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
    critical: tickets.filter(t => t.priority === 'critical').length,
  }

  const recent = tickets.slice(0, 5)

  if (loading) return <div className="loading">Loading...</div>

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, {user.name}</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/tickets/new')}>
          + New Ticket
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue"><Ticket size={20} /></div>
          <div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Tickets</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange"><Clock size={20} /></div>
          <div>
            <div className="stat-value">{stats.open}</div>
            <div className="stat-label">Open</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><AlertTriangle size={20} /></div>
          <div>
            <div className="stat-value">{stats.in_progress}</div>
            <div className="stat-label">In Progress</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green"><CheckCircle size={20} /></div>
          <div>
            <div className="stat-value">{stats.resolved}</div>
            <div className="stat-label">Resolved</div>
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Recent Tickets</h2>
        <div className="ticket-table">
          <div className="table-header">
            <span>Title</span>
            <span>Status</span>
            <span>Priority</span>
            <span>Assigned To</span>
            <span>Created</span>
          </div>
          {recent.map(ticket => (
            <div key={ticket.id} className="table-row" onClick={() => navigate(`/tickets/${ticket.id}`)}>
              <span className="ticket-title">{ticket.title}</span>
              <span><Badge type="status" value={ticket.status} /></span>
              <span><Badge type="priority" value={ticket.priority} /></span>
              <span className="muted">{ticket.assignee_name || 'Unassigned'}</span>
              <span className="muted">{new Date(ticket.created_at).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}