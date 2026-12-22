import React from 'react'
import Navbar from './Navbar'
import DoctorCard from './DoctorCard'
import Patient from './Patient'
import AddDocter from './AddDoctor'
import Doctors from './Doctors'
export default function App() {
  return (
    <div>
      <Navbar/>
      {/* <DoctorCard name='ram' age='22' gender='male' specialization='heart'/>
      <DoctorCard name=''sam age='34' gender='male' specialization='kidney'/>
      <DoctorCard name='Aswin' age='25' gender='male' specialization='general'/> */}
      {/* <Patients/> */}
      {/* <AddDocter/> */}
      
      <Patient />
      {/* <DoctorsLogic/> */}
      {/* <Doctors/> */}
    </div>
  )
}
