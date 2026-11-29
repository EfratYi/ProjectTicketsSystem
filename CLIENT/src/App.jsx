import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import TicketsPage from './pages/TicketsPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Navigate to="/Tickets"/>} />
          <Route path="/Tickets" element={<><h1>מערכת ניהול קריאות שירות</h1> <TicketsPage/></>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App