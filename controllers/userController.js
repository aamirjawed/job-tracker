import User from "../models/User";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'

export const SignUp = async (data) => {
    try {
        const { name, email, phone, password, currentCompany, role } = data;

        if (!name || !email || !password) {
            throw new Error("Missing required fields")
        }

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            throw new Error("User already exists")
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = await User.create({
            name,
            email,
            phone,
            password: hashedPassword,
            currentCompany,
            role
        })

        const userObj = user.toObject();
        delete userObj.password;
        return userObj;
    } catch (error) {
        console.log("Error in user signup in user controller", error)
        throw error
    }
}

export const SignIn = async (data) => {

    try {
        const { email, password } = data;

        if (!email || !password) {
            throw new Error("Missing required fields")
        }

        const user = await User.findOne({ email }).select("+password")

        if (!user) {
            throw new Error("User not found")
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            throw new Error("Invalid password")
        }

        const userObj = user.toObject();

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        )
        delete userObj.password;

        return { user: userObj, token };

    } catch (error) {
        console.log("Error in user signin in user controller", error)
        throw error
    }
}