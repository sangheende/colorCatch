import { Routes, Route} from 'react-router-dom'
import { useState } from 'react'

import Home from './assets/pages/Home'
import Game from './assets/pages/Game'
import Result from './assets/pages/Result'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catch" element={<Game />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </>
  )
}

export default App
