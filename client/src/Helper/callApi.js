import axios from 'axios'

export default function callApi(endpoint, data={}, method = 'post',external=false) {

    return new Promise((resolve, reject) => {
      const BASE_URL = external ? 'https://api.mastergst.com' : process.env.NODE_ENV === 'production' ? 'https://swiftGST.com' : 'http://localhost:3000'
      const url = external ? `${BASE_URL}/${endpoint}` : `${BASE_URL}/api/${endpoint}`

      if(method === 'post'){
        const body = data
        axios.post(url, body).then(res => {
          resolve(res.data)
        }).catch(err => {
          reject(err)
        })
      }else{
        const config = { headers: data }
        axios.get(url,config).then(res => {
          resolve(res.data)
        }).catch(err => {
          reject(err)
        })
      }
    })
}