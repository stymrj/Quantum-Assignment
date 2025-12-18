const jwt = require('jsonwebtoken')
const { User } = require('../models/User')

const isLoggedIn = async(req,res,next)=>{
    try {
        const { loginToken } = req.cookies

        const founObj = jwt.verify(loginToken, process.env.JWT_SECRET) // id : _id

        const foundUser = await User.findOne({_id : founObj.id})

        if(!foundUser){
            throw new Error('User Not loggeed in...')
        }

        req.user = foundUser

        next()


    } catch (error) {
        res.status(400).json({error:error.message})
    }
}

module.exports = {
    isLoggedIn
}