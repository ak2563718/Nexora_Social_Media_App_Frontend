import { createSlice } from "@reduxjs/toolkit";
import { countVotes, manageVotes } from "./voteAction";


const initialState = {
    votes:[],
    loading:false,
    message:null,
    error:null,
}

const voteSlice = createSlice({
    name:'vote',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{

        // 1 .mangaevote 
        builder.addCase(manageVotes.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(manageVotes.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
        }).addCase(manageVotes.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });


        // 2. count vote
        builder.addCase(countVotes.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(countVotes.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.votes = action.payload.data;
        }).addCase(countVotes.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        })
    }
})

export default voteSlice.reducer;