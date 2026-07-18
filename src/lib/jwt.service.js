import jwt from "jsonwebtoken";

export const jwtConfig =  {
    createAccessToken: (payload) => jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, {expiresIn: "5m"}),
    parseAccessToken: (token) => jwt.verify(token, process.env.ACCESS_TOKEN_KEY),
    createRefreshToken: (payload) => jwt.sign(payload, process.env.REFRESH_TOKEN_KEY, {expiresIn: "60d"}),
    parseRefreshToken: (token) => jwt.verify(token, process.env.REFRESH_TOKEN_KEY), 
}