import Auhtenticate from "./functions/authenticate";
import GetGSTindetails from "./functions/gstdetails";

class MasterGST {
  authenticate = Auhtenticate
  getGstDetails = GetGSTindetails
}

const masterGSTInstance = new MasterGST();

export default masterGSTInstance;