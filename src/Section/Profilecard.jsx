import React from 'react'
import '../Css/Profilecard.css'
import jessica from '../assets/jessica.png'
import { MdDateRange } from "react-icons/md";
import { TbGenderHermaphrodite } from "react-icons/tb";
import { IoCallOutline } from "react-icons/io5";
import { AiOutlineSecurityScan } from "react-icons/ai";
const Profilecard = () => {
  return (
    <div className='profilecard-head'>
    <div className="jess-head">
      <img src={jessica} alt="" style={{height:"120px",marginLeft:"40px"}} />
      <h1 style={{marginLeft:"25px",fontSize:"20px"}}>Jessica Taylor</h1>
    </div>
    <div className="jess-body">
      <div className="dob">
        <div className="dob-img">
         <MdDateRange style={{backgroundColor:"#F6F7F8",borderRadius:"50%", width:"30px",height:"32px",marginRight:"10px"}}/>
        </div>
        <div className="dob-txt">
          <span style={{fontSize:"10px"}}>Date Of Birth<br/></span>
          <span style={{fontSize:"15px"}}>August 23,1996</span>
        </div>
      </div>

       <div className="dob">
        <div className="dob-img">
         <TbGenderHermaphrodite style={{backgroundColor:"#F6F7F8",borderRadius:"50%", width:"30px",height:"32px",marginRight:"10px"}}/>
        </div>
        <div className="dob-txt">
          <span style={{fontSize:"10px"}}>Gender<br/></span>
          <span style={{fontSize:"15px"}}>Female</span>
        </div>
      </div>

         <div className="dob">
        <div className="dob-img">
         <IoCallOutline style={{backgroundColor:"#F6F7F8",borderRadius:"50%", width:"30px",height:"32px",marginRight:"10px"}}/>
        </div>
        <div className="dob-txt">
          <span style={{fontSize:"10px"}}>Contact info.<br/></span>
          <span style={{fontSize:"15px"}}>(415) 555-1234</span>
        </div>
      </div>

         <div className="dob">
        <div className="dob-img">
         <IoCallOutline style={{backgroundColor:"#F6F7F8",borderRadius:"50%", width:"30px",height:"32px",marginRight:"10px"}}/>
        </div>
        <div className="dob-txt">
          <span style={{fontSize:"10px"}}>Emergency Contact<br/></span>
          <span style={{fontSize:"15px"}}>(415) 555-1234</span>
        </div>
      </div>

       <div className="dob">
        <div className="dob-img">
         <AiOutlineSecurityScan style={{backgroundColor:"#F6F7F8",borderRadius:"50%", width:"30px",height:"32px",marginRight:"10px"}}/>
        </div>
        <div className="dob-txt">
          <span style={{fontSize:"10px"}}>Insurance Provider<br/></span>
          <span style={{fontSize:"15px"}}>Sunrise Health Assurance</span>
        </div>
      </div>

      <div className="jess-but">
        <button className='but'>show All Information</button>
      </div>
    </div>
    </div>
  )
}

export default Profilecard