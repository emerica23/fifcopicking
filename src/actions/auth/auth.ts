import { useCallback } from "react";
import { User } from "../../domain/entities/user";
import type { AuthResponse } from "../../infraestructure/interfaces/auth.responses";
import { decodeToken } from "../../services/jwtService";
import { AuthManager } from './AuthManager';
import { revoke } from "react-native-app-auth";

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
        console.log("Token decodificado:", decoded);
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
        console.log('Llamando a authCheckStatus.....');
        
        const data =  await AuthManager.getAccessTokenAsync();
        if (data?.token != null){
            const decoded = decodeToken(data.token);
            const authResponse: AuthResponse = {
                id: '123',
                upn: decoded?.upn || '',
                name: decoded?.name || '',
                idtyp: decoded?.idtyp || '',
                token: data?.token,
            };
            const respuesta = returnUserToken(authResponse);
            return respuesta;
        } else {
              const authResponse: AuthResponse = {
                id: '',
                upn: '',
                name: '',
                idtyp: '',
                token: '',
            };
            const respuesta = returnUserToken(authResponse);
            return respuesta;
            // return null;

        }


    }catch(error){
        console.log({error});
        return null;
    }
};
