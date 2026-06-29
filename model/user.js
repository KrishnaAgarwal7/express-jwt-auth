const mongoose = require('mongoose')
const { isEmail } = require('validator')
const bcrypt = require('bcrypt')
const userSchema= new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Please enter an email'],
    unique: true,
    validate: [isEmail , 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Please enter an password'],
    minlength: [6 , 'Password must be of minimum 6 letters']
  }
})
// userSchema.pre('save' , function(next) {
//   console.log("User is about to be saved" , this);
//   next();
// })
// userSchema.post('save' , function (doc) {
//   console.log("user saved" , doc);
  
// })

userSchema.pre('save' , async function() {
  const salt = await bcrypt.genSalt();
  this.password = await bcrypt.hash(this.password , salt);
  
})

// static method to login user 
userSchema.statics.login = async function(email , password) {
  const user = await this.findOne({email});
  if(user) {
  const auth = await bcrypt.compare(password , user.password)
  if(auth) {
    return user;
  }
    throw Error('incorrect password');
  }
  throw Error('incorrect email')
}

const User = new mongoose.model('user' , userSchema);

module.exports = User;