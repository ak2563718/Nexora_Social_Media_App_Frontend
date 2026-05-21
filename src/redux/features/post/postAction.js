import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/api";
import axios from 'axios'


export const createPost = createAsyncThunk(
    'Post/Create',
    async( postdata, { rejectWithValue})=>{
        try {
            const { data } = await api.post(`/createpost`,postdata,{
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


export const getallPosts = createAsyncThunk(
    'post/getall',
    async( pageno , { rejectWithValue})=>{
        try {
            const { data } = await axios.get(`http://localhost:3300/api/getallposts?page=${pageno}&limit=5`,{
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


export const getpostbyId = createAsyncThunk(
    'post/getpostbyId',
    async( postId , { rejectWithValue })=>{
        try {
            const { data } = await api.get(`/getsinglepost/${postId}`,{
                headers:{'Content-Type':"application/json"},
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