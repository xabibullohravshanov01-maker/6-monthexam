import { ClientError, globalError } from "shokhijakhon-error-handler"

export const checkAdminGuard = (req, res, next) => {
    try{
        if(!req.user.is_admin) throw new ClientError('You are not admin', 403);
        return next();
    }catch(err){
        return globalError(err, res)
    }
}