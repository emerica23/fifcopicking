import { create } from "zustand";
import { User } from "../../../domain/entities/user";
import { AuthStatus } from "../../../infraestructure/interfaces/auth.status"
import { authLogin } from "../../../actions/auth/auth";
import { decodeToken } from "../../../services/jwtService";


export interface AuthState {
    status:AuthStatus;
    token?: string;
    user?: User;

    login: (email:string, password: string) => Promise<boolean>;    
}

export const useAuthStore = create<AuthState>()( (set, get)=>({
    status:'checking',
    token: undefined,
    user: undefined,
   
    login: async () =>{
        const resp = await authLogin();
        if (!resp){
            set({ status: 'unauthenticated', token: undefined, user:undefined});
            return false;
        }
        console.log("RESPUESTA: ", resp);
        // TODO: Save token and user in storage        
        
        set({ status:'authenticated', token:resp.token, user:resp.user});
        return false;
    }
}))
