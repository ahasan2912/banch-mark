import Cookies from "js-cookie";
import { baseQuery } from "./apiSlice";
import { userLoggedOut } from "../auth/authSlice";

export const baseQueryWithErrorHandling = async (args, api, extraOptions) => {
    const result = await baseQuery(args, api, extraOptions);

    if (result.error?.status === 401 && result.error?.data?.message === 'Token expired') {
        Cookies.remove("accessToken", {
            path: "/",
        });
        api.dispatch(userLoggedOut());
        api.dispatch(api.util.resetApiState());
        window.location.href = "/login";
    }
    return result;
};