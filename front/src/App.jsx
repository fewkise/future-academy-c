import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainPage from './pages/main-page/main-page'
import CoursesPage from './pages/courses-page/courses-page'
import CourseDetailPage from './pages/course-detail-page/course-detail-page'
import './App.css'
import AllEventsPage from './pages/all-events-page/all-events-page'
import EventPage from './pages/event-page/event-page'
import AllNewsPage from './pages/all-news-page/all-news-page'
import NewsDetailPage from './pages/news-detail-page/news-detail-page'
import AboutPage from './pages/about-page/about-page'
import CareerPage from './pages/career-page/career-page'
import VacanciesPage from './pages/vacancies-page/vacancies-page'
import AuthPage from './pages/auth-page/auth-page' 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/course/:id" element={<CourseDetailPage />} />
        <Route path="/events/:id" element={<EventPage />} />
        <Route path="/events" element={<AllEventsPage />} />
        <Route path="/news" element={<AllNewsPage />} />
        <Route path="/news/:id" element={<NewsDetailPage />} />
        <Route path="/about-academy" element={<AboutPage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/vacancies" element={<VacanciesPage />} />
        <Route path="/auth" element={<AuthPage />} /> 
      </Routes>
    </BrowserRouter>
  )
}

export default App