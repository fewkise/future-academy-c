import React, { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import styles from './header.module.css'
import userlogo from '../../assets/Group 593.png'
const Header = ({ variant = 'light' }) => {
  const [user, setUser] = useState(null)
  const [isCityOpen, setIsCityOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState('Нижний Новгород')
  const cities = ['Нижний Новгород', 'Москва', 'Санкт-Петербург', 'Казань']
  const cityRef = useRef(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (err) {
        console.error(err)
      }
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cityRef.current && !cityRef.current.contains(event.target)) {
        setIsCityOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    window.location.href = '/'
  }

  return (
    <header className={`${styles.header} ${variant === 'dark' ? styles.darkHeader : styles.lightHeader}`}>
      <div className={styles.container}>
        <div className={styles.logoBlock}>
          <Link to="/">
            <img 
              src={variant === 'dark' ? "http://localhost:5000/uploads/logo-white.png" : "http://localhost:5000/uploads/logo-dark.png"} 
              alt="Future Academy" 
              className={styles.logoImg}
            />
          </Link>
        </div>
        <nav className={styles.navigation}>
          <Link to="/courses" className={styles.navLink}>Все курсы</Link>
          <a href="/events" className={styles.navLink}>Мероприятия</a>
          <a href="/about-academy" className={styles.navLink}>Базы знаний</a>
          <a href="/career" className={styles.navLink}>Карьера</a>
        </nav>
        <div className={styles.rightGroup}>
          <div className={styles.locationWrapper} ref={cityRef}>
            <div className={styles.location} onClick={() => setIsCityOpen(!isCityOpen)}>
              <span className={styles.city}>{selectedCity}</span>
              <span className={styles.arrow}>▼</span>
            </div>
            {isCityOpen && (
              <div className={styles.cityDropdown}>
                {cities.map(city => (
                  <div key={city} className={styles.cityOption} onClick={() => { setSelectedCity(city); setIsCityOpen(false); }}>
                    {city}
                  </div>
                ))}
              </div>
            )}
          </div>
          <a href="tel:88009503398" className={styles.phone}>8 800 950-33-98</a>
          {user ? (
            <div className={styles.userBlock}>
              <span className={styles.userName}>
                <img src={userlogo} alt="" /> {user.name}
              </span>
              <button onClick={handleLogout} className={styles.logoutBtn}>Выйти</button>
            </div>
          ) : (
            <Link to="/auth" className={styles.loginBtnLink}>
              <img src={userlogo} alt="" />  Войти
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header