import React, { useState } from 'react'
import api from '../api.js'
import { useNavigate } from 'react-router-dom'


export default function EventForm() {
const [title, setTitle] = useState('')
const [location, setLocation] = useState('')
const [date, setDate] = useState('')
const [capacity, setCapacity] = useState('')
const [saving, setSaving] = useState(false)
const [error, setError] = useState(null)
const navigate = useNavigate()


async function handleSubmit(e) {
e.preventDefault()
setSaving(true)
setError(null)
try {
const payload = { title, location, date, capacity: Number(capacity) }
const res = await api.post('/events', payload)
// navigate to event detail or clear form
navigate(`/events/${res.data.id}`)
} catch (err) {
setError(err.response?.data?.message || 'Save failed')
} finally {
setSaving(false)
}
}


return (
<form onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
{error && <div style={{ color: 'red' }}>{error}</div>}
<div>
<label>Title</label>
<input value={title} onChange={(e) => setTitle(e.target.value)} required />
</div>
<div>
<label>Location</label>
<input value={location} onChange={(e) => setLocation(e.target.value)} required />
</div>
<div>
<label>Date</label>
<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
</div>
<div>
<label>Capacity</label>
<input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} required />
</div>
<button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Create event'}</button>
</form>
)
}