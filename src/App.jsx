import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Navbar from './Navbar'
function App (){
  return(
    <div>
      <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
      <Route path='/' element={<Home></Home>}></Route> {/* Ruta principal "/" que muestra el componente Home */}
      <Route path='/home' element={<Home></Home>}></Route> {/* Ruta "/home" que también muestra Home */}
      <Route path='/about' element={<About></About>}></Route> {/* Ruta "/about" que muestra el componente About */}
      <Route path='/contc' element={<Contact></Contact>}></Route> {/* Ruta "/contact" que muestra el componente Contact */}
      </Routes>
      </BrowserRouter>
    </div>
  )
}
// Exporta el componente para usarlo en otras partes
export default App
