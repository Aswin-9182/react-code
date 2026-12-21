import axios from 'axios'
import React, { useEffect, useState } from 'react'

export default function Doctors() {
    const [data,setData]=useState([])
    function fname(){
        axios.get('https://doc-back1.onrender.com/doctors')
        .then((res)=>{
            console.log(res.data);
            setData(res.data);
        })
    }
    useEffect(()=>{fname()},[])
  return (
    <div className='container mt-3'>
        <h3>Doctors Details</h3>
        <div className='row row-cols-1 row-cols-lg-4 g-3   '>
            {
                data.length==0 ? ( <p>No data</p>) : 
                (
                    data.map((i)=>
                        <div className='col '>
                            <div className="card p-3" key={i.id}>
                                <p>Name:{i.name}</p>
                                <p>Gender:{i.gender}</p>
                                <p>Specialization:{i.specialization}</p>
                            </div>
                        </div>
                ))
            }
        </div>
    </div>
  )
}
