import{Routes,Route} from 'react-router-dom'
import './App.css'
import AddMovie from './pages/AddMovie'
import ListMovies from './pages/ListMovies'

function App() {
 

  return (
    <>
      <Routes>
        <Route path="/" element={<AddMovie/>}/>
        <Route path="/list" element={<ListMovies/>}/>
      </Routes>
  
    </>
  )
}

export default App
