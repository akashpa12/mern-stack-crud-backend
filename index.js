const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
//const Users = require("./model/userModel")
const User = require("./model/userModel")



const app = express();
app.use(cors());
app.use(express.json())

mongoose.connect("mongodb+srv://projectakash28:akash123@cluster0.13qv9.mongodb.net/SampleDB?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error("DB connection error:", err));



    //Add a user

const create = async (req, res) => {
    try {
        const newUser = new User(req.body);
        const { email } = newUser;

        const userExist = await User.findOne({ email })
        if (userExist) {
            return res.status(400).json({ message: "User already existe." })

        }
        const saveData = await newUser.save();
        res.status(200).json(saveData);

    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }
}
 

//get all user

const getAllUsers = async (req, res) => {
    try {
        const userData = await User.find();
        if (!userData || userData.length === 0) {
            return res.status(404).json({ message: "User data not found." });
        }
        res.status(200).json({ userData });
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }
}

//search user
const getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "User not found" })
        }
        res.status(200).json(userExist)
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })
    }
}
//update user
const update = async (req, res) => {
    try {
        const { id } = req.params;
        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "User not found!" })
        }
        const updatedData = await User.findByIdAndUpdate(id, req.body, {
            new: true
        })
        res.status(200).json(updatedData)
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })

    }
}

//delete
const userDelete = async (req, res) => {
    try {
        const {id} = req.params;
        const userExist = await User.findById(id);
        if(!userExist){
            return res.status(404).json({errorMessage:error.message})
        }
        await User.findByIdAndDelete(id)
        res.status(200).json({message:"User deleted Successfully."})
    } catch (error) {
        res.status(500).json({ errorMessage: error.message })

    }
}


app.post("/user", create)
app.get("/users", getAllUsers)
app.get("/search/user/:id", getUserById)
app.put("/update/user/:id", update)
app.delete("/delete/user/:id",userDelete)


app.listen(8081, () => { console.log("Server Running...") })