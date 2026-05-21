import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/api";

export const createComment = createAsyncThunk(
    'post/comment',
    async( {content, postId} , { rejectWithValue })=>{
        try {
            const { data } = await api.post(`/createcomment/${postId}`,content,{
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


export const getcommentbyPostId = createAsyncThunk(
    'get/comment' ,
    async( postId, { rejectWithValue})=>{
        try {
           const { data } = await api.get(`/getcomment/${postId}`,{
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


export const updatecomment = createAsyncThunk(
    'update/comment',
    async( {content, commentId}, {rejectWithValue})=>{
        try {
            const { data } = await api.patch(`/update/${commentId}`, content,{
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

export const deletecomment = createAsyncThunk(
    'delete/comment',
    async( commentId , { rejectWithValue })=>{
        try {
            const { data } = await api.delete(`/delete/${commentId}`,{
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