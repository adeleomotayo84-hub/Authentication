const jwt = require('jsonwebtoken')
const userModel = require('../model/user')
const bcrypt = require('bcrypt')
const sendEmail = require('../utils/email.js')
const otp_generator = require('otp-generator')

exports.signUp = async(req, res)=>{
    try {
        const  {firstName,lastName, email,password,confirmPassword} = req.body    
          const user = await userModel.findOne({email: email.toLowerCase()})
       
       if(password !== confirmPassword)
        return res.status(400).json({
            message:'password does not match'
        })
       
          if(user) {
            res.status(400).json({
                message: `User with email:${email} already exists`
            })
     }
    const saltedRounds = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password,saltedRounds)
   
   const otp = otp_generator.generate(6, {lowerCaseAlphabets:false, upperCaseAlphabets:false, specialChars:false})
   
   
     const data = {
        firstName,
        lastName,
        email: email.toLowerCase(),
        password: hashedPassword,
        otp
    }
    
const newUser = await userModel.create(data)

   const emailContent = {
    name: newUser.firstName,
    email: newUser.email,
    subject:'welcome to Kora Hq',
    htmlContent: `<html><head></head><body><p>Hello ${newUser,firstName},</p>we are thrilled to have you onboard,please use OTP below to verify your account.<br> <h1>${otp}</h1></p></body></html>`
   }
   
    await sendEmail(emailContent)
   
    res.status(201).json({
        message:'user created successfully',
        data: newUser
    })
    } catch (error) {
      res.status(500).json({
        message:error.message
      })  
    }
}
exports.verifyEmail = async(req,res)=> {
    try {
        const {email, otp} = req.body
        const user = await userModel.findOne({email: email.tolowerCase()});
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        if(user.otp !== otp) {
            return res.status(400).json({
                message: "Invaid OTP"
            })
        }
        
        user.isverified = true
        user.status = "active"
        user.otp = null

        await user.save()
       
        res.status(500).json({
            message: "Account verification Successful"
        })
  
    } catch (error) {
       res.status(500).json({
        message: error.message
       }) 
    }
}

exports.login = async(req, res)=> {
    try {
        const {email, password} = req.body
        const user = await userModel.findOne({email:email.toLowerCase()})

        if(!user) {
            res.status(400).json({
                message: `user with email: ${email} does not exist`
            })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password)

        if (isPasswordCorrect == false) {
            res.status(400).json({
                message:'Invalid Password'
            })
        }
       
       if (user.isverified == false) {
        res.status(400).json({
            message: 'please verify your email before logging in'
        })
       }
       
        const token = jwt.sign({ id: user._id },process.env.JWT_SECRET, {expiresIn: "1d" });
           
             res.status(200).json({
            message: "Login successful",
            token,
            data: {
            id: user._id,
          firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        isverified: user.isverified,
        isOnboarded: user.isOnboarded,
            }

        })
    } catch (error) {
       res.status(500).json({
        message:error.message
       })
    }
}


exports.forgotPassword = async (req, res) => {
    try {
        const {email} = req.body
        const user = await userModel.findOne({email: email.toLowerCase()})
        if(!user) {
            return res.status(400).json({
                message: "user not found"
            })
        }
    
        const otp = otp_generator.generate(6,{
            lowerCaseAlphabets: false,
            upperCaseAlphabets: false,
            specialChars: false,
        })
    const emailContent = {
        subject: "password reset",
        email,
        name:user.firstName,
        htmlContent: `<html><head></head><body><p>Hello ${user.firstName},</p>A password reset was requested ,below is ur otp .If you didn't make this request, please ignore this email <br> <h1>${otp}</h1></p></body></html>`
    }
    user.otp = otp
    await sendEmail(emailContent)
    await user.save()

    res.status(200).json({
        message: "Password reset OTP sent successfully"
    })
    } catch (error) {
    res.status(500).json({
        message: error.message
    })  
    }
}

exports.resetPassword = async(req, res)=>{
    try {
        const {email, otp, newPassword, confirmPassword} = req.body
        const user = await userModel.findOne({email: email.toLowerCase()})
            if(!user){
                return res.status(404).json({
                    message: "user not found"
                })
            }
        if(user.otp !== otp){
            return res.status(401).json({
                message: "invalid otp"
            })
        }
        if(newPassword !== confirmPassword){
            return res.status(400).json({
                message: "confirm password does not match"
            })
        }

        const saltedRounds = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(newPassword,saltedRounds)
        user.password = hashedPassword
        user.otp = null
        await user.save()

        res.status(200).json({
            message: "password reset successful"
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}




exports.Onboarding = async (req, res) => {
  try {
    if (req.user.isOnboarded) {
      return res.status(400).json({
         message: "Onboarding already completed"
         });
    }

    const { phoneNumber, gender, dateOfBirth, profilePicture } = req.body;

    const updates = {                                   
      phoneNumber,
      gender,
      dateOfBirth,
      isOnboarded: true,
    };
    if (profilePicture) updates.profilePicture = profilePicture;

    const user = await userModel
      .findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true })
      .select("-password -otp");

    res.status(200).json({
      message: "Onboarding completed successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = req.user;

    res.status(200).json({
      message: "Profile retrieved successfully",
      data: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        gender: user.gender,
        dateOfBirth: user.dateOfBirth,
        profilePicture: user.profilePicture,
        isVerified: user.isverified,   
        isOnboarded: user.isOnboarded,
      },
    });
  } catch (error) {
    res.status(500).json({
         message: error.message
         });
  }
};