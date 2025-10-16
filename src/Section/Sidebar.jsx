import React from 'react'
import "../Css/Sidebar.css"
import {patients} from "../Constant/Patient.jsx"
import { IoSearchOutline } from "react-icons/io5";
const Sidebar = () => {
  return (
      <div className="overrall-side">
  
   <div className="sidebar-head">
      <span style={{fontWeight:"700",marginLeft:"12px"}}>Patients</span>
      <IoSearchOutline style={{marginLeft:"160px",cursor:'pointer'}} />
   </div>
      <div className="sidebar-body">
       {
        patients.map((patient)=>(
           <div  key={patient.id}
            className={`infobox ${
              patient.selected ? "selected" : ""
            }`}>
          <div className="info-img">
            <img src={patient.image} alt={patient.name} style={{width:"30px", height:"30px"}} />
          </div>
          <div className="info-detail">
            <h5 style={{margin:"0px", fontSize:"10px"}}>{patient.name}</h5>
            <span style={{fontSize:"9px"}}>{patient.gender}, {patient.age}</span>
          </div>
          <span className="options">⋯</span>
        </div>
        ))
       }
      </div>
      </div>
  )
}

export default Sidebar

