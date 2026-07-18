import { ClientError, globalError } from "shokhijakhon-error-handler"
import { UserModel } from "../models/index.js";
import { compare, hash } from "bcrypt";
import { jwtConfig } from "../lib/jwt.service.js";
import { otpGenerator } from "../utils/otp/otp.generator.js";
import { emailService } from "../lib/mail.service.js";

export default {
    async REGISTER(req, res) {
        try {
            const newUser = req.body;
            const checkUser = await UserModel.findOne({ where: { email: newUser.email } });
            if (checkUser) throw new ClientError('User already exists', 400);

            const { otp, otpTime } = otpGenerator();
            await emailService(newUser.email, otp);

            const hashedPassword = await hash(newUser.password, 10);
            await UserModel.create({
                firstname: newUser.firstname,
                lastname: newUser.lastname,
                email: newUser.email,
                password: hashedPassword,
                is_admin: newUser.is_admin || false,
                otp,
                otpTime,
                is_verified: false
            });

            return res.status(201).json({ message: "User successfully registered! Please check your email.", status: 201 })
        } catch (err) {
            return globalError(err, res);
        }
    },
    async VERIFY (req, res) {
        try{
            const userData = req.body;

            const checkUser = await UserModel.findOne({where: {email: userData.email}});
            if(!checkUser) throw new ClientError('User not found', 404);

            const currentData = Date.now();
            if (currentData > new Date(checkUser.otpTime).getTime()) {
                await UserModel.update({ otp: null }, { where: { email: userData.email } });
                throw new ClientError('OTP expired', 400);
            }

            if (checkUser.otp != userData.otp) {
                throw new ClientError('OTP invalid', 400);
            }
            await UserModel.update({ is_verified: true, otp: null }, { where: { email: userData.email } });
            return res.json({ message: "User successfully verified. Please login", status: 200 });
        }catch(err){
            return globalError(err, res);
        }
    },
    async LOGIN(req, res) {
        try {
            const userData = req.body;
            const checkUser = await UserModel.findOne({where: {email: userData.email}});
            if(!checkUser) throw new ClientError('User not found', 404);
            if(!checkUser.is_verified) throw new ClientError('User not verified', 400);
            const comparePassword = await compare(userData.password, checkUser.password);
            if(!comparePassword) throw new ClientError('User not found', 404);
            const payload = { user_id: checkUser.id, is_admin: !!checkUser.is_admin };
            const accessToken = jwtConfig.createAccessToken(payload);
            const refreshToken = jwtConfig.createRefreshToken(payload);
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                maxAge: ((60 * 60 * 1000) * 24) * 60
            });
            res.json({massage: "User successfully logged in", status: 200, accessToken})
        } catch (err) {
            return globalError(err, res);
        }
    }
}
