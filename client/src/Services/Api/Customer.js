import apiUrls from "../../Constants/apiUrls";
import callApi from "../../Helper/callApi";

class Customer {

  add(customer) {
    return new Promise(async (resolve, reject) => {
      try {
        const res = await callApi(apiUrls.addCustomer, customer)
        resolve(res)
      } catch (err) {
        console.log(err);
        reject(err.response.data.message || 'An error occured')
      }
    })
  }

  getAll(lastrefKey) {
    return new Promise(async (resolve, reject) => {
      try {
        const res = await callApi(`${apiUrls.getAllCustomers}/${lastrefKey}`, {}, 'get')
        resolve(res)
      } catch (error) {
        console.log(error);
        reject(error.response.data.message || 'An error occured');
      }
    })
  }

  getByGstin(gstin) {
    return new Promise(async (resolve, reject) => {
      try {
        const res = await callApi(`${apiUrls.getCustomer}/${gstin}`, {}, 'get');
        resolve(res)
      } catch (error) {
        console.log(error);
        reject(error.response.data.message || 'An error occured')
      }
    })
  }

  editCustomerByGstin(newData) {
    return new Promise(async (resolve, reject) => {
      try {
        const res = await callApi(`${apiUrls.editCustomer}`, newData);
        resolve(res)
      } catch (error) {
        console.log(error);
        reject(error.response.data.message || 'An error occured')
      }
    })
  }
}

const customerApi = new Customer();

export default customerApi;