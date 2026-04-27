import React from 'react'
import GSTDetailCard from '../../../Components/GSTDetails/GSTDetailCard'
import { useNavigate } from 'react-router-dom'

function CustomerCards({ customers }) {

  const nav = useNavigate()
  
  return (
    customers.map((customer, index)=> (
      <GSTDetailCard onClick={() => { nav(customer._id) }}  row={customer} key={index} />
    ))
  )
}

export default CustomerCards