import { createSlice } from "@reduxjs/toolkit";
import { createPost, getallPosts, getpostbyId } from "./postAction";




const initialState = {
    posts:[],
    post:{},
    postLoading:false,
    postMessage:null,
    postError:null,
    darkMode:false,
    hasMore:false,
}

const postSlice = createSlice({
    name:'post',
    initialState,
    reducers:{
        toggleMode:(state)=>{
            state.darkMode = !state.darkMode;
        }
    },
    extraReducers:(builder)=>{
        // 1. create Post 
        builder.addCase(createPost.pending,(state)=>{
            state.postLoading = true;
            state.postMessage = null;
            state.postError = null;
        }).addCase(createPost.fulfilled,(state,action)=>{
            state.postLoading = false;
            state.postMessage = action.payload.message;
            state.posts = [action.payload.data,...state.posts]
            state.post = action.payload.data;
        }).addCase(createPost.rejected,(state,action)=>{
            state.postLoading = false;
            state.postError = action.payload;
        });

        builder.addCase(getallPosts.pending,(state)=>{
            state.postLoading = true;
            state.postMessage = null;
            state.postError = null;
        }).addCase(getallPosts.fulfilled,(state,action)=>{
            state.postLoading = false;
            state.postMessage = action.payload.message;
            state.hasMore = action.payload.pagination.hasNextPage;
            state.posts = [...state.posts,...action.payload.data]
        }).addCase(getallPosts.rejected,(state,action)=>{
            state.postLoading = false;
            state.postError = action.payload;
        });

        builder.addCase(getpostbyId.pending,(state)=>{
            state.postLoading = true;
        }).addCase(getpostbyId.fulfilled,(state,action)=>{
            state.postLoading = false;
            state.post = action.payload.data;
            state.postMessage = action.payload.message;
        }).addCase(getpostbyId.rejected,(state,action)=>{
            state.postLoading = false;
            state.postError = action.payload;
        })
    }
})

export const {toggleMode} = postSlice.actions;
export default postSlice.reducer;