const mongoose = require('mongoose')
const validator = require('validator')

const userSchema = new mongoose.Schema({
    firstName : {
        type : String,
        minLength : 2,
        maxLength : 10,
        required : true,
        trim : true
    },
    lastName : {
        type : String,
        minLength : 2,
        maxLength : 10,
        trim : true
    },
    username : {
        type : String,
        minLength : 2,
        maxLength : 12,
        required : true,
        unique : true,
        immutable : true
    },

    email : {
        type : String,
        required : true,
        validate : (email)=>{
            const isValidEmail = validator.isEmail(email)
            if(!isValidEmail){
                throw new Error('Invalid Email')
            }
        }
    },

    password : {
        type : String,
        required : true
    },

    dateOfBirth : {
        type : String,
        required : true,
        validate : (val)=>{
            const isValidDOB = validator.isDate(val)
            if(!isValidDOB)
            {
                throw new Error("Invalid Date, use YYYY/MM/DD or YYYY-MM-DD")
            }
        },
        immutable : true
    },
    role : {
        type: String,
        enum : ['Admin','Publisher','Reviewer','Moderator']
    }

})

const User = mongoose.model('user',userSchema)

module.exports = {
    User
}