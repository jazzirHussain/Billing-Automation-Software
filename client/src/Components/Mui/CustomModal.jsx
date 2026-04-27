import React from 'react'
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import { DialogContent } from '@mui/material';

function CustomModal({ isOpenModal, onCloseModal, modalProps, children }) {

  const { title } = modalProps

  return (
    <Dialog
      open={isOpenModal}
      TransitionComponent={Transition}
      keepMounted
      onClose={onCloseModal}
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle variant='h4'>{title}</DialogTitle>
      <DialogContent>
        {children}
      </DialogContent>
    </Dialog>
  )
}

export default CustomModal


const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});
