import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/axios'
import toast from 'react-hot-toast'
import Badge from '../components/Badge'
import './TicketDetail.css'

export default function TicketDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [ticket, setTicket] = useState(null)
  const [users, setUsers] = useState([])
  const [comment, setComment] = useState('')
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({})
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const load = () => {
    api.get(`/tickets/${id}`).then(r => {
      setTicket(r.data)
      setForm({
        title: r.data.title,
        description: r.data.description,
        status: r.data.status,
        priority: r.data.priority,
        category: r.data.category,
        assigned_to: r.data.assigned_to || ''
      })
    })
  }

  useEffect(() => {
    load()
    api.get('/users').then(r => setUsers(r.data.filter(u => u.role !== 'user')))
  }, [id])

  const saveEdit = async () => {
    try {
      await api.put(`/tickets/${id}`, form)
      toast.success('Ticket updated')
      setEditing(false)
      load()
    } catch {
      toast.error('Failed to update')
    }
  }

  const addComment = async () => {
    if (!comment.trim()) return
    try {
      await api.post(`/tickets/${id}/comments`, { content: comment })
      setComment('')
      load()
    } catch {
      toast.error('Failed to add comment')
    }
  }

  const deleteTicket = async () => {
    if (!confirm('Delete this ticket?')) return
    await api.delete(`/tickets/${id}`)
    toast.success('Ticket deleted')
    navigate('/tickets')
  }

  if (!ticket) return <div className="loading">Loading...</div>

  return (
    <div className="ticket-detail-page">
      <div className="detail-header">
        <button className="back-btn" onClick={() => navigate('/tickets')}>← Back</button>
        <div className="detail-actions">
          {user.role !== 'user' && (
            <>
              <button className="btn-secondary" onClick={() => setEditing(!editing)}>
                {editing ? 'Cancel' : 'Edit'}
              </button>
              {editing && (
                <button className="btn-primary" onClick={saveEdit}>Save</button>
              )}
              <button className="btn-danger" onClick={deleteTicket}>Delete</button>
            </>
          )}
        </div>
      </div>

      <div className="detail-grid">
        <div className="detail-main">
          {editing ? (
            <div className="edit-form">
              <input
                className="edit-title"
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              />
              <textarea
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                rows={6}
              />
            </div>
          ) : (
            <>
              <h1 className="ticket-title">{ticket.title}</h1>
              <p className="ticket-desc">{ticket.description}</p>
            </>
          )}

          <div className="comments-section">
            <h3>Comments ({ticket.comments?.length || 0})</h3>
            <div className="comments-list">
              {ticket.comments?.map(c => (
                <div key={c.id} className="comment">
                  <div className="comment-header">
                    <div className="comment-avatar">{c.user_name?.[0]}</div>
                    <span className="comment-author">{c.user_name}</span>
                    <span className="comment-time">{new Date(c.created_at).toLocaleString()}</span>
                  </div>
                  <p>{c.content}</p>
                </div>
              ))}
            </div>
            <div className="comment-input">
              <textarea
                placeholder="Add a comment..."
                value={comment}
                onChange={e => setComment(e.target.value)}
                rows={3}
              />
              <button className="btn-primary" onClick={addComment}>Post Comment</button>
            </div>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="meta-card">
            <h3>Details</h3>
            <div className="meta-item">
              <span className="meta-label">Status</span>
              {editing ? (
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="resolved">Resolved</option>
                  <option value="closed">Closed</option>
                </select>
              ) : (
                <Badge type="status" value={ticket.status} />
              )}
            </div>
            <div className="meta-item">
              <span className="meta-label">Priority</span>
              {editing ? (
                <select value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              ) : (
                <Badge type="priority" value={ticket.priority} />
              )}
            </div>
            <div className="meta-item">
              <span className="meta-label">Category</span>
              {editing ? (
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  <option value="Hardware">Hardware</option>
                  <option value="Software">Software</option>
                  <option value="Network">Network</option>
                  <option value="Access">Access</option>
                  <option value="Email">Email</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <span className="meta-value">{ticket.category || '—'}</span>
              )}
            </div>
            <div className="meta-item">
              <span className="meta-label">Assigned To</span>
              {editing ? (
                <select value={form.assigned_to} onChange={e => setForm(f => ({ ...f, assigned_to: e.target.value }))}>
                  <option value="">Unassigned</option>
                  {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                </select>
              ) : (
                <span className="meta-value">{ticket.assignee_name || 'Unassigned'}</span>
              )}
            </div>
            <div className="meta-item">
              <span className="meta-label">Created By</span>
              <span className="meta-value">{ticket.creator_name}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Created</span>
              <span className="meta-value">{new Date(ticket.created_at).toLocaleString()}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Last Updated</span>
              <span className="meta-value">{new Date(ticket.updated_at).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}