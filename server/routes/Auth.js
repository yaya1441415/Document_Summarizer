const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mongoose =  require('mongoose');
const session = require('express-session')


function requireAuth(req, res, next){
    if(!req.session || !req.session._id){
        return res.status(401).json({error:'Not authenticated'});
    }
    next();
}






const router = express.Router();


router.post('/logout', (req, res)=>{
    req.session.destroy(err => {
        if(err){
            console.error('Session destroy error:', err);
            return res.status(500).json({ error: 'Logout failed' });
        }

        res.clearCookie('connect.sid', {
            path: '/',
            httpOnly: true,      // must match your cookie settings
            sameSite: 'lax',     // or 'none' if you used that  
            secure: false        // true if you set secure: true in production
        });
        res.json({message: 'Logged out'});
    })

})


router.get('/profile', requireAuth, async (req, res)=>{
    try{
        const user = await User.findById(req.session._id).select('-password');
        if(!user){
            return res.status(404).json({error:"User not found"});

        }
        
        res.json(user);
    }catch(err){
        console.error(err);
        res.status(500).json({error:"ServerError"})
    }

})

router.post('/register', async(req, res) => {
    
    const {username, email, password} = req.body;

    if(!username || !email || !password){

        return res.status(400).json({error: "All feilds are required"})

    }



    try{
        
        const existingUser = await User.findOne({email})
        
        if(existingUser){
            
            return res.status(400).json({error: 'Email already registered'})

        }
        

       

        const salt = await bcrypt.genSalt(10); 
        console.log("1")       
        const hashedPassword = await bcrypt.hash(password, salt) 
        console.log("2")       
        const user = new User({username, email, password:hashedPassword})
        console.log("3")        
        const savedUser = await user.save();
        console.log("4")
        

        res.json({
            message: 'User registered successfully',
            user:{

                _id: savedUser._id,
                username: savedUser.username,
                email: savedUser.email

            }
        })



    }catch(err){
        console.error(err.message)

        res.status(400).json({error:'Error registering user'})

    }



})


router.post('/login', async(req, res) => {
    const {email, password }= req.body;
    const user = await User.findOne({email});
    

    if(!user){
        return res.status(400).json({error: "user Not Found"})
    }

    const validPassowrd = await bcrypt.compare(password, user.password);
    

    if(!validPassowrd){
        return res.status(400).json({error: "wrong Password"})

    }

    const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );
    req.session._id=user._id;
    res.json({ token, username: user.username, score: user.score });
    
})

module.exports = router;