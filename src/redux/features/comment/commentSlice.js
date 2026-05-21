import { createSlice } from "@reduxjs/toolkit";
import { createComment, getcommentbyPostId } from "./commentAction";

const initialState = {
    comments:[],
    loading:false,
    message:null,
    error:null,
}

const commentSlice = createSlice({
    name:'comment',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{

            // 1. create Comment
            builder.addCase(createComment.pending,(state)=>{
                state.loading = true;
                state.message = null;
                state.error = null;
            }).addCase(createComment.fulfilled,(state,action)=>{
                state.loading = false;
                state.message = action.payload.message;
                state.comments = [action.payload.data,...state.comments]
            }).addCase(createComment.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.payload;
            });

            //2. get comment by post id
            builder.addCase(getcommentbyPostId.pending,(state)=>{
                state.loading = true;
                state.error = null;
                state.message = null;
            }).addCase(getcommentbyPostId.fulfilled,(state,action)=>{
                state.loading = false;
                state.message = action.payload.message;
                state.comments = action.payload.comments;
            }).addCase(getcommentbyPostId.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.payload;
            })
    }
})

export default commentSlice.reducer;
