import callApi from "../../../Helper/callApi"
import { headerData, paramsData } from "../../../Constants/masterGstData";


export default function GetGSTindetails(gstin){

  return new Promise(async (resolve,reject)=>{
    try{
      // await Auhtenticate()
      const res = await callApi(`ewaybillapi/v1.03/ewayapi/getgstindetails?email=${paramsData.email}&GSTIN=${gstin}`, headerData, 'get',true)
      if(res.status_cd === "0") reject(res.error.message)

      resolve(res.data)
    }catch(err){
      // dispatch(hideLoader('gstVerify'))
      reject(err.response.data.message || 'An error occured!')
    }
  })

}
