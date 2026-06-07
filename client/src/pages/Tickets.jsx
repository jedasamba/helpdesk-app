import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import api from '../api/axios'
import Badge from '../components/Badge'
import './Tickets.css'

export default function Tickets() {
  const [tickets, setTickets] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/tickets').then(r => setTickets(r.data))
  }, [])

  const filtered = tickets.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || t.status === statusFilter
    const matchPriority = priorityFilter === 'all' || t.priority === priorityFilter
    return matchSearch && matchStatus && matchPriority
  })

  return (
    <div className="tickets-page">
      <div className="page-header">
        <div>
          <h1>Tickets</h1>
          <p>{filtered.length} tickets found</p>
        </div>
        <button className="btn-primary" onClick={() => navigate('/tickets/new')}>+ New Ticket</button>
      </div>

      <div className="filters">
        <div className="search-box">
          <Search size={16} />
          <input
            placeholder="Search tickets..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
          <option value="all">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="critical">Critical</option>
        </select>
      </div>

      <div className="ticket-table">
        <div className="table-header">
          <span>Title</span>
          <span>Status</span>
          <span>Priority</span>
          <span>Category</span>
          <span>Assigned To</span>
          <span>Created</span>
        </div>
        {filtered.map(ticket => (
          <div key={ticket.id} className="table-row" onClick={() => navigate(`/tickets/${ticket.id}`)}>
            <span className="ticket-title">{ticket.title}</span>
            <span><Badge type="status" value={ticket.status} /></span>
            <span><Badge type="priority" value={ticket.priority} /></span>
            <span className="muted">{ticket.category || '—'}</span>
            <span className="muted">{ticket.assignee_name || 'Unassigned'}</span>
            <span className="muted">{new Date(ticket.created_at).toLocaleDateString()}</span>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty">No tickets found</div>
        )}
      </div>
    </div>
  )
}