// src/services/jwtService.ts
// import jwtDecode from 'jwt-decode';
import {jwtDecode} from 'jwt-decode';

interface JwtPayload {
  upn: string;
  name: string;
  idtyp: string;
  exp: number; // Expiration time
  iat: number; // Issued at time
  sub: string; // Subject

  // Añade otros campos específicos del token
}

export const decodeToken = (token: string): JwtPayload | null => {
  try {
    const decoded: JwtPayload = jwtDecode<JwtPayload>(token);
    return decoded;
  } catch (error) {
    console.error("Error decoding JWT:", error);
    return null;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const decoded = decodeToken(token);
  
  if (!decoded) {
    return true;
  }

  const currentTime = Date.now() / 1000; // Convertir a segundos
  return decoded.exp < currentTime;
};
