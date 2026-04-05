import { postApi } from "../api";
import { API_ENDPOINTS } from "../endpoint";

export const signup = async (data) => {
    return postApi(API_ENDPOINTS.SIGNUP, data);
}

export const signin = async (data) => {
    return postApi(API_ENDPOINTS.SIGNIN, data);
}