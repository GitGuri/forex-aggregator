const jwt = require('jsonwebtoken');
const User = require('../../database/models/user.model');
const secrets = require('../../config/secrets');

const generateToken = (id) => {
    return jwt.sign({id},
        secrets.jwtSecret, {expiresIn: '1h'}
    );
};

exports.signup = async(req,res) => {
    try{
        const {username , password} = req.body;
        
        const existingUser = await User.findOne({username});
        if (existingUser) {
            return res.status(400).json({error: 'Username already exists'});
        }
        
        const user = new User({ username, password});
        await user.save();
        const token = generateToken(user._id);
        res.status(201).json({token, message: 'User created successfully'});
    }catch(err){
        console.error('Signup error:', err);
        res.status(400).json({error: 'Invalid input or server error'});
    }
}

exports.login  = async(req, res) => {
    try{
        const {username, password} = req.body;

        const user = await User.findOne({username});
        if (!user || !(await user.comparePassword(password))){
            return res.status(401).json({error: 'Invalid Credentials'});
        }
        const token = generateToken(user._id);
        res.json({token, message: 'Login successful'});
    }catch(err){
        console.error('Login error:', err);
        res.status(500).json({error:'Internal Server error'});
    }
}