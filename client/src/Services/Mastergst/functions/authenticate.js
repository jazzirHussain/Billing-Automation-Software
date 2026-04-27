import { headerData } from "../../../Constants/masterGstData"
import callApi from "../../../Helper/callApi"

export default function Auhtenticate(){
  return new Promise(async (resolve,reject)=>{
    try{
      resolve(await callApi('v1.03/authenticate?email=jasirhussain2002%40gmail.com&username=05AAACH6188F1ZM&password=abc123%40%40',headerData, 'get',true))
    }catch(err){
      reject(err)
    }
  })
}