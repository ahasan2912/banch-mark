import apiSlice from "../api/apiSlice";

export const paymentApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        paymentCreate: builder.mutation({
            query: (data) => ({
                url: "/payments/report-orders/checkout",
                method: "POST",
                body: data,
                credentials: "include",
            }),
        }),
    }),
});

export const {
    usePaymentCreateMutation,
    use
    
} = paymentApi;
