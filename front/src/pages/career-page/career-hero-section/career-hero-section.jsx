import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './career-hero-section.module.css';

const CareerHeroSection = ({ stats }) => {
  const navigate = useNavigate(); 

  const handleNavigateToVacancies = () => {
    navigate('/vacancies');
  };

  return (
    <section className={styles.section}>
      <div className={styles.blueBanner}>
        <img src="http://localhost:5000/uploads/bg-lines-left.svg" alt="" className={styles.bgLinesLeft} />
        <img src="http://localhost:5000/uploads/bg-lines-right.svg" alt="" className={styles.bgLinesRight} />
        <img src="http://localhost:5000/uploads/contour-cross-big.svg" alt="" className={styles.contourCrossBig} />
        <img src="http://localhost:5000/uploads/contour-cross-small.svg" alt="" className={styles.contourCrossSmall} />
        <img src="http://localhost:5000/uploads/contour-circle.svg" alt="" className={styles.contourCircle} />
        <img src="http://localhost:5000/uploads/contour-triangle.svg" alt="" className={styles.contourTriangle} />

        <div className={styles.container}>
          <div className={styles.leftCol}>
            <h1 className={styles.title}>Поможем построить карьеру</h1>
            <p className={styles.subtitle}>Карьерный центр ХОД Future Academy</p>
            <button className={styles.heroBtn} onClick={handleNavigateToVacancies}>
              Задать вопрос о трудоустройстве
            </button>
          </div>
          <div className={styles.rightCol}>
            <div className={styles.maskedImagesGrid}>
              <img src="http://localhost:5000/uploads/Mask Group (42).png" alt="Student 1" className={styles.maskCross} />
              <img src="http://localhost:5000/uploads/Mask Group (41).png" alt="Student 2" className={styles.maskCircle} />
              <img src="http://localhost:5000/uploads/Mask Group (43).png" alt="Student 3" className={styles.maskTriangle} />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.infoBlock}>
        <div className={styles.owlLayoutRow}>
          
          <div className={styles.owlWidget}>
            
            <div className={styles.owlImgContainer}>
              <img 
                src="http://localhost:5000/uploads/owl.png" 
                alt="Owl helper" 
                className={styles.owlImage} 
              />
            </div>
            <div className={styles.speechBubble}>
              С нами вы найдёте работу о которой мечтали
            </div>
          </div>

          <div className={styles.headersGrid}>
            <div className={styles.headerItem}>
              <img src="http://localhost:5000/uploads/Vector (47).png" alt="✕" className={styles.gridIcon} />
              <h4>Заголовок</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus. Cras condimentum, ligula eget</p>
            </div>
            <div className={styles.headerItem}>
              <img src="http://localhost:5000/uploads/Vector (48).png" alt="●" className={styles.gridIcon} />
              <h4>Заголовок</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus. Cras condimentum, ligula eget</p>
            </div>
            <div className={styles.headerItem}>
              <img src="http://localhost:5000/uploads/Vector (49).png" alt="▲" className={styles.gridIcon} />
              <h4>Заголовок</h4>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce mi elit, egestas ut feugiat id, laoreet volutpat risus. Cras condimentum, ligula eget</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CareerHeroSection;