import React from 'react'
import Sidebar from '../Section/Sidebar.jsx'
import Chart from '../Section/Chart.jsx'
import Profilecard from '../Section/Profilecard.jsx'
import '../Css/Dashboard.css'
const Dashboard = () => {
  return (
    <div className='dashboard-head'>
      <div className="patient-sidebar">
        <Sidebar/>
      </div>
      <div className="chart">
        <Chart/>
      </div>
      <div className="profilecard-head">
        <Profilecard/>
      </div>
    </div>
  )
}

export default Dashboard