import React, { useState, useEffect } from 'react';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import HelpWithChoice from '../../components/help-with-choice/help-with-choice';
import styles from './vacancies-page.module.css';

const VacanciesPage = () => {
  const [data, setData] = useState({ categories: [], vacancies: [] });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/vacancies-page')
      .then(res => res.json())
      .then(resData => {
        setData(resData);
        setLoading(false);
      })
      .catch(err => console.error('Error loading vacancies:', err));
  }, []);

  const toggleVacancy = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredVacancies = selectedCategory === 'all' 
    ? data.vacancies 
    : data.vacancies.filter(v => v.category_id === parseInt(selectedCategory));

  if (loading) return <div className={styles.loader}>Загрузка списка вакансий...</div>;

  return (
    <div className={styles.pageWrapper}>
      <Header />
      
      <div className={styles.mainContainer}>
        <div className={styles.breadcrumbs}>Главная → Вакансии</div>
        <h1 className={styles.mainTitle}>Вакансии</h1>
        <p className={styles.subtitle}>Станьте частью команды ХОД Future Academy</p>

        <div className={styles.tagsContainer}>
          <button 
            className={`${styles.tagButton} ${selectedCategory === 'all' ? styles.activeTag : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            Все направления
          </button>
          {data.categories.map(cat => (
            <button
              key={cat.id}
              className={`${styles.tagButton} ${selectedCategory === String(cat.id) ? styles.activeTag : ''}`}
              onClick={() => setSelectedCategory(String(cat.id))}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className={styles.accordionList}>
          {filteredVacancies.length === 0 ? (
            <p className={styles.emptyText}>В данном направлении сейчас нет открытых вакансий.</p>
          ) : (
            filteredVacancies.map(v => {
              const isExpanded = expandedId === v.id;
              return (
                <div 
                  key={v.id} 
                  className={`${styles.vacancyItem} ${isExpanded ? styles.itemExpanded : ''}`}
                >
                  <div className={styles.vacancyHeader} onClick={() => toggleVacancy(v.id)}>
                    <h3 className={styles.vacancyTitle}>{v.title}</h3>
                    <div className={styles.headerRight}>
                      <span className={styles.cityText}>{v.city}</span>
                      <span className={styles.toggleIcon}>{isExpanded ? '✕' : '＋'}</span>
                    </div>
                  </div>
                  {isExpanded && (
                    <div className={styles.vacancyBody}>
                      {v.greeting_text && <p className={styles.greeting}>{v.greeting_text}</p>}

                      {v.tasks && v.tasks.length > 0 && (
                        <div className={styles.contentBlock}>
                          <h4>Что нужно будет делать?</h4>
                          <ul>
                            {v.tasks.map((task, i) => <li key={i}>{task}</li>)}
                          </ul>
                        </div>
                      )}

                      {v.requirements && v.requirements.length > 0 && (
                        <div className={styles.contentBlock}>
                          <h4>Что мы хотим в тебе видеть?</h4>
                          <ul>
                            {v.requirements.map((req, i) => <li key={i}>{req}</li>)}
                          </ul>
                        </div>
                      )}

                      {v.conditions && v.conditions.length > 0 && (
                        <div className={styles.contentBlock}>
                          <h4>Тебе точно понравится в GeekBrains, потому что у нас:</h4>
                          <ul>
                            {v.conditions.map((cond, i) => <li key={i}>{cond}</li>)}
                          </ul>
                        </div>
                      )}

                      {v.footer_text && <p className={styles.footerText}>{v.footer_text}</p>}

                      <button className={styles.applyButton}>Откликнуться</button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <HelpWithChoice 
        content={{
          bubble_title: 'Спросить о трудоустройстве',
          bubble_desc: 'Оставьте заявку и наши специалисты свяжутся с вами, ответят на все вопросы и зарегистрируют вас на обучение'
        }} 
      />

      <Footer />
    </div>
  );
};

export default VacanciesPage;