export default {
  gstin: { type: String, required: true},
  tradeName: { type: String, required: true },
  legalName: { type: String, required: true },
  address1: { type: String },
  address2: { type: String },
  stateCode: { type: String },
  pinCode: { type: String },
  txpType: { type: String },
  status: { type: String },
  blkStatus: { type: String },
  swiftStatus : {
    type:Boolean,
    default:false
  }
}