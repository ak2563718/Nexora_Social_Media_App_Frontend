import { createSlice } from "@reduxjs/toolkit";
import { userCheckSession, userLogin, userLogout, userSignup } from "./authAction";


const initialState ={
    users:[],
    user:{},
    loading:false,
    message:null,
    error:null,
    islogin:false,
    token: null,
}

const authSlice = createSlice({
    name:'user',
    initialState,
    reducers:{
        clearmessage:(state)=>{
            state.message = null;
            state.error = null;
        },
        setAccessToken:(state, action)=>{
            state.token = action.payload;
            state.islogin = Boolean(action.payload);
        },
        logout:(state)=>{
            state.user = {};
            state.islogin = false;
            state.token = null;
        }
    },
    extraReducers:(builder)=>{
        
        // 1. User Signup 
        builder.addCase(userSignup.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userSignup.fulfilled,(state, action)=>{
            state.loading = false;
            state.message = action.payload.message;
        }).addCase(userSignup.rejected,(state, action)=>{
            state.loading = false;
            state.error = action.payload;
        });


        // 2. User Login
        builder.addCase(userLogin.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userLogin.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.user = action.payload.user;
            state.token = action.payload.accessToken;
            state.islogin = true;
        }).addCase(userLogin.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 3. User Check-Session
        builder.addCase(userCheckSession.pending,(state)=>{
            state.loading = true;
        }).addCase(userCheckSession.fulfilled,(state,action)=>{
            state.loading = false;
            state.user = action.payload.user;
            state.token = action.payload.accessToken;
            state.islogin = true;
        }).addCase(userCheckSession.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
            state.islogin = false;
        });

        // 4. User Logged out
        builder.addCase(userLogout.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userLogout.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.islogin = false;
            state.token = null;
        }).addCase(userLogout.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        })

    }
})

export const { clearmessage, setAccessToken, logout  } = authSlice.actions
export default authSlice.reducer;
