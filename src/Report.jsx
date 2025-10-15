import React from 'react'
import logo from './logo.png'
const Report = () => {
  return (
    
  <div>
    <div className='text-center mt-2 '   style={{
    background: 'linear-gradient(to top, #0d6efd 0%,white 100%)',
  }}>
      <div className='d-flex justify-content-center align-items-center'>
      <img src={logo} alt="logo" width="100" height="100" className="mb-3"/> 
      <h4 className="fw-bold text-uppercase text-primary fs-1">Prime Medical & Diagnostic Center</h4>
      </div>
        <p className="text-uppercase fs-4">Sharachor Bazar, bajitpur,Kishorgonj</p>
        
    </div>
    
      
  

 <div className="container border border-2 border-black rounded-3 mt-4 d-flex justify-content-between">
  <div>
    <strong>ID No   :</strong> 333<br/>
    <strong>Age     :</strong> --<br/>
    <strong>Ref.By  :</strong> <br/>
    <strong>Specimen:</strong> Blood
    </div>
    <div>
    <strong>Date:</strong>31/08/2025 <br/>
    <strong>Age:</strong> <br/>
    <strong>Sex:</strong> <br/>
    </div>
    </div>
    <div className='text-center'>
      <strong>(Relvent estimations were carried out by MINDRAY BC 20 Fully Automatied Haematology Analyzer with checked)</strong>
    </div>
    <div className=' container w-25 mt-3 border border-3 border-black text-center '>
      <h5>HEMATOLOGY REPORT</h5>

    </div>
     
    <table className="d-table  border-black container mt-3">
      <thead className="table-light">
        <tr>
          <th className="text-start border border-black ">Parameter</th>
          <div className="d-flex border border-black">
          <th className='mx-3'>Results</th>
          <th >Unit</th>
          </div>
          <th className="text-start border border-black">Reference Values</th>
          <th className='border border-black'>Histogram</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="text-start">Hemoglobin (Hb)</td>
          <div className='d-flex'>
          <td className='mx-3'>16.8</td> 
          <td className='mx-4'>g/dl</td>
          </div>
          <td className="text-start">M: 12–16, F: 10–14 g/dl</td>
        </tr>
        <tr>
          <td className="text-start">Total WBC Count</td>
          <div className='d-flex'>
          <td className='mx-3'>10,400</td>
          <td>/cumm</td>
          </div>
          <td className="text-start">4,000–11,000 /cumm</td>
        </tr>

        <tr className="table-secondary ">
          <td colSpan={5} className="text-start fw-bold text-decoration-underline">
            Differential Count
          </td>
        </tr>

        <tr>
          <td className="text-start">Neutrophils</td>
        <div className='d-flex'>
            <td className='mx-3'>56</td>
          <td className='mx-4'>%</td>
        </div>
          <td className="text-start">(40–75%)</td>
        </tr>
        <tr>
          <td className="text-start">Lymphocytes</td>
           <div className='d-flex'>
            <td className='mx-3'>36</td>
          <td className='mx-4'>%</td>
        </div>
          <td className="text-start">(20–45%)</td>
        </tr>
        <tr>
          <td className="text-start">Eosinophils</td>
         <div className='d-flex'>
            <td className='mx-3'>51</td>
          <td className='mx-4'>%</td>
        </div>
          <td className="text-start">1–6%</td>
        </tr>
        <tr>
          <td className="text-start">Monocytes</td>
          <div className='d-flex'>
            <td className='mx-3'>13</td>
          <td className='mx-4'>%</td>
        </div>
          <td className="text-start">1–10%</td>
        </tr>
         <div className="mt-3">
          
         </div>
        <tr>
          <td className="text-start fw-bold ">RBC Count</td>
          <div className='d-flex'>
          <td className='mx-2 fw-bold'>5.53</td>
          <td className='fw-bold mx-2'>mil/μl</td>
          </div>
          <td className="text-start">M: 4.5–6.5, F: 3.8–5.8 mil/μl</td>
        </tr>
        <tr>
          
            <td className="text-start">HCT/PCV</td>
            <div className='d-flex'>
              <td className='mx-2'>48.4</td>
          <td className='mx-4'>%</td>
            </div>
          
          
          <td className="text-start">36–54%</td>
        </tr>
        <tr>
          <td className="text-start">MCV</td>
          <div className='d-flex'>
          <td className='mx-2'>89.4</td>
          <td className='mx-4'>fl</td>
          </div>
          <td className="text-start">76–94 fl</td>
        </tr>
        <tr>
          <td className="text-start">MCH</td>
          <div className='d-flex'>
          <td className='mx-2'>30.3</td>
          <td className='mx-4'>pg</td>
          </div>
          <td className="text-start">27–32 pg</td>
        </tr>
        <tr>
          <td className="text-start">MCHC</td>
          <div className='d-flex'>
          <td className='mx-2'>33.9</td>
          <td className='mx-4'>g/dl</td>
          </div>
          <td className="text-start">32–36 g/dl</td>
        </tr>
        
        <tr>
          <td className="text-start fw-bold">Total Platelet Count (PC)</td>
          <div className='d-flex'>
          <td className='mx-1 fw-bold'>233,000</td>
          <td className='mx-2 fw-bold'>/cumm</td>
          </div>
          <td className="text-start">150,000–450,000 /cumm</td>
        </tr>
        <tr>
          <td className="text-start">MPV</td>
          <div className='d-flex'>
          <td className='mx-2'>9.5</td>
          <td className='mx-5'>fl</td>
          </div>
          <td className="text-start">7.0–11.0 fl</td>
        </tr>
        <tr>
          <td className="text-start">PCT</td>
          <div className='d-flex'>
            <td className='mx-2'>0.21</td>
          <td className='mx-4'>%</td>
          </div>
          <td className="text-start">0.10–0.28%</td>
        </tr>
      </tbody>
    </table>
    
     <div className="d-flex justify-content-around mt-4">

  <div className="text-start">
    <p className="fw-bold mb-1 text-center">Mrs. Hena Akter</p>
    <p className="mb-1 text-center">Medical Technologist (Hematology Lab)</p>
    <p className="mb-0 text-center">Prime Medical & Diagnostic Centre</p>
  </div>

  <div className="text-end me-5">
    <p className="fw-bold mb-1 text-center">Khadija Akter</p>
    <p className="mb-1 text-center">Medical Technologist (Hematology Lab)</p>
    <p className="mb-0 text-center">Prime Medical & Diagnostic Centre</p>
  </div>
</div>
    
      <div
         style={{
    position: "relative",
    marginTop: "10px",
    background: "linear-gradient(to right, #0055a5, #007bff)",
  clipPath: "path('M0,0 H865% Q100% 0, 100% 30% V100% H0 Z')",
    color: "white",
    padding: "6px 8px 0px 980px",
  }}
>


  <hr
    style={{
      border: "1px solid rgba(255,255,255,0.3)",
      margin: "10px 0",
    }}
  />
  
  <div>

          <div>
            <div className="text-center">
              <small>
                <strong>E-mail:</strong> pmdc177sb@gmail.com &nbsp;|&nbsp;
                <strong>Reg. No:</strong> HSM33889 &nbsp;|&nbsp;
                <strong>License No:</strong> HSM4510854 &nbsp;|&nbsp;
                মোবাইল: 01753-837377, 01364-424526
              </small>
            </div>
          </div>
        </div>
      </div>

      </div>
         
     

     
     
    
  )
}

export default Report
