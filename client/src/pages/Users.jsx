import { useEffect, useState } from 'react'
import api from '../api/axios'
import './Users.css'

export default function Users() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    api.get('/users').then(r => setUsers(r.data))
  }, [])

  return (
    <div className="users-page">
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>{users.length} team members</p>
        </div>
      </div>
      <div className="users-grid">
        {users.map(u => (
          <div key={u.id} className="user-card">
            <div className="user-avatar-lg">{u.name?.[0]}</div>
            <div className="user-details">
              <div className="user-name">{u.name}</div>
              <div className="user-email">{u.email}</div>
              <span className={`role-badge role-${u.role}`}>{u.role}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}