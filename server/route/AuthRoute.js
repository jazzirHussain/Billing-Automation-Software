import { Router } from "express";
import { fetchUser, sentResponse } from "../controller/AuthController.js";
import passport from "passport";
import dotenv from 'dotenv'
dotenv.config()
const router = new Router();

router.post('/signup/email', passport.authenticate('signup', { action : 'requestToken' }), sentResponse)
router.post('/login/email', passport.authenticate('login', { action : 'requestToken' }), sentResponse)

router.get('/verify/email', passport.authenticate('login', {successReturnToOrRedirect: process.env.DEV_CLIENT_URL+'/',failureRedirect: process.env.DEV_CLIENT_URL+'/login'}));

router.post('/logout', (req, res )=> {
  req.logout(function(err) {
    if (err) return res.status(500).send('Error occured');
    res.status(200).send('Succesfully loggedout')
  });
});

router.get('/status', async (req, res) => {
  if (req.isAuthenticated()) {
    res.status(200).json({ authenticated: true, user: await fetchUser(req.user) });
  } else {
    res.status(200).json({ authenticated: false });
  }
});

passport.serializeUser(function(user, cb) {
  process.nextTick(function() {
    cb(null, { id: user.id, email: user.email });
  });
});

passport.deserializeUser(function(user, cb) {
  process.nextTick(function() {
    return cb(null, user);
  });
});

export default router