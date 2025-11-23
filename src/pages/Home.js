import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import EventTable from '../components/eventTable';
import initialEvents from '../data/eventsData';
import WelcomePic from '../images/pic1.png'; // <<< IMPORT THE IMAGE

const Home = () => (
  <div>
    <Header />
    <main>
      <section className="hero" style={{ textAlign: 'center' }}>
        <h1>Welcome to LIU Event Hub</h1>
        <p>Discover, join, and organize events on campus</p>

        {/* Welcome Image */}
        <img 
          src={WelcomePic}
          alt="Welcome"
          style={{ 
            maxWidth: '40%',
            marginTop: '20px',
            borderRadius: '10px'
          }}
        />

        <p
          style={{
            textAlign: 'center',
            fontSize: '1.1rem',
            color: '#444',
            marginTop: '1em',
          }}
        >
          We’re excited to have you here! Explore upcoming events and get involved in the vibrant LIU community.
        </p>
      </section>

      <section className="events">
        <h2>Upcoming Events</h2>
        <EventTable
          events={initialEvents}
          myEvents={[]}
          onJoin={() => {}}
          onDrop={() => {}}
          readOnly={true}
        />
      </section>
    </main>
    <Footer />
  </div>
);

export default Home;