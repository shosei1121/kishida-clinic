import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import BookingButton from './components/BookingButton'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Clinic from './pages/Clinic'
import Medical from './pages/Medical'
import Endoscopy from './pages/Endoscopy'
import Fever from './pages/Fever'
import Vaccination from './pages/Vaccination'
import Online from './pages/Online'
import Access from './pages/Access'
import Cooperation from './pages/Cooperation'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clinic" element={<Clinic />} />
          <Route path="/medical" element={<Medical />} />
          <Route path="/endoscopy" element={<Endoscopy />} />
          <Route path="/fever" element={<Fever />} />
          <Route path="/vaccination" element={<Vaccination />} />
          <Route path="/online" element={<Online />} />
          <Route path="/access" element={<Access />} />
          <Route path="/cooperation" element={<Cooperation />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BookingButton />
    </>
  )
}
