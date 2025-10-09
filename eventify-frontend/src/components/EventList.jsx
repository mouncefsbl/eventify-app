import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api.js'

export default function EventList() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await api.get('/events')
        setEvents(res.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchEvents()
  }, [])

  if (loading) return <p>Loading events...</p>
  if (error) return <p>Error loading events: {error}</p>

  return (
    <div>
      {events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <ul>
          {events.map(event => (
            <li key={event.id} style={{ marginBottom: 16, padding: 12, border: '1px solid #eee' }}>
              <Link to={`/events/${event.id}`}>
                <h3>{event.title}</h3>
              </Link>
              <p>{event.description}</p>
              <p><strong>Date:</strong> {event.date}</p>
              <p><strong>Location:</strong> {event.location}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
