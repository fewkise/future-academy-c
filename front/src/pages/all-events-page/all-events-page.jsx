import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/header/header';
import styles from './all-events-page.module.css';
import Footer from '../../components/footer/footer';

const AllEventsPage = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/events')
      .then((res) => res.json())
      .then((data) => setEvents(data))
      .catch((err) => console.error(err));
  }, []);

  const mainEvent = events.find(e => e.id === 1) || events[0];
  
  const secondaryEvents = events.filter(e => e.id !== (mainEvent?.id || 1));

  const formatDay = (dateStr) => {
    if (!dateStr) return '25';
    return new Date(dateStr).getDate();
  };

  const formatMonth = (dateStr) => {
    if (!dateStr) return 'ноября';
    const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
    return months[new Date(dateStr).getMonth()];
  };

  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.container}>
        <nav className={styles.breadcrumbs}>Главная → Мероприятия</nav>
        <h1 className={styles.mainTitle}>Все мероприятия</h1>

        {mainEvent && (
          <div className={styles.mainCard} onClick={() => navigate(`/events/${mainEvent.id}`)}>
            <div className={styles.dateBlock}>
              <span className={styles.bigDay}>{formatDay(mainEvent.event_date)}</span>
              <span className={styles.monthLabel}>{formatMonth(mainEvent.event_date)}</span>
            </div>
            <div className={styles.mainInfo}>
              <h2>{mainEvent.title}</h2>
              <p>{mainEvent.sub_title || 'Приглашаем всех желающих на бесплатную экскурсию в мир востребованных профессий и полезных навыков'}</p>
            </div>
            <button className={styles.actionBtn}>
              Записаться <span className={styles.arrow}>➔</span>
            </button>
          </div>
        )}

        <div className={styles.eventsGrid}>
          {secondaryEvents.map((ev, index) => {
            const isWideCard = ev.layout_type === 'wide' || index === 3 || index === 4;
            
            const colorClass = ev.card_color || ['blue', 'yellow', 'purple', 'green', 'pink', 'lightOrange'][index % 6];

            return (
              <div 
                key={ev.id} 
                className={`${isWideCard ? styles.wideCard : styles.miniCard} ${styles[colorClass]}`}
                onClick={() => navigate(`/events/${ev.id}`)}
              >
                {isWideCard && (
                  <div className={styles.imageContainer}>
                    <img src={ev.image_url || "http://localhost:5000/uploads/speaker.png"} alt="Speaker" />
                  </div>
                )}
                
                <div className={styles.cardContent}>
                  <span className={styles.metaType}>{ev.event_type || 'Встреча'}</span>
                  
                  <div className={styles.titleRow}>
                    {!isWideCard && (
                      <span className={styles.cardIcon}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="5" y="3" width="14" height="18" rx="2" />
                          <path d="M9 7h6M9 11h6M9 15h2" />
                        </svg>
                      </span>
                    )}
                    <h3 className={styles.cardTitle}>{ev.title || 'Заголовок мероприятия'}</h3>
                  </div>

                  <p className={styles.cardDesc}>
                    {ev.description || 'Краткий анонс мероприятия в нескольких предложениях. Текст, который будет заинтересовывать пользователя.'}
                  </p>
                  
                  <span className={styles.cardDate}>
                    {formatDay(ev.event_date)} {formatMonth(ev.event_date)} 2021
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </main>
      <Footer/>
    </div>
  );
};

export default AllEventsPage;