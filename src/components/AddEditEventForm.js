import React, { useState, useEffect } from "react";

const AddEditEventForm = ({ eventToEdit, onAddEvent, onEditEvent }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  // If editing, load event data into inputs
  useEffect(() => {
    if (eventToEdit) {
      setName(eventToEdit.name);
      setDescription(eventToEdit.description);
      setDate(eventToEdit.date);
    }
  }, [eventToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const eventData = { name, description, date };

    if (eventToEdit) {
      // EDIT MODE
      onEditEvent({ ...eventToEdit, ...eventData });
    } else {
      // ADD MODE
      onAddEvent(eventData);
      setName("");
      setDescription("");
      setDate("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>{eventToEdit ? "Edit Event" : "Add Event"}</h3>

      <label htmlFor="eventName">Event Name</label>
      <input
        type="text"
        id="eventName"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label htmlFor="eventDesc">Description</label>
      <textarea
        id="eventDesc"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="3"
        required
      />

      <label htmlFor="eventDate">Date</label>
      <input
        type="date"
        id="eventDate"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button type="submit">
        {eventToEdit ? "Save Changes" : "Add Event"}
      </button>
    </form>
  );
};

export default AddEditEventForm;
