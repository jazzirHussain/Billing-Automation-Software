import getIp from "../Helper/getIp"

export const headerData = {
  gstin: process.env.REACT_APP_GST_GSTIN,
  client_id: process.env.REACT_APP_GST_CLIENT_ID,
  client_secret: process.env.REACT_APP_GST_CLIENT_SECRET,
  ip_address: getIp(),
}

export const paramsData = {
  email: process.env.REACT_APP_GST_EMAIL,
}
