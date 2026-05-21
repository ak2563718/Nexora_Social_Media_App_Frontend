import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/api";


export const manageVotes = createAsyncThunk(
    'Vote/manage',
    async( {vote,postId} , { rejectWithValue })=>{
       try {
            const { data } = await api.post(`/managevote/${postId}`,vote,{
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


export const countVotes = createAsyncThunk(
    'vote/count',
    async( postId , {rejectWithValue})=>{
        try {
            const { data } = await api.get(`/countvote/${postId}`,{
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
