import { ClientError, globalError } from "shokhijakhon-error-handler"
import { jwtConfig } from "../lib/jwt.service.js";

export const checkTokenGuard = (req, res, next) => {
    try{
        const authorization = req.headers.authorization;
        if(!authorization) throw new ClientError('Unauthorized', 401);
        const [type, token] = authorization.split(" ");
        if(type != "Bearer" || !token) throw new ClientError('Unauthorized', 401);

        req.user = jwtConfig.parseAccessToken(token);
        return next ();
    }catch(err){
        return globalError(err, res);
    }
}