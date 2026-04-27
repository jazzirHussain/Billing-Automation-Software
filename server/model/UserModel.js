import mongoose from "mongoose";
import GstDetails from "./HelperModels/GstDetails.js";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  email : {
    type: String,
    required: true
  },
  plan:{
    subscriptionId: String,
    customerId: String,
    status: {
      type: String,
      enum: ['active','inactive','canceled'],
      default: 'inactive'
    }
  },
  gstins: [GstDetails]
})

userSchema.set('versionKey', false);

export default mongoose.model('User', userSchema);

