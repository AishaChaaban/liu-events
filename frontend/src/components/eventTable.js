import React from 'react';

const EventTable = ({ events, myEvents, onJoin, onDrop, onEdit, readOnly }) => {
  const role = localStorage.getItem('role');

  return (
    <table className="events-table">
      <thead>
        <tr>
          <th>Event Name</th>
          <th>Description</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {events.map(event => {
          const isJoined = myEvents.some(e => e.id === event.id);

          return (
            <tr key={event.id}>
              <td>{event.name}</td>
              <td>{event.description}</td>
              <td>{new Date(event.date).toLocaleDateString()}</td>
              <td>
                {!readOnly && (
                  <>
                    {role === 'student' && !isJoined && (
                      <button onClick={() => onJoin(event)}>Join</button>
                    )}
                    {role === 'student' && isJoined && (
                      <button onClick={() => onDrop(event.id)}>Drop</button>
                    )}
                    {role === 'dr' && (
                      <>
                        <button onClick={() => onEdit(event)}>Edit</button>
                        <button onClick={() => onDrop(event.id)}>Delete</button>
                      </>
                    )}
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};


export default EventTable;
