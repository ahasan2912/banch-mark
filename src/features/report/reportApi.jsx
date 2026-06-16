import apiSlice from "../api/apiSlice";

export const viewReportApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        allReportList: builder.query({
            query: (projectId) => ({
                url: `/projects/:${projectId}/report/view`,
                method: "GET",
                credentials: "include",
            }),
            providesTags: ["Reports"]
        }),
    }),
});

export const {
    useAllReportListQuery
} = viewReportApi;
