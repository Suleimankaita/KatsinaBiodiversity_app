import { createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import apislice from "./apislice";

const init=createEntityAdapter()

const postadaper=init.getInitialState()

 const extendedApi=apislice.injectEndpoints({
    endpoints:((builder)=>({
        getUsers:builder.query(()=>({
        query:()=>'/users',
        
        transformResponse:(res)=>{
            const man=res.map(ress=>{
                const id=ress._id
                return id
            })
            init.setAll(postadaper,man)
        },

        providesTags:(result,err,arg)=>{
            if(result?.id){
                    return [{type:'Buy',id:'List'},...result?.ids.map(res=>({type:'buy',res}))]
                
            }else{
                    return[{type:"Buy",id:"LIST"}]

            }
        }

    })),

    postimg:builder.mutation({
        query:({img,id})=>(({
            method:'POST',
            url:'/profile',
            body:img
        }))
    })
    
}))
 })

export const {useGetUsersQuery,usePostimgMutation}=extendedApi;

 const all=extendedApi.endpoints.getUsers.select();
 
 const selector=createSelector(all,res=>res?.data)

 export const {
    selectAll,
    selectById,
    selectIds
 }=init.getSelectors(state=>selector(state)??postadaper);
