import React,{useEffect,useState} from 'react'
import './Rowpost.css'
import YouTube from 'react-youtube'
import {imageUrl,API_KEY}from '../../constants/constants'
import axios from '../../axios'

function Rowpost(props) {
  const [movies , setMovies] = useState([])
  const [urlid , seturlid] = useState('')
  useEffect(()=>{
    axios.get(props.url).then(Response =>{
      console.log(Response.data)
      setMovies(Response.data.results)
    })

  },[])
  const opts = {
      height: '390',
      width: '100%',
      playerVars: {
        // https://developers.google.com/youtube/player_parameters
        autoplay: 1,
      },
    };
   const  handlemovies=(id) =>{
    console.log(id)
    axios.get(`/movie/${id}/videos?api_key=${API_KEY}&language=en-US`).then(Response =>{
     if(Response.data.results.length!==0){
      seturlid(Response.data.results[0].key)
     }else{
      console.log('empty array')
     }
      
    })

   }
  return (
    <div className='row'>
        <h1>{props.title}</h1>
        <div className="posters">{
          movies.map((obj)=>
           
            <img onClick={()=>handlemovies(obj.id)} className={ props.isSmall ?  "smallposter" :'poster'} alt='poster' src={`${imageUrl + obj.backdrop_path}`}/>

          )}
            
            </div>
      {urlid && <YouTube opts={opts} videoId={urlid} />}
    </div>
  )
}

export default Rowpost
