export default function sendEmail({data}){
    return fetch('https://api.sendinblue.com/v3/smtp/email',{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': process.env.EMAIL_API_KEY,
    },
    body: JSON.stringify(data)})
}