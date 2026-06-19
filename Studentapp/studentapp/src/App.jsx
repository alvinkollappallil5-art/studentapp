import { Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import View from './components/View'
import Add from './components/Add'
import Edit from './components/Edit'

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/v" element={<View />} />
        <Route path="/add" element={<Add />} />
        <Route path="/edit/:id" element={<Edit />} />
       
      </Routes>
    </>
  )
}

export default App