import { Stack } from '@mui/material'
import React from 'react'
import ProfileSection from './components/ProfileSection'
import GSTAddSection from './components/GSTAddSection/GSTAddSection'
import OverflowBox from '../../Components/Common/OverflowBox'

function Profile() {

  return (
    <OverflowBox>
      <Stack alignItems='flex-start' gap={5}>
        <ProfileSection />
        <GSTAddSection />
      </Stack>
    </OverflowBox>
  )
}

export default Profile