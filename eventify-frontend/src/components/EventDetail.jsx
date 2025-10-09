import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api.js'


export default function EventDetail() {
const { id } = useParams()
const [event, setEvent] = useState(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)


// registration form state
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [registering, setRegistering] = useState(false)
const [message, setMessage] = useState(null)


useEffect(() => {
let mounted = true
async function fetchEvent() {
try {
const res = await api.get(`/events/${id}`)
if (mounted) setEvent(res.data)
} catch (err) {
if (mounted) setError(err)
} finally {
if (mounted) setLoading(false)
}
}
fetchEvent()
return () => { mounted = false }
}, [id])


async function handleRegister(e) {
e.preventDefault()
setRegistering(true)
setMessage(null)
try {
const payload = { event_id: id, name, email }
const res = await api.post('/registrations', payload)
setMessage({ type: 'success', text: 'Registration successful' })
setName('')
setEmail('')
} catch (err) {
setMessage({ type: 'error', text: err.response?.data?.message || 'Registration failed' })
} finally {
setRegistering(false)
}
}


if (loading) return <p>Loading...</p>
if (error) return <p>Error loading event.</p>
if (!event) return <p>Event not found.</p>


return (
<div>
<h2>{event.title}</h2>
<p>{event.description}</p>
<p><strong>Date:</strong> {event.date}</p>
<p><strong>Lieu:</strong> {event.location}</p>
<p><strong>Places restantes:</strong> {event.capacity ?? 'N/A'}</p>

<hr />

<h3>Inscription</h3>
{message && (
  <div style={{ 
    color: message.type === 'success' ? 'green' : 'red',
    backgroundColor: message.type === 'success' ? '#d4edda' : '#f8d7da',
    padding: 10,
    borderRadius: 4,
    marginBottom: 20
  }}>
    {message.text}
  </div>
)}

<form onSubmit={handleRegister} style={{ maxWidth: 400 }}>
  <div style={{ marginBottom: 15 }}>
    <label style={{ display: 'block', marginBottom: 5 }}>Nom complet:</label>
    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      required
      style={{ 
        width: '100%', 
        padding: 8, 
        border: '1px solid #ccc', 
        borderRadius: 4 
      }}
    />
  </div>

  <div style={{ marginBottom: 15 }}>
    <label style={{ display: 'block', marginBottom: 5 }}>Email:</label>
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
      style={{ 
        width: '100%', 
        padding: 8, 
        border: '1px solid #ccc', 
        borderRadius: 4 
      }}
    />
  </div>

  <button
    type="submit"
    disabled={registering}
    style={{
      padding: 10,
      backgroundColor: registering ? '#ccc' : '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: 4,
      cursor: registering ? 'not-allowed' : 'pointer'
    }}
  >
    {registering ? 'Inscription...' : 'S\'inscrire'}
  </button>
</form>
</div>
)
}