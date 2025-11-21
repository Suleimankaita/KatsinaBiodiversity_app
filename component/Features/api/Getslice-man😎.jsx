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
    }),

    resend_otp:builder.mutation({
        query:(({id,deviceName})=>({
            method:"POST",
            url:'/otp/resend',
            body:{id,deviceName}
        }))
    }),
    Regs:builder.mutation({
        query:(({username,password,firstname,lastname,state,localGov,street_name,phone,email})=>({
            url:'/Regs',
            method:'POST',
            body:{username,password,firstname,lastname,state,localGov,street_name,phone,email}
        }))

    }),
    Login:builder.mutation({
        query:(({username,password,firstname,lastname,state,localGov,street_name,phone,email})=>({
            url:'/Auth/logs',
            method:'POST',
            body:{username,password,firstname,lastname,state,localGov,street_name,phone,email}
        }))

    })
    
}))
 })

export const {useGetUsersQuery,usePostimgMutation,useResend_otpMutation,useRegsMutation,useLoginMutation}=extendedApi;

 const all=extendedApi.endpoints.getUsers.select();
 
 const selector=createSelector(all,res=>res?.data)

 export const {
    selectAll,
    selectById,
    selectIds
 }=init.getSelectors(state=>selector(state)??postadaper);
