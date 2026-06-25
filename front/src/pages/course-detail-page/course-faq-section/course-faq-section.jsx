import React, { useState } from 'react';
import styles from './course-faq-section.module.css';

const CourseFaqSection = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(0); 

  if (!faqs || faqs.length === 0) return null;

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <h2 className={styles.mainTitle}>Найдите ответ на свой вопрос</h2>
        
        <div className={styles.accordionContainer}>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={item.id} 
                className={`${styles.faqWrapper} ${isOpen ? styles.wrapperOpen : ''}`}
              >
                <button 
                  className={styles.faqHeader} 
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.questionText}>{item.question}</span>
                  <span className={styles.iconIndicator}>{isOpen ? '✕' : '+'}</span>
                </button>
                
                <div className={`${styles.faqBody} ${isOpen ? styles.bodyVisible : ''}`}>
                  <p className={styles.answerText}>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CourseFaqSection;