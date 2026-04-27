import { Chip, Paper, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'
import { useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';

function GSTAddSectionBrowser({handleClickOpen}) {


  const loading = useSelector(state => state.global.isLoaderVisible['addGst'])
  const gstins = useSelector(state => state.user.allGstins)

  return (
    <TableContainer component={Paper} elevation={3}>
        <Table sx={{ width:'100%' }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>SI No</TableCell>
              <TableCell align="right">GSTin</TableCell>
              <TableCell align="right">Trade Name</TableCell>
              <TableCell align="right">Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {((gstins && gstins.length === 0) && !loading) &&
              <TableRow>
                <TableCell colSpan={4} align='center'>
                  <Chip label="Add" variant="outlined" icon={<AddIcon color='secondary' />} clickable onClick={handleClickOpen} />
                </TableCell>
              </TableRow>
            }
            {gstins?.map((row,i) => (
              <TableRow
                key={i}
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">{i+1}</TableCell>
                <TableCell align="right">{row.gstin}</TableCell>
                <TableCell align="right">{row.tradeName}</TableCell>
                <TableCell align="right">{row.swiftStatus ? 'Enabled' : 'Disabled'}</TableCell>
              </TableRow>
            ))}
            {loading && <TableRow><TableCell colSpan={4}><Skeleton /></TableCell></TableRow>}
          </TableBody>
        </Table>
      </TableContainer>
  )
}

export default GSTAddSectionBrowser