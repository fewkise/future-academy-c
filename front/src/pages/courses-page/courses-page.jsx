import React from 'react'
import Header from '../../components/header/header'
import Footer from '../../components/footer/footer'
import CoursesPageSection1 from './courses-page-section-1/courses-page-section-1'
import styles from './courses-page.module.css'

const CoursesPage = () => {
  return (
    <div className={styles.pageWrapper}>
      <Header variant="dark" />
      <main className={styles.mainContent}>
        <CoursesPageSection1 />
      </main>
      <Footer />
    </div>
  )
}

export default CoursesPage