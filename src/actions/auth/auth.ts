import { User } from "../../domain/entities/user";
import type { AuthResponse } from "../../infraestructure/interfaces/auth.responses";
import { decodeToken } from "../../services/jwtService";
import { AuthManager } from './AuthManager';

const returnUserToken = (data: AuthResponse) => {
    const user: User = {
        id: data.id,
        upn: data.upn,
        name: data.name,
        idtyp: data.idtyp            
    };

    return {
        user: user,
        token: data.token,
    };
};

// export const authLogin = async(email:string, password:string) =>{
export const authLogin = async() =>{

    try{
        const data = await AuthManager.signInAsync();
        const decoded = decodeToken(data.accessToken);

        const authResponse: AuthResponse = {
            id: '123',
            upn: decoded?.upn || '',
            name: decoded?.name || '',
            idtyp: decoded?.idtyp || '',
            token: data.accessToken,
        };
        const respuesta = returnUserToken(authResponse);
        return respuesta;
    }catch (error){
        console.log(error);
        return null;
    }
};

export const authCheckStatus = async() => {
    try{
        const resp =  await AuthManager.getAccessTokenAsync();
        return resp;
    }catch(error){
        console.log({error});
        return null;
    }
};
