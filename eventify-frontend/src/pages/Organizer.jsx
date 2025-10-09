import React from 'react'
import EventForm from '../components/EventForm'
import EventList from '../components/EventList'


export default function Organizer() {
return (
<div>
<h1>Organizer space</h1>
<p>Create a new event</p>
<EventForm />


<hr />
<h2>Your events</h2>
<EventList />
</div>
)
}