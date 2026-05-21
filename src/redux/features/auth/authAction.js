import { createAsyncThunk } from "@reduxjs/toolkit";
import  axios  from 'axios';

const baseuri = 'http://localhost:3300/api'
export const userLogin = createAsyncThunk(
    'user/login',
    async( user, { rejectWithValue })=>{
        try {
            const {data} = await axios.post(`${baseuri}/login`,user,{
              headers:{'Content-Type':'application/json'},
              withCredentials:true,
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message)
            }
        }
    }
)


export const userSignup = createAsyncThunk(
    'user/signup',
    async( user , { rejectWithValue})=>{
        try {
            const {data} = await axios.post(`${baseuri}/signup`,user,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message)
            }
        }
    }
)


export const userLogout = createAsyncThunk(
    'User/Logout',
    async( _ , {rejectWithValue})=>{
        try {
           const { data } = await axios.get(`${baseuri}/logout`,{
            headers:{'Content-Type':'application/json'},
            withCredentials:true,
           }) 
           return data;
        } catch (error) {
           if(error.response){
            return rejectWithValue(error.response?.data?.message)
           } 
        }
    }
)

export const userCheckSession = createAsyncThunk(
    'User/Session',
    async( _ , { rejectWithValue })=>{
        try {
            const { data } = await axios.get(`${baseuri}/check-session`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message)
            }
        }
    }
)