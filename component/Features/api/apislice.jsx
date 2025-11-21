import {fetchBaseQuery,createApi} from '@reduxjs/toolkit/query/react'

const apislice=createApi({
    reducerPath:'api',
    baseQuery:fetchBaseQuery({baseUrl:'http://172.20.10.2:3000'}),
    tagTypes:['post'],
    endpoints:(builder)=>({})
    
})


export default apislice;