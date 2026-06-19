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
            invalidatesTags: ["Contracts"]
        }),
        allMessages: builder.query({
            query: ({ page = 1, limit = 10 }) => ({
                url: `/contact/request-list?page=${page}&limit=${limit}`,
                method: "GET",
                credentials: "include",
            }),
            providesTags: ["Contracts"]
        }),
        singleMessage: builder.query({
            query: (id) => ({
                url: `/contact/single/${id}`,
                method: "GET",
                credentials: "include",
            }),
            providesTags: (result, error, arg) => [
                { type: "Contract", id: arg },
            ],
        }),
        replyMessage: builder.mutation({
            query: (data) => ({
                url: "/contact/send-response-email",
                method: "POST",
                body: data,
                credentials: "include",
            }),
            invalidatesTags: ["Contracts"]
        }),
        resolvedMessage: builder.mutation({
            query: (id) => ({
                url: `/contact/resolve/${id}`,
                method: "PATCH",
                credentials: "include",
            }),
            invalidatesTags: ["Contracts"]
        })
    }),
});

export const { useSendMessageMutation, useAllMessagesQuery, useSingleMessageQuery, useReplyMessageMutation, useResolvedMessageMutation } = contractApi;
