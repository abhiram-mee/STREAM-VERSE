import React from 'react'
import './App.css'
import { Actions,orginals,comedymovies ,Horrormovies,Romancemovies} from './url'
import Navbar from './components/NavBar/Navbar'
import Banner from './components/Banner/Banner'
import Rowpost from './components/Rowpost/Rowpost'

function App() {
  return (
    <div className="app">
      <Navbar/>
      <Banner/>
      <Rowpost url={orginals} title='Netflix Orginals'/>
      <Rowpost url={Actions} title='Action' isSmall/>
       <Rowpost url ={comedymovies} title='Comedy' isSmall/> 
       <Rowpost url ={Horrormovies} title='Horror' isSmall/>
       <Rowpost url ={Romancemovies} title='Romance' isSmall/>
           
    </div>
  )
}

export default App