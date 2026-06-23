import {Route,Routes} from 'react-router-dom'
import Nav from './components/Nav'
import Contact from './components/Contact'
import Home from './components/Home'

const App = () => {
  return (
    <>
  
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/Nav' element={<Nav />}/>
      <Route path='/contact' element={<Contact />}/>
      
    </Routes>
      
    </>
  )
}

export default App