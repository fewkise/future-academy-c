import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../../components/header/header';
import EventHeroSection from './event-hero-section/event-hero-section';
import EventFeaturesSection from './event-features-section/event-features-section';
import EventProgramSection from './event-program-section/event-program-section';
import EventSpeakersSection from './event-speakers-section/event-speakers-section';
import EventGallerySection from './event-gallery-section/event-gallery-section';
import styles from './event-page.module.css';
import Footer from '../../components/footer/footer';

const EventPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`http://localhost:5000/api/events/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setEvent(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className={styles.center}>Загрузка мероприятия...</div>;
  if (!event) return <div className={styles.center}>Мероприятие не найдено.</div>;

  return (
    <div className={styles.eventPage}>
      <Header variant="light" />
      <main>
        <EventHeroSection event={event} />
        <EventFeaturesSection event={event} />
        <EventProgramSection event={event} />
        <EventSpeakersSection speakers={event.speakers || []} />
        <EventGallerySection gallery={event.gallery || []} />
      </main>
      <Footer/>
    </div>
  );
};

export default EventPage;