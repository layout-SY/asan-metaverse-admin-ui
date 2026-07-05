import { jwtDecode } from "jwt-decode";

export const getJwtTokenStatus = (token: string): { isValid: boolean; isActive: boolean; data?: any } => {
  try {
    const decoded: any = jwtDecode(token);
    if (!decoded.exp) return { isValid: false, isActive: false };
    const now = Math.floor(Date.now() / 1000);
    return { isValid: true, isActive: decoded.exp > now, data: decoded };
  } catch (err) {
    console.error(err);
    return { isValid: false, isActive: false };
  }
};
