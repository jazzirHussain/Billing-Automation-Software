import { Router } from "express";
import { addCustomer, editCustomerByGstin, getAllCustomers, getCustomerByGstin } from "../controller/CustomerController.js";

const router = Router()

router.post('/add', addCustomer)
router.get('/getAll/:lastRefKey', getAllCustomers)
router.get('/get/:gstin/', getCustomerByGstin)
router.post('/edit', editCustomerByGstin)

export default router
