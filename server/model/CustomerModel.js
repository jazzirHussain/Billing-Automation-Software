import mongoose from "mongoose";
import GstDetails from "./HelperModels/GstDetails.js";

const customerSchema = new mongoose.Schema({
  ...GstDetails,
  userId: String
})

customerSchema.set('versionKey', false);
customerSchema.index({ gstin: 1, userId: 1 }, { unique: true });

export default mongoose.model('Customer', customerSchema);

