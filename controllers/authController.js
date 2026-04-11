
const User = require('../models/user');
const bcrypt = require('bcrypt');
const sendEmail = require('../utils/email');
const jwt = require('jsonwebtoken');
const nodeEnv = process.env.NODE_ENV || "development";


const authController = {
    register: async (req, res) => {
        try{

            // get the details from the request body
            const { name, email, password } = req.body;

            // check if the user already exists
           const existingUser = await User.findOne({ email });
           if(existingUser){
            return res.status(400).json({ message: 'User already exists' });
           }
           
           // password hashing

           const hashedPassword = await bcrypt.hash(password, 10);

           //To create a new user
           const newUser =  new User({
                                                 name,
                                                 email,
                                                 password: hashedPassword
                                   });
           

           //save the user to the database
          await newUser.save();

          //send email to the user

          await sendEmail(email,'welcome to our app','Thank you for registering! ');

            res.status(201).json({ message: 'User Registration successful' });
        }catch (error)  {
            res.status(500).json({message : 'error Registering user...' , error: error.message});
        }
    },

    login : async (req, res) => {
        try{
            const { email, password } = req.body;

            //find the user by email
            const user = await User.findOne({ email });
            if(!user){
                return res.status(400).json({message : 'Email does not exist '});
            }
            //compare the password
            const isMatch = await bcrypt.compare(password, user.password);
            if(!isMatch){
                return res.status(400).json({message : 'Invalid password'});
            }

            const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });


            //set the token as a cookie
           res.cookie('token', token, { 
                       httpOnly: true,
                       secure: nodeEnv === 'production',
                       sameSite: nodeEnv === 'production' ? 'none' : 'lax',
                       maxAge: 24 * 60 * 60 * 1000
           });
            
           return res.status(200).json({
            message : 'Login successful',
            user : {
                id : user._id,
                name : user.name,
                email : user.email,
                role : user.role,

            }

        });   
        } catch(error){
               res.status(500).json({message : 'error logging in ...',error : error.message})
        }
    },
    getMe : async (req,res) => {
        try { 
            //get the user id from the request object
            const userId = req.userId;

            //find the user by id
            const user = await User.findById(userId).select('-password');

            //if the user does nopt exits, return an error
            if(!user){  
                return res.status(404).json({message : 'User not found'});
            }

            //return the user details
            res.status(200).json({
                user : {
                    id : user._id,
                    name : user.name,
                    email : user.email,
                    role : user.role,
                }
            });



        } catch (error){
            res.status(500).json({message : 'error fetching user details ...', error : error.message});
        }

        
    },

    logout : (req,res) => {
        try {
            res.clearCookie('token', {
                httpOnly: true,
                secure: nodeEnv === 'production',   
                sameSite: nodeEnv === 'production' ? 'none' : 'lax'
            });
           return res.status(200).json({ message: 'Logout successful' });

        } catch (error){
            res.status(500).json({message : 'error logging out ...', error : error.message});
        }
    }
}


module.exports = authController;