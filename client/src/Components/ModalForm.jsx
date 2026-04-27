import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import { Grid } from '@mui/material';
import FieldGenerator from './FieldGenerator';

export default function ModalForm({setOpen,open,formFields=[],submitMessage='Submit'}) {

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogContent sx={{padding:3,paddingTop:3}}>
        <Grid container spacing={2}>
          <FieldGenerator formFields={formFields} />
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button onClick={handleClose}>{submitMessage}</Button>
      </DialogActions>
    </Dialog>
  );
}