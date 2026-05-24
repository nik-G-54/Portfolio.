import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'

function Stub({ title }: { title: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center text-white font-syne text-3xl">
      {title} — coming soon
    </div>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-db-black">
      <div className="relative z-10 w-full h-full">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Stub title="Log In" />} />
          <Route path="/signup" element={<Stub title="Sign Up" />} />
        </Routes>
      </div>
    </div>
  )
}
