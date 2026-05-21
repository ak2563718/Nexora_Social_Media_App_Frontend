import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/lib/api";
import axios from "axios";



export const createCommunity = createAsyncThunk(
    'create/community',
    async( file , { rejectWithvalue} )=>{
        try {
            const { data } = await api.post(`/createcommunity`,file,{
                headers:{'Content-Type':"application/json"},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithvalue(error.response.data.message)
            }
        }
    }
)


export const getallcommunity = createAsyncThunk(
    'getall/community',
    async( _ , {rejectWithvalue})=>{
        try {
           const { data } = await axios.get(`http://localhost:3300/api/getallcommunity`,{
            headers:{'Content-Type':"application/json"},
            withCredentials:true
           })
           return data;
        } catch (error) {
           if(error.response){
            return rejectWithvalue(error.response.data.message)
           } 
        }
    }
)


export const getCommunitybyId = createAsyncThunk(
    'getcommunitybyId/community',
    async( id , { rejectWithValue})=>{
        try {
            const { data } = await api.get(`/getsinglecommunity/${id}`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message)
            }
        }
    }
)


export const joinCommunity = createAsyncThunk(
    'joinmember/community',
    async( communityId , { rejectWithvalue})=>{
        try {
            const { data } = await api.get(`/joincommunity/${communityId}`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true
            })
            return data;
        } catch (error) {
           if(error.response){
            return rejectWithvalue(error.response.data.message)
           } 
        }
    }
)



export const removecommunity = createAsyncThunk(
    'removemember/community',
    async( communityId, { rejectWithvalue })=>{
        try {
            const { data } = await api.get(`/removecommunity/${communityId}`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithvalue(error.response.data.message)
            }
        }
    }
)