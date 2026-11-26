import User from "../models/user.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export function createUser(req, res){

    const hashPassword = bcrypt.hashSync(req.body.password,10)

    const user = new User(
        {
            email : req.body.email,
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            password : hashPassword
        }
    )
    user.save().then(
        ()=>{
            res.json({
                message : "User Create Successfully"
            })
        }
    ).catch(
        ()=>{
            res.json({
                message : "User Creation Failed"
            })
        }
    )
}

export async function createUserAsync(req, res){ 
    const hashPassword = bcrypt.hashSync(req.body.password,10)

    const user = new User(
        {
            email : req.body.email,
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            password : hashPassword
        }
    )
    try {
        await user.save()
        res.json({
            message : "User Create Successfully"
        })
    } catch (error) {
        res.json({
            message : "User Creation Failed"
        })
    }
}

export function loginUser(req, res){
    User.findOne({
        email : req.body.email })
        .then(
            (user)=>{
                if(user == null){
                    res.json({
                        message : "User not found"
                    })
                }
                else{
                    const isPasswordValid = bcrypt.compareSync(req.body.password, user.password)
                    if(isPasswordValid){

                        const token = jwt.sign({
                            email : user.email,
                            firstName : user.firstName,
                            lastName : user.lastName,
                            role : user.role,
                            isEmailVerified : user.isEmailVerified
                        }, "i-computers-54!")

                        console.log(token)

                        res.json({
    message: "Login Success",
    token: token
});
                    }
                    else{
                        res.status(401).json({  // send error status code 401 for unauthorized access 
                            message : "Invalid Password"
                        })
                    }
                }
            }
        )
}



export function isAdmin(req){
    if(req.user == null){
        return false
    }
    if(req.user.role == "admin"){
        return true
    }
    else{
        return false
    }
}