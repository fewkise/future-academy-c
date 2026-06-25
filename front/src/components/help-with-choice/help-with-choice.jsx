import React, { useState } from 'react';
import styles from './help-with-choice.module.css';

const HelpWithChoice = ({ content = {} }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [submitted, setSubmitted] = useState(false);

  const title = content?.bubble_title || 'Помочь с выбором?';
  const description = content?.bubble_desc || 'Оставьте заявку и наши специалисты свяжутся с вами, ответят на все вопросы и подберут подходящий вариант обучения.';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', email: '' });
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        
        <div className={styles.owlBlock}>
          <div className={styles.owlImgContainer}>
            <img 
              src="http://localhost:5000/uploads/owl.png" 
              alt="Owl" 
              className={styles.owlImg} 
            />
          </div>
          
          <div className={styles.bubble}>
            <div className={styles.bubbleTail}></div>
            
            <div className={styles.bubbleContent}>
              <h3 className={styles.bubbleTitle}>{title}</h3>
              <p className={styles.bubbleText}>{description}</p>
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className={styles.form}>
          {submitted ? (
            <p className={styles.success}>Заявка успешно отправлена!</p>
          ) : (
            <>
              <input 
                type="text" 
                placeholder="Ваше имя" 
                required 
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })} 
                className={styles.inputFull}
              />
              
              <div className={styles.formRow}>
                <input 
                  type="tel" 
                  placeholder="Ваш телефон" 
                  required 
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })} 
                  className={styles.inputHalf}
                />
                <input 
                  type="email" 
                  placeholder="Ваш e-mail" 
                  required 
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })} 
                  className={styles.inputHalf}
                />
              </div>

              <div className={styles.formFooter}>
                <p className={styles.agreement}>
                  Нажимая на кнопку, я соглашаюсь на обработку персональных данных и с правилами пользования Платформой
                </p>
                <button type="submit" className={styles.submitBtn}>Отправить</button>
              </div>
            </>
          )}
        </form>

      </div>
    </div>
  );
};

export default HelpWithChoice;