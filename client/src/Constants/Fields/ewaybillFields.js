const commonProps = {
  variant: 'filled',
  disabled: false,
  required: true,
  mobileWidth: 12,
}

const transactionDetails = [
  {
    label: 'Supply Type',
    id: 'supplyType',
    type: 'select',
    width: 2,
    ...commonProps,
    options: [
      { label: 'Outward', value: 'outward' },
      { label: 'Inward', value: 'inward' }
    ]
  },
  {
    label: 'Sub Type',
    id: 'subSupplyType',
    type: 'select',
    width: 2,
    ...commonProps,
    options: [
      { label: 'Supply', value: 'supply' },
      { label: 'Export', value: 'Export' },
      { label: 'Job Work', value: 'Job Work' },
      { label: 'SKD/CKD/Lots', value: 'SKD/CKD/Lots' },
      { label: 'Reciepient Not Known', value: 'Reciepient Not Known' },
    ]
  },
  {
    label: 'Document Type',
    id: 'docType',
    type: 'select',
    width: 2,
    ...commonProps,
    options: [
      { label: 'Tax Invoice', value: 'Tax Invoice' },
      { label: 'Bill of Supply', value: 'Bill of Supply' },
      { label: 'Delivery Challan', value: 'Delivery Challan' },
      { label: 'Others', value: 'Others' },
    ]
  },
  {
    label: 'Document No',
    id: 'docNo',
    type: 'text',
    width: 2,
    ...commonProps,
  },
  {
    label: 'Document Date',
    id: 'docDate',
    type: 'date',
    width: 2,
  },
  {
    label: 'Transaction Type',
    id: 'transactionType',
    type: 'select',
    width: 2,
    ...commonProps,
    options: [
      { label: 'Regular', value: 'Regular' },
      { label: 'Bill To - Ship To', value: 'Bill To - Ship To' },
      { label: 'Bill From - Dispatch From', value: 'Bill From - Dispatch From' },
      { label: 'Combination of 2 & 3', value: 'Combination of 2 & 3' },
    ]
  },
]

const toAddressDetails = [
  {
    label: 'Name',
    id: 'toTrdName',
    type: 'text',
    width: 6,
    ...commonProps,
    disabled:true
  },
  {
    label: 'toGstin',
    id: 'docNo',
    type: 'text',
    width: 6,
    ...commonProps,
  },
  {
    label: 'State',
    id: 'toStateCode',
    type: 'text',
    width: 6,
    ...commonProps,
    disabled:true
  },
  {
    label: 'Address',
    id: 'toAddr1',
    type: 'text',
    width: 6,
    ...commonProps,
    disabled:true
  },
  {
    label: 'Place',
    id: 'toPlace',
    type: 'text',
    width: 6,
    ...commonProps,
    disabled:true
  },
  {
    label: 'Pin Code',
    id: 'toPincode',
    type: 'text',
    width: 6,
    ...commonProps,
    disabled:true
  }
]

const transportationDetails = [
  {
    label: 'Transporter ID',
    id: 'docNo',
    type: 'text',
    width: 4,
    ...commonProps,
    required:false
  },
  {
    label: 'Transporter Name',
    id: 'docNo',
    type: 'text',
    width: 4,
    ...commonProps,
    required:false
  },
  {
    label: 'Approximate Distance (in KM)',
    id: 'docNo',
    type: 'text',
    width: 4,
    ...commonProps,
  },
  {
    label: 'Mode',
    id: 'transactionType',
    type: 'select',
    width: 6,
    ...commonProps,
    options: [
      { label: 'Road', value: 'Road' },
      { label: 'Rail', value: 'Rail' },
      { label: 'Air', value: 'Air' },
      { label: 'Ship or Ship Cum Road/Rail', value: 'Ship or Ship Cum Road/Rail' },
    ]
  },
  {
    label: 'Vehicle Type',
    id: 'transactionType',
    type: 'select',
    width: 6,
    ...commonProps,
    options: [
      { label: 'Regular', value: 'Regular' },
      { label: 'Over Dimensional Cargo', value: 'Over Dimensional Cargo' },
    ]
  },
  {
    label: 'Vehicle No',
    id: 'docNo',
    type: 'text',
    width: 6,
    ...commonProps,
  },
  {
    label: 'Doc No',
    id: 'docNo',
    type: 'text',
    width: 3,
    ...commonProps,
  },
  {
    label: 'Doc Date',
    id: 'docNo',
    type: 'text',
    width: 3,
    ...commonProps,
  },
]

const itemDetails = [
  {
    label: 'Product Name',
    id: 'docNo',
    type: 'text',
    width: 3,
    ...commonProps,
  },
  {
    label: 'Description',
    id: 'docNo',
    type: 'text',
    width: 3,
    ...commonProps,
    required:false
  },
  {
    label: 'HSN',
    id: 'docNo',
    type: 'text',
    width: 3,
    ...commonProps,
  },
  {
    label: 'Quantity',
    id: 'docNo',
    type: 'text',
    width: 3,
    ...commonProps,
  },
  {
    label: 'Unit',
    id: 'docNo',
    type: 'text',
    width: 3,
    ...commonProps,
  },
  {
    label: 'Taxable Value (Rs)',
    id: 'docNo',
    type: 'text',
    width: 3,
    ...commonProps,
  },
]

// eslint-disable-next-line
export default {
  transactionDetails,
  toAddressDetails,
  transportationDetails,
  itemDetails
}