import { configureStore } from "@reduxjs/toolkit";
import authReducer from './features/auth/authSlice'
import postReducer from './features/post/postSlice'
import communityReducer from './features/community/communitySlice'
import commentReducer from './features/comment/commentSlice'
import voteReducer from './features/votes/voteSlice'
import { injectStore } from "@/lib/api";

const store = configureStore({
    reducer:{
        auth: authReducer,
        post: postReducer,
        community : communityReducer,
        vote:voteReducer,
        comment:commentReducer,
    }
})
injectStore(store)
export default store;