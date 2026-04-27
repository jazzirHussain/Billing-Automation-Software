import React from 'react'
import { useSelector } from 'react-redux'
import GSTDetailCard from '../../../../Components/GSTDetails/GSTDetailCard'

function GSTAddSectionMobile() {

  const loading = useSelector(state => state.global.isLoaderVisible['addGst'])
  const gstins = useSelector(state => state.user.allGstins)

  return (
    gstins?.map((row, i) => (
      <GSTDetailCard row={row} key={i} />
    ))
  )
}

export default GSTAddSectionMobile