import { testloApi } from "../../config/api/tesloApi"
import { User } from "../../domain/entities/user";
import type { AuthResponse } from "../../infraestructure/interfaces/auth.responses";

const returnUserToken = (data: AuthResponse) => {
    const user: User = {
        id: data.id,
        email: data.email,
        fullName: data.fullName,
        isActive: data.isActive,
        roles: data.roles,
    };

    return {
        user: user,
        token: data.token,
    };
};

export const authLogin = async(email:string, password:string) =>{

    email = email.toLowerCase();
    try{
        let { data } = await testloApi.post<AuthResponse>('auth/login',{
            email,
            password,
        });
        //data = {"user":"Giovanni","token":""};
        console.log('Respuesta de authlogin', data);
        
        return returnUserToken(data);
    }catch (error){
        console.log(error);
        return null;
    }
};
