import React, { useState } from 'react';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './auth-page.module.css';

const AuthPage = () => {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const url = isLoginTab ? 'http://localhost:5000/api/auth/login' : 'http://localhost:5000/api/auth/register';
    const bodyData = isLoginTab 
      ? { email: formData.email, password: formData.password }
      : { name: formData.name, email: formData.email, password: formData.password };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Что-то пошло не так');
        return;
      }

      if (isLoginTab) {
        localStorage.setItem('user', JSON.stringify(data));
        window.location.href = '/';
      } else {
        setMessage('Регистрация успешна! Теперь вы можете войти.');
        setIsLoginTab(true);
        setFormData({ name: '', email: '', password: '' });
      }
    } catch (err) {
      setError('Не удалось связаться с сервером');
    }
  };

  return (
    <>
      <Header variant="light" />
      
      <div className={styles.wrapper}>
        <div className={styles.authContainer}>
          
          <div className={styles.tabsHeader}>
            <button 
              type="button" 
              className={`${styles.tabBtn} ${isLoginTab ? styles.activeTabLogin : ''}`}
              onClick={() => { setIsLoginTab(true); setError(''); setMessage(''); }}
            >
              Вход
            </button>
            <button 
              type="button" 
              className={`${styles.tabBtn} ${!isLoginTab ? styles.activeTabRegister : ''}`}
              onClick={() => { setIsLoginTab(false); setError(''); setMessage(''); }}
            >
              Регистрация
            </button>
          </div>

          <div className={styles.mainContent}>
            <div className={styles.owlBlock}>
              <div className={styles.owlImgContainer}>
                <img src="http://localhost:5000/uploads/owl.png" alt="Owl" className={styles.owlImg} />
              </div>
              
              <div className={styles.bubble}>
                <div className={styles.bubbleTail}></div>
                <div className={styles.bubbleContent}>
                  <p className={styles.bubbleText}>
                    {isLoginTab 
                      ? 'Войдите в систему или зарегистрируйтесь, если у вас ещё нет аккаунта' 
                      : 'Заполните поля, чтобы получить доступ к личному кабинету и курсам!'}
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.formBlock}>
              <form onSubmit={handleSubmit} className={styles.form}>
                {error && <p className={styles.errorText}>{error}</p>}
                {message && <p className={styles.successText}>{message}</p>}

                {!isLoginTab && (
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Ваше имя" 
                    required 
                    value={formData.name}
                    onChange={handleInputChange}
                    className={styles.inputField}
                  />
                )}
                
                <input 
                  type="email" 
                  name="email"
                  placeholder="Поле ввода e-mail" 
                  required 
                  value={formData.email}
                  onChange={handleInputChange}
                  className={styles.inputField}
                />
                
                <input 
                  type="password" 
                  name="password"
                  placeholder="Поле ввода пароля" 
                  required 
                  value={formData.password}
                  onChange={handleInputChange}
                  className={styles.inputField}
                />

                {isLoginTab && (
                  <div className={styles.socialSection}>
                    <p className={styles.socialTitle}>Войти с помощью соцсетей:</p>
                    <div className={styles.socialIcons}>
                      <img src="http://localhost:5000/uploads/vk.png" alt="VK" className={styles.iconImg} />
                      <img src="http://localhost:5000/uploads/instagram.png" alt="IG" className={styles.iconImg} />
                      <img src="http://localhost:5000/uploads/facebook.png" alt="FB" className={styles.iconImg} />
                      <img src="http://localhost:5000/uploads/youtube.png" alt="YT" className={styles.iconImg} />
                      <img src="http://localhost:5000/uploads/telegram.png" alt="TG" className={styles.iconImg} />
                    </div>
                  </div>
                )}

                <button type="submit" className={styles.submitBtn}>
                  {isLoginTab ? 'Войти' : 'Зарегистрироваться'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AuthPage;