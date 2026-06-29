import apiSlice from "../api/apiSlice";

export const reportApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        reportsList: builder.query({
            query: () => ({
                url: '/payments/reports',
                method: 'GET',
                credentials: "include",
            }),
            providesTags: ["Reports"],
        }),
    }),
});

export const {
    useReportsListQuery,

} = reportApi;
