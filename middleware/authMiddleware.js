const jwt = require('jsonwebtoken')
const User = require('../model/user')
const requireAuth =(req , res , next) => {
  const token = req.cookies.jwt

  if(token) {
    jwt.verify(token , 'net ninja secret' , (err , decodedToken)=> {
       if(err) {
        console.log(err.message)
        res.redirect('/login')
       } else {
        console.log(decodedToken);
        next();
       }
    })
  }
  else {
    res.redirect('/login')
  }
}
const currentUser = (req , res , next) => {
  const token = req.cookies.jwt;
  if(token) {
    jwt.verify(token , 'net ninja secret' , async (err , decodedToken)=>{
      if(err) {
        console.log(err)
        res.locals.users = null
        next();
      }else {
        const user = await User.findById(decodedToken.id);
        res.locals.users = user
        next();
      }
    })
  } else {
    res.locals.users = null;
    next();
  }
}
module.exports  = {requireAuth , currentUser}