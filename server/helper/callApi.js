import fetch from "node-fetch";

export function callApi(path,body,headers={}){
  return new Promise(async (resolve,reject)=>{
    try{
      const baseUrl = process.env.NODE_ENV === 'development' ? process.env.DEV_LINK : process.env.PROD_LINK 
      const url = `${baseUrl}/${path}`
      console.log("External Api call: ",url);
      const response = await fetch(url, {
        method: 'POST', 
        body: JSON.stringify(body),
        headers: {...headers,'Content-Type': 'application/json'}
      });
      resolve(response);
    }catch(err){
      reject(err)
    }
  })
}