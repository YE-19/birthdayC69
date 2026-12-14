import { BrowserRouter, Route, Routes } from 'react-router-dom'
import GiftPage from '@/pages/GiftPage'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GiftPage defaultId="ahmed" />} />
        <Route path="/gift/:id" element={<GiftPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
