import UserModel from "../model/UserModel.js"

export async function addGstData(req,res){
  const data = req.body
  const userId = req.user.id

  // validating data
  if(!data || !userId) return res.status(500).json({message: 'Bad Data!'})
  try{

    // checking if gstin already added
    const user = await UserModel.findOne({_id:userId, gstins:{gstin:data.gstin}})
    console.log(user);
    if(user) return res.status(200).json({message: 'GSTin already exists!'})

    // adding gstin if doesnt exist
    await UserModel.updateOne({_id: userId},{$addToSet: {gstins: data}})

    res.status(200).json({message: 'GST details added succesfully!'})
  }catch(err){
    return res.status(500).json({message: err})
  }
}

export async function getAllGstins(req,res){
  const userId = req.user.id
  try{
    const gstins = await UserModel.findOne({_id: userId},{gstins:1})
    res.status(200).json({data: gstins})
  }catch(err){
    return res.status(500).json({message: err})
  }
}