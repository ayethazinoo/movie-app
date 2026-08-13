// import {Alert} from 'flowbite-react';


import { Route, Routes } from 'react-router'
import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import Details from './components/Details'
import NotFoundPage from './components/NotFoundPage'

function App() {

  return (
    <div className="">
      <Header/>


      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/movies/detail/:id' element={<Details/>}/>

        <Route path='*' element={<NotFoundPage/>}/>
      </Routes>

    </div>
  )
}

export default App
