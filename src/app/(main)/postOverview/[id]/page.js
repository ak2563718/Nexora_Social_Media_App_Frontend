'use client'
import { PostOverview } from "@/component/PostOverview";
import { getcommentbyPostId } from "@/redux/features/comment/commentAction";
import { getpostbyId } from "@/redux/features/post/postAction";
import { countVotes } from "@/redux/features/votes/voteAction";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


export default function PostOverView(){
   const params = useParams()
   const dispatch = useDispatch();
   const { votes } = useSelector((state)=>state.vote)
   const { post } = useSelector((state)=>state.post)
   const { comments } = useSelector((state)=>state.comment)
   const data ={
         comments:comments,
         likes: votes.likes,
         dislikes: votes.dislikes,
         author:post?.author?.name,
         timestamp:comments?.createdAt,
         content: post?.content,  
         image: post?.imageUrl,
   }
   useEffect(()=>{
      dispatch(getpostbyId(params.id))
      dispatch(getcommentbyPostId(params.id))
      dispatch(countVotes(params.id))
   },[])

   console.log('post',post)
   return(
    <PostOverview  post={data} />
   )
}