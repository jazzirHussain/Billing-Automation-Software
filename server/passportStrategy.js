import { Strategy as MagicLinkStrategy } from 'passport-magic-link';
import User from "./model/UserModel.js";
import dotenv from 'dotenv'
import sendEmail from './helper/sendEmail.js';
dotenv.config()

export const signupStrategy = new MagicLinkStrategy({
  secret: process.env.PASSPORT_SECRET,
  userFields: ['email', 'username'],
  tokenField: 'token',
  verifyUserAfterToken: true
}, async function send(user, token) {
  sendAuthEmail(user, token)
}, (user)=>{verifyAuth(user)});

export const loginStrategy = new MagicLinkStrategy({
  secret: process.env.PASSPORT_SECRET,
  userFields: ['email'],
  tokenField: 'token',
  verifyUserAfterToken: true
}, async function send(user, token) {
  sendAuthEmail(user, token)
}, verifyAuth);

function sendAuthEmail(user, token) {
  var baseUrl = process.env.DEV_SERVER_URL 
  var link = baseUrl + '/api/auth/verify/email?token=' + token;
  const data = {
    "sender": {"name": "swiftGST","email": "swiftGST@gmail.com"},
    "to": [{"email": user.email}],
    "subject": 'Sign in to swiftGST',
    "htmlContent": `
      <html>
      <body>
        <h3>Hello!</h3><p>Click the link below to finish signing in to swiftGST.</p><p><a href="${link}">Sign in</a></p>
      </body>
    </html>`
  };
  // sendEmail(data)
  console.log(link);
}

function verifyAuth(user) {
  return new Promise(async function(resolve, reject) {
    try{
      const existingUser = await User.findOne({email: user.email})
      if(existingUser){
        return resolve(existingUser)
      }
      console.log(user);
      return resolve(await User.create(user))
    }catch(err){
      return reject(err)
    }
  });
}