const express = require('express')
const router = express.Router()
const validator = require('validator')
const bcrypt = require('bcrypt')
const { User } = require('../models/User')
const jwt = require('jsonwebtoken')

router.post('/signup',async(req,res)=>{
    console.log(req.body)
    try {
        const { firstName, lastName, email, username, dateOfBirth, password } = req.body

        if(!firstName || !lastName){
            throw new Error('Please Enter Your Name...')
        }

        if(!username){
            throw new Error('Please enter username')
        }

        const isValidEmail = validator.isEmail(email)
        if(!isValidEmail){
            throw new Error('Please Enter a Valid Email')
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const foundUser = await User.findOne({username})

        if(foundUser){
            throw new Error('User Already Exists...')
        }

        const createdUser = await User.create({firstName, lastName, email, username, dateOfBirth, password: hashedPassword })

        res.status(201).json({msg:'user created', createdUser})

    } catch (error) {
        res.status(400).json({error : error.message})
    }
})

router.post('/login', async (req,res)=>{
    try {
        const {username, password } = req.body

        if(!username || !password){
            throw new Error('Please Enter Both Details...')
        }

        const foundData = await User.findOne({username})

        if(!foundData){
            throw new Error('User does not exists')
        }

        const isValidUser = await bcrypt.compare(password, foundData.password)

        if(!isValidUser){
            throw new Error('Please Enter your correct password...')
        }

        // console.log(foundData)

        const token = jwt.sign({id: foundData._id}, process.env.JWT_SECRET)

        res.cookie('loginToken', token, {maxAge:24*60*60*1000})
            .status(200).json({msg:'User Logged In', foundData})


    } catch (error) {
        res.status(400).json({error: error.message})
    }
})

router.post('/logout',(req,res)=>{
    res.cookie('loginToken',null)
})


module.exports = {
    AuthRouter : router
}