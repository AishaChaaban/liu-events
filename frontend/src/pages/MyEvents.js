import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventTable from '../components/eventTable';
import AddEditEventForm from '../components/AddEditEventForm'; 

const MyEvents = () => {
  const [events, setEvents] = useState([]);
  const [myEvents, setMyEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);  
  const role = localStorage.getItem('role');

  useEffect(() => {
    const fetchMyEvents = async () => {
      const token = localStorage.getItem('token');
      
      try {
        const response = await fetch('http://localhost:5000/api/my-events', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        
        const data = await response.json();
        if (response.ok) {
          setEvents(data.events);
          setMyEvents(data.events);
        }
      } catch (error) {
        console.error('Failed to fetch events');
      }
    };
    
    fetchMyEvents();
  }, []);

  // JOIN EVENT (Student only)
  const handleJoin = async (event) => {
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`http://localhost:5000/api/events/${event.id}/join`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      const data = await response.json();
      if (response.ok) {
        // Refresh events list
        const refreshResponse = await fetch('http://localhost:5000/api/my-events', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const refreshData = await refreshResponse.json();
        if (refreshResponse.ok) {
          setEvents(refreshData.events);
          setMyEvents(refreshData.events);
        }
      } else {
        alert(data.error);
      }
    } catch (error) {
      alert('Network error');
    }
  };

  // DROP EVENT (Student: leave, Dr: delete)
  const handleDrop = async (id) => {
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`http://localhost:5000/api/events/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      const data = await response.json();
      if (response.ok) {
        // Refresh events list
        const refreshResponse = await fetch('http://localhost:5000/api/my-events', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const refreshData = await refreshResponse.json();
        if (refreshResponse.ok) {
          setEvents(refreshData.events);
          setMyEvents(refreshData.events);
        }
      } else {
        alert(data.error);
      }
    } catch (error) {
      alert('Network error');
    }
  };

  // ADD EVENT (Dr only)
  const handleAddEvent = async (newEvent) => {
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch('http://localhost:5000/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newEvent)
      });
      
      const data = await response.json();
      if (response.ok) {
        // Refresh events list
        const refreshResponse = await fetch('http://localhost:5000/api/my-events', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const refreshData = await refreshResponse.json();
        if (refreshResponse.ok) {
          setEvents(refreshData.events);
          setMyEvents(refreshData.events);
        }
        alert('Event created successfully!');
      } else {
        alert(data.error);
      }
    } catch (error) {
      alert('Network error');
    }
  };

  // START EDITING
  const startEdit = (event) => {
    setEditingEvent(event);
  };

  // UPDATE EVENT (Dr only)
  const handleEditEvent = async (updatedEvent) => {
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`http://localhost:5000/api/events/${updatedEvent.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatedEvent)
      });
      
      const data = await response.json();
      if (response.ok) {
        // Refresh events list
        const refreshResponse = await fetch('http://localhost:5000/api/my-events', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const refreshData = await refreshResponse.json();
        if (refreshResponse.ok) {
          setEvents(refreshData.events);
          setMyEvents(refreshData.events);
        }
        setEditingEvent(null);
        alert('Event updated successfully!');
      } else {
        alert(data.error);
      }
    } catch (error) {
      alert('Network error');
    }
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
            onEdit={startEdit}       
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