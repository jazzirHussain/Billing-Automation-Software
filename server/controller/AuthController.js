import User from '../model/UserModel.js'

async function sentResponse(req,res){
  res.status(200).json({message : 'verification link sent'})
}

function fetchUser({id}){
  return new Promise(async (resolve,reject)=>{
    if(!id){
      return reject('Bad data!')
    }
    try{
      const user = await User.findById(id)
      user.gstins = user.gstins.filter(gstin=> gstin.swiftStatus)
      resolve(user)
    }catch(err){
      return reject(err)
    }
  })
}

export {
  sentResponse,
  fetchUser
}