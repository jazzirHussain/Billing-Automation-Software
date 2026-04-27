import CustomerModel from "../model/CustomerModel.js";

export async function addCustomer(req, res){

  const customer = req.body
  customer.userId = req.user.id

  try{
    await CustomerModel.create(customer)
    return res.status(200).send({message: 'Customer created succesfully!'})
  }catch(err){
    console.log(err);
    if(err.code === 11000) return res.status(400).send({message: 'GST details already exists'})
    return res.status(500).send({message: 'An error occured!'})
  }
}

export async function getAllCustomers(req, res){

  const userId = req.user.id
  const lastRefKey = parseInt(req.params.lastRefKey)
  let total = null

  try{
    const customers = await CustomerModel.find({userId: userId}).skip(lastRefKey).limit(10)
    if(!lastRefKey){
      total = await CustomerModel.count({userId: userId})
    }
    return res.status(200).send({items: customers, total,lastRefKey: lastRefKey+customers?.length, message: 'Customer fetched succesfully!'})
  }catch(err){
    console.log(err);
    return res.status(500).send({message: 'An error occured!'})
  }
}

export async function getCustomerByGstin(req, res){

  const {gstin} = req.params
  const userId = req.user.id

  try{
    const customer = await CustomerModel.findOne({gstin: gstin, userId: userId})
    return res.status(200).send({item: customer, message: 'Customer fetched succesfully!'})
  }catch(err){
    console.log(err);
    return res.status(500).send({message: 'An error occured!'})
  }
}

export async function editCustomerByGstin(req, res){

  const newData = req.body
  const userId = req.user.id

  try{
    await CustomerModel.updateOne({gstin: newData.gstin, userId: userId}, newData)
    return res.status(200).send({item: newData, message: 'Customer updated succesfully!'})
  }catch(err){
    console.log(err);
    return res.status(500).send({message: 'An error occured!'})
  }
}