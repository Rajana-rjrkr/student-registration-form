import React, { useState } from 'react';
import { FaRegFileLines } from "react-icons/fa6";
import heroImg from '../assets/media/heroimg.jpg'
import { useFormik } from 'formik';
import * as Yup from 'yup'


const mobileRegex = /^(\+91[\-\s]?)?[0]?(91)?[6789]\d{9}$/

//validationSchema
const validationSchema = Yup.object({
  name: Yup.string().min(3).required("Please enter your name"),
  address: Yup.string().required("Please enter your address"),
  mobile: Yup.string().matches(mobileRegex, "Please enter valid mobile number").required("Please enter your mobile number"),
  email: Yup.string().email("Please enter valid email address").required("Please enter your email address"),
  gender: Yup.string().required("Please select your gender"),
  dob: Yup.date().required("Please enter your Date of Birth"),
  course: Yup.string().required("Please select your course")
})


// initialvalues
const initialValues = {
  name: '',
  address: '',
  mobile: '',
  email: '',
  gender: '',
  dob: '',
  course: ''
}

function RegistrationForm() {
  const [showModal, setShowModal] = useState(false)
  const [submittedData, setSubmittedData] = useState(null)
  const { values, handleBlur, handleChange, handleSubmit, handleReset, errors, touched } = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values, actions) => {
      setSubmittedData(values)
      setShowModal(true)
      actions.resetForm()

    }
  })


  return (
    <>
      <div style={{ backgroundImage: `url(${heroImg})`, width: "100%", height: "140vh", overflow: "hidden", backgroundSize: "cover", backgroundPosition: "top" }}>
        <div className="container mt-5 p-4 border rounded shadow mb-5" style={{ backgroundColor: "white", width: "80%" }}>
          <h3 className='text-primary mb-3'><FaRegFileLines className='me-2 fs-2' />Registration Details</h3>
          <div className='container p-5 rounded' style={{ backgroundColor: "#eeeeee" }}>
            <form onSubmit={handleSubmit}>
              {/* name */}
              <div className="row mb-3">
                <label className='col-sm-3 col-form-label'>Name :</label>
                <div className="col-sm-9">
                  <input type="text" name='name' className='form-control' placeholder='Enter Full Name' value={values.name} onBlur={handleBlur} onChange={handleChange} />
                  <div className='error_container text-danger ms-1'>
                    {
                      errors.name && touched.name && (<p className='form_error'>{errors.name}</p>)
                    }
                  </div>
                </div>
              </div>
              {/* Address */}
              <div className="row mb-3">
                <label className='col-sm-3 col-form-label'>Address :</label>
                <div className="col-sm-9">
                  <input type="text" name='address' className='form-control' placeholder='Enter Address' value={values.address} onBlur={handleBlur} onChange={handleChange} />
                  <div className='error_container text-danger ms-1'>
                    {
                      errors.address && touched.address && (<p className='form_error'>{errors.address}</p>)
                    }
                  </div>
                </div>
              </div>
              {/* Mobile Number */}
              <div className="row mb-3">
                <label className='col-sm-3 col-form-label'>Mobile Number :</label>
                <div className="col-sm-9">
                  <input type="tel" name='mobile' className='form-control' placeholder='Enter Mobile Number' value={values.mobile} onBlur={handleBlur} onChange={handleChange} />
                  <div className='error_container text-danger ms-1'>
                    {
                      errors.mobile && touched.mobile && (<p className='form_error'>{errors.mobile}</p>)
                    }
                  </div>
                </div>
              </div>
              {/* Email */}
              <div className="row mb-3">
                <label className='col-sm-3 col-form-label'>Email ID :</label>
                <div className="col-sm-9">
                  <input type="email" name='email' className='form-control' placeholder='Enter email id' value={values.email} onBlur={handleBlur} onChange={handleChange} />
                  <div className='error_container text-danger ms-1'>
                    {
                      errors.email && touched.email && (<p className='form_error'>{errors.email}</p>)
                    }
                  </div>
                </div>
              </div>
              {/* Gender */}
              <div className="row mb-3">
                <label className="col-sm-3 col-form-label">Gender :</label>
                <div className="col-sm-9">
                  <div className='d-flex align-items-center'>
                    <div className="form-check me-3">
                      <input type="radio" className='form-check-input' name='gender' value='Male' checked={values.gender === "Male"} onChange={handleChange} />
                      <label className='form-check-label'>Male</label>
                    </div>
                    <div className="form-check me-3">
                      <input type="radio" className='form-check-input' name='gender' value='Female' checked={values.gender === "Female"} onChange={handleChange} />
                      <label className='form-check-label'>Female</label>
                    </div>
                  </div>
                  <div className='error_container text-danger ms-2'>
                    {
                      errors.gender && touched.gender && (<p className='form_error'>{errors.gender}</p>)
                    }
                  </div>
                </div>
              </div>
              {/* Date of Birth */}
              <div className="row mb-3">
                <label className='col-sm-3 col-from-label'>Date of Birth</label>
                <div className="col-sm-9">
                  <input type="date" className='form-control' name='dob' value={values.dob} onChange={handleChange} onBlur={handleBlur} />
                  <div className='error_container text-danger ms-1'>
                    {
                      errors.dob && touched.dob && (<p className='form_error'>{errors.dob}</p>)
                    }
                  </div>
                </div>
              </div>
              {/* course */}
              <div className="row mb-3">
                <label className='col-sm-3 col-form-label'>Course :</label>
                <div className="col-sm-9">
                  <select className='form-select' name='course' value={values.course} onBlur={handleBlur} onChange={handleChange}>
                    <option value="">Select Course</option>
                    <option value="Biology Science">Biology Science</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Commerce">Commerce</option>
                    <option value="Humanities">Humanities</option>
                  </select>
                  <div className='error_container text-danger ms-1'>
                    {
                      errors.course && touched.course && (<p className='form_error'>{errors.course}</p>)
                    }
                  </div>
                </div>
              </div>
              {/* button */}
              <div className="text-center mt-4">
                <button type='submit' className='btn btn-primary me-3'>Register</button>
                <button type='reset' className='btn btn-danger' onClick={handleReset}>Cancel</button>
              </div>
            </form>
          </div>
        </div>

        {/* Bootstrap Modal Section */}
        {showModal && submittedData && (
          <div className="modal show d-block" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content shadow-lg border-0">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">✅ Data Stored Successfully</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  <div className="p-3 rounded bg-light">
                    <p><strong>Name:</strong> {submittedData.name}</p>
                    <p><strong>Address:</strong> {submittedData.address}</p>
                    <p><strong>Mobile:</strong> {submittedData.mobile}</p>
                    <p><strong>Email:</strong> {submittedData.email}</p>
                    <p><strong>Gender:</strong> {submittedData.gender}</p>
                    <p><strong>Date of Birth:</strong> {submittedData.dob}</p>
                    <p><strong>Course:</strong> {submittedData.course}</p>
                  </div>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-primary px-4" onClick={() => setShowModal(false)}>OK</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div >
    </>
  );
}

export default RegistrationForm;
