import React from 'react'
import Boundary from '../../../Components/Common/Boundary';
import { Box, Skeleton, Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TableSortLabel } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { getComparator, stableSort } from '../../../Helper/tableUtils';
import { visuallyHidden } from '@mui/utils';
import { useTheme } from '@emotion/react';
import { useDispatch } from 'react-redux';
import { getAllCustomers } from '../../../Redux/Reducers/customerReducer';

const headCells = [
  {
    id: 'tradeName',
    numeric: false,
    disablePadding: true,
    label: 'Company Name',
  },
  {
    id: 'gstin',
    numeric: true,
    disablePadding: false,
    label: 'GSTin',
  },
  {
    id: 'recievables',
    numeric: true,
    disablePadding: false,
    label: 'Recievables',
  },
  {
    id: 'payables',
    numeric: true,
    disablePadding: false,
    label: 'Payables',
  },
  {
    id: 'effective',
    numeric: true,
    disablePadding: false,
    label: 'Effective',
  },
];
const rowsPerPage = 10

function CustomerTable(props) {
  const { customers, customerItems, isLoading } = props

  const [order, setOrder] = React.useState('asc');
  const [orderBy, setOrderBy] = React.useState('tradeName');
  const [page, setPage] = React.useState(0)
  const nav = useNavigate()
  const dispatch = useDispatch()
  const theme = useTheme()

  const visibleRows = React.useMemo(
    () => {
      return stableSort(customerItems, getComparator(order, orderBy)).slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage,
      )
    },
    [order, orderBy, customerItems, page],
  );

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    if (customers.lastRefKey < customers.total) dispatch(getAllCustomers())
  };

  // Avoid a layout jump when reaching the last page with empty rows.
  // const emptyRows =
  //   page > 0 ? Math.max(0, (1 + page) * rowsPerPage - customers.total) : 0;

  return (
    <Boundary>
      <TableContainer sx={{ overflowX: 'initial' }} >
        <Table
          sx={{ minWidth: 750 }}
          size={'medium'}
          stickyHeader
        >
          <EnhancedTableHead
            order={order}
            orderBy={orderBy}
            onRequestSort={handleRequestSort}
          />

          <TableBody>
            {isLoading ?
              new Array(rowsPerPage).fill({}).map((index) => (
                <TableRow key={'loader_' + index}>
                  <TableCell colSpan={6}><Skeleton /></TableCell>
                </TableRow>
              ))
              :
              visibleRows.map((row, index) => (
                <TableRow
                  hover
                  tabIndex={-1}
                  key={index}
                  sx={{ cursor: 'pointer' }}
                >
                  <TableCell
                    onClick={() => { nav(row._id) }}
                    sx={{ color: theme.palette.secondary.main }}
                  >
                    {row.tradeName}
                  </TableCell>
                  <TableCell align="right">{row.gstin}</TableCell>
                  <TableCell align="right">{row.fat}</TableCell>
                  <TableCell align="right">{row.carbs}</TableCell>
                  <TableCell align="right">{row.protein}</TableCell>
                </TableRow>
              ))
            }
            {/* {emptyRows > 0 && (
              <TableRow
                style={{
                  height: 50 * emptyRows,
                }}
              >
                <TableCell colSpan={6} />
              </TableRow>
            )} */}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[rowsPerPage]}
        component="div"
        count={customers.total}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
      />

    </Boundary>
  )
}

export default CustomerTable

function EnhancedTableHead(props) {
  const { order, orderBy, onRequestSort } =
    props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <TableRow sx={{ padding: '5px' }}>
        {headCells.map((headCell, index) => (
          <TableCell
            key={index}
            align={headCell.numeric ? 'right' : 'left'}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : 'asc'}
              onClick={createSortHandler(headCell.id)}
              sx={{
                '&.Mui-active .MuiTableSortLabel-icon': {
                  color: 'secondary.500',
                }
              }}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}