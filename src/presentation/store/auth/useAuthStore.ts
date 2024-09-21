import { create } from "zustand";
import { User } from "../../../domain/entities/user";
import { AuthStatus } from "../../../infraestructure/interfaces/auth.status"
import { authCheckStatus, authLogin } from "../../../actions/auth/auth";
import { decodeToken } from "../../../services/jwtService";
import { StorageAdapter } from "../../../config/adapters/storage-adapter";
import { Alert } from "react-native";


export interface AuthState {
    status:AuthStatus;
    token?: string;
    user?: User;

    login: () => Promise<boolean>;
    checkStatus: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()( (set, get)=>({
    status:'checking',
    token: undefined,
    user: undefined,
   
    login: async () =>{
        try{
            const resp = await authLogin();
            if (!resp){
                set({ status: 'unauthenticated', token: undefined, user:undefined});
                return false;
            }
            // TODO: Save token and user in storage        
            await StorageAdapter.setItem('token', resp.token);
            const storedToken = await StorageAdapter.getItem('token');
            console.log('Storage Token', storedToken);
            set({ status:'authenticated', token:resp.token, user:resp.user});
            return true;
        }catch(error){
            console.log({error});
            return false;
        }
    },

    checkStatus: async () => {
        const resp = await authCheckStatus();
        
        if (!resp){
            set({ status: 'unauthenticated', token: undefined, user:undefined});
            return;
        }
        
        await StorageAdapter.setItem('token', resp.token);
        set({ status:'authenticated', token:resp.token, user:resp.user});
}

}))
