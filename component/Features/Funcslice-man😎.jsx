import {createSlice} from "@reduxjs/toolkit"

const initialState={
    token:'',
    route_name:'',
    security:false,
    theame:'auto',
    Speacies_route:null,
    Roles:'Admin',

}

const AuthSlice=createSlice({
    name:'Auth',
    initialState,
    reducers:{

        set_token:(state,action)=>{
            state.token=action.payload
        },
        setroute:(state,action)=>{
            state.route_name=action.payload
        },
        settheame:(state,action)=>{
            state.theame=action.payload
        },
        setsecurity:(state,action)=>{
            state.security=action.payload
        },
        setSpeacies_route:(state,action)=>{
            console.log(action.payload)
            state.Speacies_route=action.payload
        },

    }
})

export const {set_token,setroute,settheame,setsecurity,setSpeacies_route}=AuthSlice.actions;

export const get_token=(state)=>state.Auth.route_name;

export const get_route=(state)=>state.Auth.route_name;

export const get_theame=(state)=>state.Auth.theame;

export const get_security=(state)=>state.Auth.security;

export const getSpeacies_route=(state)=>state.Auth.Speacies_route;

export const get_role=(state)=>state.Auth.Roles;


export default AuthSlice.reducer;