import React from 'react'
import heroImg from '../assets/media/heroimg.jpg'
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { FaArrowRight } from "react-icons/fa6";

function LandingPage() {
  return (
    <>
      <div style={{ backgroundImage: `url(${heroImg})`, width: "100%", height: "100vh", overflow: "hidden", backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="row pt-5">
          <div className="col-12 col-md-7 px-4 px-md-5">
            <h1 className='ms-5' style={{ marginTop: "20%", fontSize: "clamp(1.8rem, 3vw, 3rem)"}}>Higher Secondary Education Portal</h1>
            <h3 className='mt-2 ms-5' style={{fontSize: "clamp(1rem, 2vw, 1.5rem)",fontWeight: "500",}}>Directorate of General Education, Government of Kerala</h3>
            <Link to={'/registrationform'}><Button variant="contained" className='ms-5 mt-4 fw-bold shadow' sx={{fontSize: { xs: "0.8rem", sm: "0.9rem", md: "1rem" },px: { xs: 2, sm: 3, md: 4 },py: { xs: 1, sm: 1.2 },}}>Student Registration<FaArrowRight className='fs-6' style={{ marginLeft: "10px",fontSize: "0.9em" }} /></Button></Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default LandingPage
