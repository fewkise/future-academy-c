import React, { useState, useEffect } from 'react'
import Header from '../../components/header/header'
import Footer from '../../components/footer/footer'
import HelpWithChoice from '../../components/help-with-choice/help-with-choice'
import MainPageSection1 from './main-page-section-1/main-page-section-1'
import MainPageSection2 from './main-page-section-2/main-page-section-2'
import MainPageSection3 from './main-page-section-3/main-page-section-3'

const MainPage = () => {
  const [dbContent, setDbContent] = useState({})

  useEffect(() => {
    fetch('http://localhost:5000/api/content')
      .then(res => res.json())
      .then(data => setDbContent(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <>
      <Header />
      <main>
        <MainPageSection1 content={dbContent} />
        <MainPageSection2 content={dbContent} />
        <MainPageSection3 content={dbContent} />
        <HelpWithChoice content={dbContent} />
      </main>
      <Footer />
    </>
  )
}

export default MainPage