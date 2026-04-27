import React from 'react'
import ClipLoader from 'react-spinners/ClipLoader'

function CircleLoader({ isLoading, styles={} }) {
  return (
    <ClipLoader
      color={'white'}
      loading={isLoading}
      cssOverride={{...styles}}
      size={20}
      aria-label="Loading Spinner"
      data-testid="loader"
    />
  )
}

export default CircleLoader