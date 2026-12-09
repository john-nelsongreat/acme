import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import NotFoundPage from './pages/NotFoundPage'
import JournalPage from './pages/JournalPage'
import JournalPostPage from './pages/JournalPostPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import InfoPage from './pages/InfoPage'
import ScrollToTop from './components/ScrollToTop'
import Toaster from './components/Toaster'
import VersionSwitch from './components/VersionSwitch'

export default function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

  return (
    <BrowserRouter basename={basename || undefined}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:slug" element={<JournalPostPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/shipping" element={<InfoPage page="shipping" />} />
        <Route path="/returns" element={<InfoPage page="returns" />} />
        <Route path="/repairs" element={<InfoPage page="repairs" />} />
        <Route path="/faq" element={<InfoPage page="faq" />} />
        <Route path="/careers" element={<InfoPage page="careers" />} />
        <Route path="/privacy" element={<InfoPage page="privacy" />} />
        <Route path="/terms" element={<InfoPage page="terms" />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toaster />
      <VersionSwitch />
    </BrowserRouter>
  )
}
