const mongoose = require('mongoose')

const userSchema =new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    email:{
        type: String,
        required:true,
        unique:true
    },
    phoneNumber:{
        type: String,
        required:false
    },
    password:{
        type:String,
        required:false
    },
    gender:{
        type:String,
        enum:['male','female'],
        required: false
    },
    dateofBirth: {
        type: String,
        required:false
    },
    status:{
        type: String,
        enum:['active','suspended','deleted'],
        required:true,
    default:'active'
    },
   isVerified: {
    type: Boolean,
    default: false
   } ,
   profilePicture: {
    type: String,
    required: false
   },
   otp: {
    type: String
   },
}, {
    timestamps:true
})

const userModel = mongoose.model('Users',userSchema)

module.exports = userModel