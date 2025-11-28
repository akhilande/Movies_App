import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

import React from 'react'



export default function AddMovie() {
    const [movie,setMovie] = useState({title:"",lead:"",director:"",year:""})
    const navigate = useNavigate()

    const stateHandler = (e)=>{
        setMovie({...movie,[e.target.name]:e.target.value})
    }

    const submitHandler = async(e)=>{
        e.preventDefault()
        await axios.post("http://localhost:3001/movies/add",movie)
        alert("Movie Added Successfully")
        setMovie({title:"",lead:"",director:"",year:""})
    }
  return (
    <div>
        <form onSubmit={submitHandler}>
            <h1>Add Movie</h1>
            <input name="title" value={movie.title} type="text" onChange={stateHandler} placeholder='Title' className='form-control mb-2'/>
            <input name="lead" value={movie.lead} type="text" onChange={stateHandler} placeholder='Lead' className='form-control mb-2'/>
            <input name="director" value={movie.director} type="text" onChange={stateHandler} placeholder='Director' className='form-control mb-2'/>
            <input name="year" value = {movie.year} type="number" onChange={stateHandler} placeholder='Year' className='form-control mb-2'/>
            <button  className='btn btn-primary mb-2'>Add Movie</button>
            <button type="button" onClick={()=>navigate("/list")} className='btn btn-success'>List Movies</button>
        </form>
    </div>
  )
}
