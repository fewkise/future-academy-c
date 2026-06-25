import React from 'react';
import styles from './course-program-section.module.css';

const CourseProgramSection = ({ course }) => {
  const formattedPrice = new Intl.NumberFormat('ru-RU').format(course.price || 4350);

  const galleryImages = [
    'gallery1.png',
    'gallery2.png',
    'gallery3.png',
    'gallery4.png',
    'gallery5.png',
    'gallery6.png',
  ];

  return (
    <section className={styles.program}>
      <div className={styles.container}>
        {
}
        <h2 className={styles.sectTitle}>Chess academy для школьников</h2>
        <p className={styles.sectSubtitle}>
          Обеспечиваем индивидуальный подход к учащимся. В основе процесса обучения — тесное 
          и открытое взаимодействие педагога и ученика. Обучение проходит по программе, созданной GM.
        </p>

        {
}
        <div className={styles.galleryWrapper}>
          <div className={styles.galleryContainer}>
            {galleryImages.map((imgName, idx) => (
              <img 
                key={idx}
                src={`http://localhost:5000/uploads/${imgName}`} 
                alt={`Галерея академии ${idx + 1}`} 
                className={styles.galleryImg} 
              />
            ))}
          </div>
        </div>

        {
}
        <div className={styles.mainLayout}>
          
          {
}
          <div className={styles.textSide}>
            <h3 className={styles.boxTitle}>Содержание курса</h3>
            <p className={styles.description}>
              {course.program_content || 
                'Программа включает в себя изучение истории возникновения игры в шахматы, современные тенденции игры в онлайн-шахматы, знакомство со знаменитыми шахматистами прошлого и настоящего. Дети знакомятся с фигурами и правилами игры, узнают основные понятия, отрабатывая все в игровой практике. Дебют, миттельшпиль, эндшпиль, стратегия и тактика игры, особенности позиции – все это включено в первый год обучения, а пятилетний курс предполагает обучение ребенка до уровня КМС.'}
            </p>
            
            {
}
            <div className={styles.specsGrid}>
              <div className={styles.specItem}>
                <span className={styles.specLabel}>Срок обучения:</span>
                <span className={styles.specValue}>{course.duration || '5 лет'}</span>
                <div className={`${styles.lineDecoration} ${styles.orangeLine}`}></div>
              </div>
              <div className={styles.specItem}>
                <span className={styles.specLabel}>Режим занятий:</span>
                <span className={styles.specValue}>{course.schedule_info || '2 раза в неделю по 2 академических часа'}</span>
                <div className={`${styles.lineDecoration} ${styles.blueLine}`}></div>
              </div>
            </div>

            {
}
            <div className={styles.actionRow}>
              <div className={styles.priceTag}>
                от <span>{formattedPrice} ₽</span> в месяц
              </div>
              <button className={styles.submitBtn}>Записаться на курс</button>
            </div>
          </div>

          {
}
          <div className={styles.decorSide}>
            
            {
}
            <div className={styles.shapesContainer}>
              <img src="http://localhost:5000/uploads/Group (16).png" alt="ладья" className={styles.shapeRook} />
              <img src="http://localhost:5000/uploads/Group (17).png" alt="пешка" className={styles.shapePawn} />
              <img src="http://localhost:5000/uploads/Group (9).png" alt="конь" className={styles.shapeKnight} />
              <img src="http://localhost:5000/uploads/Group (18).png" alt="ферзь" className={styles.shapeQueen} />
            </div>

            {
}
            <div className={styles.owlWrapper}>
              <div className={styles.speechBubble}>
                1 занятие бесплатное
              </div>
              <img 
                src="http://localhost:5000/uploads/owl.png" 
                alt="Академическая сова" 
                className={styles.owlImg} 
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default CourseProgramSection;