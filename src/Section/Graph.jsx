import React from 'react'
import {LineChartData} from '../Constant/Patient.jsx'
import {options} from '../Constant/Patient.jsx'
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend,PointElement, LinearScale, CategoryScale, Title } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend,CategoryScale,LinearScale,PointElement,Title,Tooltip);
const Graph = () => {
  const options={};
  const data={};
  return (
    <>
     {/* < Line options={options} data={LineChartData}/> */}
    </>
    
  )
}

export default Graph