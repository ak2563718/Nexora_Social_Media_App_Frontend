import { createSlice } from "@reduxjs/toolkit";
import { createCommunity, getallcommunity, getCommunitybyId } from "./communityAction";
import { getcommentbyPostId } from "../comment/commentAction";



const initialState ={
    communities:[],
    community:{},
    loading:false,
    message:null,
    error:null,
}

const communitySlices = createSlice({
    name:'community',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
            // 1. create Community
            builder.addCase(createCommunity.pending,(state)=>{
                state.loading = true;
                state.message = null;
                state.error = null;
            }).addCase(createCommunity.fulfilled,(state,action)=>{
                state.loading = false;
                state.message = action.payload.message;
                state.communities = [action.payload.data,...state.communities];
                state.community = action.payload.data;
            }).addCase(createCommunity.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.payload;
            });

            // 2. Get all community
            builder.addCase(getallcommunity.pending,(state)=>{
                state.loading = true;
                state.message = null;
                state.error = null;
            }).addCase(getallcommunity.fulfilled,(state,action)=>{
                state.loading = false;
                state.communities = action.payload.data;
                state.message = action.payload.message;
            }).addCase(getallcommunity.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.payload;
            });


            // 3. Get Community by id
            builder.addCase(getCommunitybyId.pending,(state)=>{
                state.loading = true;
                state.message = null;
                state.error = null;
            }).addCase(getCommunitybyId.fulfilled,(state,action)=>{
                state.loading = false;
                state.message = action.payload.message;
                state.community = action.payload.data;
            }).addCase(getCommunitybyId.rejected,(state,action)=>{
                state.loading = true;
                state.error = action.payload;
            })
    }
})

export default communitySlices.reducer