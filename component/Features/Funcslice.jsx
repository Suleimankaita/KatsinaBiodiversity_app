import {createSlice} from "@reduxjs/toolkit"

const initialState={
    token:'',
    route_name:'',
    security:false,
    theame:'auto'

}

const AuthSlice=createSlice({
    name:'Auth',
    initialState,
    reducers:{

        set_token:(state,action)=>{
            state.token=action.payload
        },
        setroute:(state,action)=>{
            state.token=action.payload
        },
        settheame:(state,action)=>{
            state.theame=action.payload
        },
        setsecurity:(state,action)=>{
            state.security=action.payload
        },

    }
})

export const {set_token,setroute,settheame,setsecurity  }=AuthSlice.actions;

export const get_token=(state)=>state.Auth.token;

export const get_route=(state)=>state.Auth.route_name;

export const get_theame=(state)=>state.Auth.theame;

export const get_security=(state)=>state.Auth.security;


export default AuthSlice.reducer;