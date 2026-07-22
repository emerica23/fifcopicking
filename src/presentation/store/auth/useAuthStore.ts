import { create } from "zustand";
import { User } from "../../../domain/entities/user";
import { AuthStatus } from "../../../infraestructure/interfaces/auth.status"
import { authCheckStatus, authLogin } from "../../../actions/auth/auth";
import { decodeToken } from "../../../services/jwtService";
import { StorageAdapter } from "../../../config/adapters/storage-adapter";
import { Alert } from "react-native";
import { obtenerUserIdsap } from "../../../actions/products/obtenerUserIdSap";


export interface AuthState {
    status: AuthStatus;
    token?: string;
    user?: User;

    login: () => Promise<boolean>;
    checkStatus: () => Promise<void>;
    logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()( (set, get)=>({
    status:'checking',
    token: undefined,
    user: undefined,


    login: async () =>{
        console.log('Iniciando proceso Login ');
        try{
            const resp = await authLogin();
            console.log("RESPUESTA DEL AUTH LOGIN ", resp);
            if (!resp){
                set({ status: 'unauthenticated', token: undefined, user:undefined});
                return false;
            }
            const emailRegex = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i;
            if (emailRegex.test(resp.user.upn)) {
                const userName = resp.user.upn.split('@')[0];
                console.log("USERNAME", userName);
                const UserIdSap = await obtenerUserIdsap(userName);
                if (UserIdSap){
                    await StorageAdapter.setItem('token', resp.token);
                    await StorageAdapter.setItem('userName', resp.user.name);
                    await StorageAdapter.setItem('userId', UserIdSap);
    
                    const storedToken = await StorageAdapter.getItem('token');
                    const storedUserName = await StorageAdapter.getItem('userName');
                    const storedUserId = await StorageAdapter.getItem('userId');
    
                    console.log('Storage Token', storedToken);
                    console.log('Storage UserName', storedUserName);
                    console.log('Storage UserId', storedUserId);
                    set({ status:'authenticated', token:resp.token, user:resp.user});
                    return true;
                }else{
                    Alert.alert("No se encontro un usuario valido en SAP asignado al correo ingresado");
                    set({ status: 'unauthenticated', token: undefined, user:undefined});
                    return false;
                }    
            }else{
                Alert.alert("Correo invalido");
                set({ status: 'unauthenticated', token: undefined, user:undefined});
                return false;
            }
        }catch(error){
            console.log({error});
            Alert.alert("Error en el proceso de validacion del usuario", error && error.message ? String(error.message) : "Ocurrió un error inesperado");
            set({ status: 'unauthenticated', token: undefined, user:undefined});
            return false;
        }
    },

    checkStatus: async () => {
        const resp = await authCheckStatus();
        console.log('checkSatatus resp: ', resp);

        if (!resp){
            set({ status: 'unauthenticated', token: undefined, user:undefined});
            return;
        }
        
        await StorageAdapter.setItem('token', resp.token);
        set({ status:'authenticated', token:resp.token, user:resp.user});
    },

    logout: async () => {
        try{
            await StorageAdapter.removeItem('token');
            set({ status: 'unauthenticated', token: undefined, user:undefined});
        }
        catch( error){
            console.log(error);
        }
    }

}))
