import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'
const Mpesa = () => {
const[loading,setLoading]=useState("")
const[success,setSuccess]=useState("")
const[error,setError]=useState("")
const image_url="http://mwalish.alwaysdata.net/static/images/"
  const[phone,setPhone]=useState("")
  const{product}=useLocation().state || {}
  

  const submit=async(e)=>{
    e.preventDefault()
    setLoading("please wait as we process your payment")
    
  
  try {
     const data = new FormData()
     data.append("amount",product.product_cost)
     data.append("phone",phone)
    

    const response=await axios.post("http://mwalish.alwaysdata.net//api/mpesa_payment",data)
    console.log("the response is",response)
    setLoading("")
    setSuccess(response.message)

    // reset
    setPhone("")

    
  } catch (error) {
      setLoading("")
      setError(error.message)
  }
    
  }
  return (
    <div className='row justify-content-center'>
        <h1>mpesa payment-lipa na mpesa</h1>
        <img src={image_url+product.product_photo} alt="cake" className='product_img mt-3'  />
        <p className='text-success'>{product.product_name}</p>
        <p className='text-secondary'>{product.product_description}</p>
        <p className='text-warning'>{product.product_cost}</p>
      

        <div className='col-md-3'>
          <form onSubmit={submit}>
            <p className='text-warning'>{loading}</p>
            <p className='text-success'>{success}</p>
            <p className='text-danger'>{error}</p>
            
            <input type="tel"  className='form-control' placeholder='Enter phone number  starting with 254' value={phone}   onChange={(e)=>setPhone(e.target.value)}/>
            <br />
            <input type="submit" className='btn btn-secondary w-100' value='make payment'/>
          </form>

        </div>


    </div>
  )
}

export default Mpesa