import React from 'react'
import '../Css/Chart.css'
import {healthData} from "../Constant/Patient.jsx"
// import Graph from '../Section/Graph.jsx'
import LineChart from '../Section/LineChart.jsx'
import { PiDotOutlineFill } from "react-icons/pi";
import { FaArrowUp } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa";
const Chart = () => {
  
  return (
      <div className="diag-head">
        <div className="chart-head">
          <h1 style={{fontSize:"16px",fontStyle:"bold",marginLeft:"35px",fontWeight:"600"}}>Dignosis History</h1>
        </div>
      <div className="graph-head">
        <div className="graph-display">
        {/* <Graph/> */}
        
      
          <LineChart  />
        
       
        </div>
        <div className="graph-analysis" style={{marginLeft:"60px"}}>
          <p><PiDotOutlineFill style={{color:"#E66FD3"}} /> Systolic</p>
          <p ><b>150</b></p>
          <p style={{fontSize:"8px"}}><FaArrowUp /> Higher Than Average</p>
          <hr />
          <p><PiDotOutlineFill style={{color:"#8C6FE6"}}/> Diastolic</p>
          <p ><b>78</b></p>
          <p style={{fontSize:"8px"}}> <FaArrowDown /> Lower Than Average</p>
        </div>
      </div>

      <div className="patient-detail">
        <div className="patient-box">
          {
            healthData.map((item)=>(
              <>
               <div className="rec" key={Math.random()*10} style={{ backgroundColor: item.bgColor}}>
                 <img src={item.icon} alt={item.title} style={{width:"52px"}} />
                <p>{item.title}</p>
                <p style={{fontWeight:"900",fontSize:"18px"}}>{item.value}</p>
                <span style={{fontSize:"12px"}}>{item.status}</span>

               </div>
              </>
            ))
          }
        </div>
      </div>
      </div>
    
  )
}

export default Chart