import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import bodyParser from "body-parser";
import connectDB from './db.js';
import chalk from './chalk.js';
import {
  AuthRoute, CustomerRoute, UserRoute
} from './route/index.js'
import passport  from 'passport';
import { loginStrategy, signupStrategy } from './passportStrategy.js';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import { authenticate } from './middleware/authenticationMiddleware.js';

// configurations
const PORT = process.env.PORT || 3001;
const app = express();
passport.use('signup', signupStrategy);
passport.use('login', loginStrategy);


// connceting to db
connectDB();

// creating server
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

// seting body parser for parsing body to json
app.use(bodyParser.json({ limit: "20mb" }));
app.use(bodyParser.urlencoded({ limit: "20mb", extended: false }));

// logging API calls into terminal using chalk
app.use("*", (req, res, next) => {
  const { hostname, originalUrl, protocol, method } = req;
  console.log(
    `${
      method === "GET" ? chalk.getReq(method) : chalk.postReq(method)
    }  ${protocol}://${hostname}:${PORT}${originalUrl}`
  );
  next();
});

// creating session and adding to passport
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URL }),
  cookie: {
    maxAge: null,
  }
}));
app.use(passport.authenticate('session'));

// setting up routes
app.use('/api/auth',AuthRoute)
app.use('/api/user',authenticate,UserRoute)
app.use('/api/customer',authenticate,CustomerRoute)
