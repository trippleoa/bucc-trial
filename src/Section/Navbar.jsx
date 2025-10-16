import React from 'react'
import Logo from '../assets/Logo.svg'
import '../Css/Navbar.css'
import { IoHomeOutline } from "react-icons/io5";
import { IoPeopleOutline } from "react-icons/io5";
import { RiCalendarScheduleLine } from "react-icons/ri";
import { FaRegMessage } from "react-icons/fa6";
import { IoMdCard } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import doctor from '../assets/doctor.png'
const Navbar = () => {
  return (
    <div className='nav-head'>
      <div className="logo">
        <img src={Logo} alt="" />
      </div>
      <div className="nav">
        <div className="over">
          <IoHomeOutline />
          <a href="#">overview</a>
        </div>
        <div className="over pant">
          <IoPeopleOutline />
          <a href="#">Patients</a>
        </div>
        <div className="over">
          <RiCalendarScheduleLine />
          <a href="#">Schedule</a>
        </div>
        <div className="over">
          <FaRegMessage />
          <a href="#">Message</a>
        </div>
        <div className="over">
         <IoMdCard />
          <a href="#">Transactions</a>
        </div>
      </div>
      <div className="bar">
          <div className="bar-image">
            <img src={doctor} alt="" />
          </div>
          <div className="bar-text">
            <span style={{}}><b>DR.Jose Simmion</b><br/></span>
            <span style={{fontSize:"10px"}}>General Practitional</span>
          </div>
          <div className="bar-icon">
            <IoSettingsOutline />
          </div>
      </div>
    </div>
  )
}

export default Navbar