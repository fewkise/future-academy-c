import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../../components/header/header';
import CourseHeroSection from './course-hero-section/course-hero-section';
import CourseGoalsSection from './course-goals-section/course-goals-section';
import CourseAboutSection from './course-about-section/course-about-section';
import CourseBenefitsSection from './course-benefit-section/course-benefit-section';
import CourseProgramSection from './course-program-section/course-program-section';
import CourseTeachersSection from './course-teachers-section/course-teachers-section';
import CourseFaqSection from './course-faq-section/course-faq-section';
import styles from './course-detail-page.module.css';
import Footer from '../../components/footer/footer';

const CourseDetailPage = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`http://localhost:5000/api/courses/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Курс не найден');
        return res.json();
      })
      .then((data) => {
        setCourse(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className={styles.centeredState}>Загрузка страницы курса...</div>;
  if (!course) return <div className={styles.centeredState}>Курс не найден.</div>;

  return (
    <div className={styles.pageLayout}>
      <Header variant="light" />
      <main>
        <CourseHeroSection course={course} />
        <CourseGoalsSection course={course} />
        <CourseAboutSection course={course} />
        <CourseBenefitsSection course={course} />
        <CourseProgramSection course={course} />
        <CourseTeachersSection teachers={course.teachers || []} />
        <CourseFaqSection faqs={course.faqs || []} />
      </main>
      <Footer/>
    </div>
  );
};

export default CourseDetailPage;