import apiSlice from "../api/apiSlice";

export const contractApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
         sendMessage: builder.mutation({
            query: (data) => ({
                url: "/contact/request",
                method: "POST",
                body: data,
                credentials: "include",
            }),
        }),
    }),
});

export const {useSendMessageMutation} = contractApi;
