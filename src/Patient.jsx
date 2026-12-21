import React, { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react';

export default function Patient() {
    const [data,setData]=useState([])
    const [search,setSearch]=useState("")
    function getData(){
       axios.get("https://doc-back1.onrender.com/patients")
      .then((res)=>{
        console.log(res.data);
        setData(res.data);
      })

    }
   useEffect(()=>{getData()},[])

   const filteredPatients=data.filter((i)=>{
    return i.name.toLowerCase().match(search.toLowerCase())
   })
  return (
    <div className='container mt-3'>
        <div className='row my-3'>
            <div className='col-12 col-md-5'>
                <input type="text" placeholder='Enter the patient' className='form-control' onChange={(e)=>setSearch(e.target.value)} />
            </div>
        </div>
       <div className='row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3'>
        {
            filteredPatients.length==0 ? ( <p>Data Not Found</p> 
            ) : (
                filteredPatients.map((i)=>(
                    <div className='col' key={i.id}>
                        <div className='card p-3'>
                            <p>Name: {i.name}</p>
                            <p>Age: {i.age}</p>
                            <p>Gender: {i.gender}</p>
                            <p>Alloted Doctor: {i.doctor.name}</p>
                        </div>
                    </div>
                )
            ))
        }
       </div>
    </div>
    
  )
}

