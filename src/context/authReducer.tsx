import {Usuario} from '../interfaces/appInterfaces';

export interface AuthState {
  status: 'checking' | 'authenticated' | 'not-authenticated';
  token: string | null;
  estado: string | null;
  errorMessage: string;
  user: Usuario | null;
  onLine: 'online' | 'offline';
}

type AuthAction =
  | {type: 'signUp'; payload: {token: string; user: Usuario; estado: string}}
  | {type: 'addError'; payload: string}
  | {type: 'removeError'}
  | {type: 'notAuthenticated'}
  | {type: 'mante'; payload: {user: Usuario}}
  | {type: 'logout'};

export const authReducer = (
  state: AuthState,
  action: AuthAction,
): AuthState => {
  switch (action.type) {
    case 'addError':
      return {
        ...state,
        user: null,
        status: 'not-authenticated',
        token: null,
        errorMessage: action.payload,
        onLine: 'offline',
      };
    case 'removeError':
      return {
        ...state,
        errorMessage: '',
      };
    case 'signUp':
      console.log('autReducer case signUp');
      return {
        ...state,
        user: action.payload.user,
        status: 'authenticated',
        token: action.payload.token,
        estado: action.payload.estado,
        errorMessage: '',
        onLine: 'online',
      };
    case 'mante':
      return {
        ...state,
        user: action.payload.user,
        status: 'authenticated',
        errorMessage: '',
        onLine: 'online',
      };
    case 'logout':
    case 'notAuthenticated':
      return {
        ...state,
        status: 'not-authenticated',
        token: null,
        user: null,
        estado: null,
        errorMessage:'',
        onLine: 'offline',
      };
    default:
      return state;
  }
};
