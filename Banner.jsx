import React, { useEffect} from 'react'
import './Banner.css'
import {API_KEY,imageUrl } from '../../constants/constants'
import axios from '../../axios'
import { useState } from 'react'

function Banner() {
  const[movie,setMovie]= useState()
   useEffect(()=>{
     axios.get(`/trending/all/week?api_key=${API_KEY}&language=en-US`).then((Response)=>{
      console.log(Response.data.results[3])
      setMovie(Response.data.results[3])
     })
   },[])
  return (
    
    <div
    style={{backgroundImage:`url(${movie?.backdrop_path ? imageUrl + movie.backdrop_path : ""})`}} className='banner'>
      <div className='content'>
        <h1 className='title'> {movie?.title || movie?.name}</h1>
        <div className='banner-buttons'>
          <button className='button'> play</button>
          <button className='button'> My list</button>
        </div>
        <h1 className='description'>{movie?.overview || ""}</h1>
      </div>
      <div className="fade-bottom"></div>
    </div>
  )
}

export default Banner
