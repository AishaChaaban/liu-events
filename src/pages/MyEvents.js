import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventTable from '../components/eventTable';
import AddEditEventForm from '../components/AddEditEventForm'; 
import initialEvents from '../data/eventsData';

const MyEvents = () => {
  const [events, setEvents] = useState(initialEvents);
  const [myEvents, setMyEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);   // <<< NEW
  const role = localStorage.getItem('role');

  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem('events')) || events;
    setEvents(storedEvents);

    const storedMyEvents = JSON.parse(localStorage.getItem('myEvents')) || [];
    setMyEvents(storedMyEvents);
  }, []);

  const saveEvents = (newEvents) => {
    setEvents(newEvents);
    localStorage.setItem('events', JSON.stringify(newEvents));
  };

  const saveMyEvents = (newMyEvents) => {
    setMyEvents(newMyEvents);
    localStorage.setItem('myEvents', JSON.stringify(newMyEvents));
  };

  const handleJoin = (event) => {
    if (!myEvents.find(e => e.id === event.id)) {
      saveMyEvents([...myEvents, event]);
    }
  };

  const handleDrop = (id) => {
    if (role === 'student') {
      saveMyEvents(myEvents.filter(e => e.id !== id));
    } else if (role === 'dr') {
      saveEvents(events.filter(e => e.id !== id));
    }
  };

  const handleAddEvent = (newEvent) => {
    const eventWithId = { ...newEvent, id: Date.now() };
    saveEvents([...events, eventWithId]);
  };

  // === NEW: EDIT ===
  const startEdit = (event) => {
    setEditingEvent(event);
  };

  const handleEditEvent = (updatedEvent) => {
    const updated = events.map(e =>
      e.id === updatedEvent.id ? updatedEvent : e
    );

    saveEvents(updated);
    setEditingEvent(null); // close edit form
  };

  return (
    <div>
      <Header />
      <main>
        <section className="my-events-section">
          <h2>My Events</h2>

          <EventTable
            events={events}
            myEvents={myEvents}
            onJoin={handleJoin}
            onDrop={handleDrop}
            onEdit={startEdit}        // <<< SEND EDIT EVENT HERE
          />
        </section>

        {role === 'dr' && (
          <section className="add-event-section">
            <h2>{editingEvent ? "Edit Event" : "Add Event"}</h2>

            <AddEditEventForm
              eventToEdit={editingEvent}
              onAddEvent={handleAddEvent}
              onEditEvent={handleEditEvent}
            />
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MyEvents;
