import React from "react"
import { Routes, Route } from "react-router"
import Homepage from "./pages/Homepage"
import Createpage from "./pages/Createpage"
import NoteDetail from "./pages/NoteDetail"
import { Toaster } from "react-hot-toast"

const App = () => {
  return (
    <div data-theme="coffee" className="h-screen overflow-hidden bg-[#0f0f0f] p-[2px]">
      
      <div className="h-screen bg-gradient-to-br  from-red-600 via-red-500/20 to-transparent rounded-xl
        p-[2px]">
        
        <div className="h-screen bg-base-100 rounded-xl overflow-auto">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/create" element={<Createpage />} />
            <Route path="/note/:id" element={<NoteDetail />} />
          </Routes>
        </div>

      </div>
    </div>
  )
}

export default App
