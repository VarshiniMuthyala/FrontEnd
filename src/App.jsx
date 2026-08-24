import {useState} from 'react'
import './App.css'

const App = () => {
  const [users, setUsers] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [editingId, setEditingId] = useState(null)

  const handleSubmit = e => {
    e.preventDefault()

    if (!name.trim() || !email.trim()) {
      alert('Please fill all fields')
      return
    }

    if (editingId !== null) {
      setUsers(
        users.map(user =>
          user.id === editingId ? {...user, name, email} : user,
        ),
      )

      setEditingId(null)
    } else {
      const newUser = {
        id: Date.now(),
        name,
        email,
      }

      setUsers([...users, newUser])
    }

    setName('')
    setEmail('')
  }

  const handleEdit = user => {
    setName(user.name)
    setEmail(user.email)
    setEditingId(user.id)
  }

  const handleDelete = id => {
    setUsers(users.filter(user => user.id !== id))
  }

  const handleCancel = () => {
    setName('')
    setEmail('')
    setEditingId(null)
  }

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <div>
            <h1>User Management</h1>
            <p>Add, update and manage users</p>
          </div>

          <div className="user-count">
            <span>{users.length}</span>
            <small>Users</small>
          </div>
        </div>

        <div className="card">
          <h2>{editingId !== null ? 'Update User' : 'Add New User'}</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>

              <input
                id="name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="buttons">
              <button className="primary-btn" type="submit">
                {editingId !== null ? 'Update User' : 'Add User'}
              </button>

              {editingId !== null && (
                <button
                  className="cancel-btn"
                  type="button"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="table-card">
          <div className="table-header">
            <div>
              <h2>Users List</h2>
              <p>All registered users</p>
            </div>
          </div>

          {users.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">👤</div>
              <h3>No users yet</h3>
              <p>Add your first user using the form above.</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user, index) => (
                    <tr key={user.id}>
                      <td>
                        <span className="number">{index + 1}</span>
                      </td>

                      <td>
                        <div className="name-cell">
                          <div className="avatar">
                            {user.name.charAt(0).toUpperCase()}
                          </div>

                          <span>{user.name}</span>
                        </div>
                      </td>

                      <td>{user.email}</td>

                      <td>
                        <div className="actions">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(user)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(user.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
