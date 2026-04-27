import React from 'react'
import Drawer from '@mui/material/Drawer';
import { useMediaQuery } from '@mui/material';

function CustomDrawer({anchor='right', isDrawerOpen, onCloseDrawer, children}) {

  const isMobile = useMediaQuery('(max-width: 700px)');

  return (
    <Drawer
      anchor={anchor}
      open={isDrawerOpen}
      onClose={onCloseDrawer}
      PaperProps={{sx:{width: isMobile ? '80vw' : '40vw'}}}
    >
      {children}
    </Drawer>
  )
}

export default CustomDrawer