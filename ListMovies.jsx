import axios from "axios";
import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";

import React from 'react'

export default function ListMovies() {
    const navigate=useNavigate()

    const [listMovies,setMovieList] = useState([])

    useEffect(()=>{
        axios.get("http://localhost:3001/movies/list").then((res)=>setMovieList(res.data))
    },[])


  return (
    <div>
        <h2>Movie List</h2>
        <table className="table table-bordered">
            <thead>
                <td>TITLE</td>
                <td>ACTOR</td>
                <td>DIRECTOR</td>
                <td>YEAR</td>
            </thead>
            <tbody>
                {listMovies.map((m,i)=>(
                    <tr key={i}>
                        <td>{m.title}</td>
                        <td>{m.lead}</td>
                        <td>{m.director}</td>
                        <td>{m.year}</td>
                    </tr>
                ))}
            </tbody>
        </table>

        <button type="button" onClick={()=>navigate("/")} className="btn btn-primary">Add Movies</button>
    </div>
  )
}
