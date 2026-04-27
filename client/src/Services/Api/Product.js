import apiUrls from "../../Constants/apiUrls";
import callApi from "../../Helper/callApi";

class Product {

  add(product) {
    return new Promise(async (resolve, reject) => {
      try {
        const res = await callApi(apiUrls.addProduct, product)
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
        const res = await callApi(`${apiUrls.getAllProducts}/${lastrefKey}`, {}, 'get')
        resolve(res)
      } catch (error) {
        console.log(error);
        reject(error.response.data.message || 'An error occured');
      }
    })
  }

  getById(id) {
    return new Promise(async (resolve, reject) => {
      try {
        const res = await callApi(`${apiUrls.getProduct}/${id}`, {}, 'get');
        resolve(res)
      } catch (error) {
        console.log(error);
        reject(error.response.data.message || 'An error occured')
      }
    })
  }

  edit(newData) {
    return new Promise(async (resolve, reject) => {
      try {
        const res = await callApi(`${apiUrls.editProduct}`, newData);
        resolve(res)
      } catch (error) {
        console.log(error);
        reject(error.response.data.message || 'An error occured')
      }
    })
  }
}

const productApi = new Product();

export default productApi;