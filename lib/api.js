import { BASE_URL } from "../constants.js/config";

export const getApi = async (endpoint, body = null) => {
    const url = `${BASE_URL}/${endpoint}`;
    const options = {
        method: "GET",
        credentials: "include", // Required: tells browser to save/send cookies (httpOnly auth token)
        headers: {
            "Content-Type": "application/json",
        },
    };
    if (body) {
        options.body = JSON.stringify(body);
    }
    const response = await fetch(url, options);
    return response.json();
}

export const postApi = async (endpoint, body = null) => {
    const url = `${BASE_URL}/${endpoint}`;
    const options = {
        method: "POST",
        credentials: "include", // Required: tells browser to save/send cookies (httpOnly auth token)
        headers: {
            "Content-Type": "application/json",
        },
    };
    if (body) {
        options.body = JSON.stringify(body);
    }
    const response = await fetch(url, options);
    return response.json();
}