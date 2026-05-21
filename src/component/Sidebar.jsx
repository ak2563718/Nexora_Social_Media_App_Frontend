"use client";
import { Home, TrendingUp, Compass, PlusCircle, FileText, MessageSquare, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CommunityPop1 } from "./CommunityPop1";
import { CommunityPop2 } from "./CommunityPop2";
import { useDispatch, useSelector } from "react-redux";
import { userCheckSession } from "@/redux/features/auth/authAction";
import { createCommunity } from "@/redux/features/community/communityAction";



const menuClass = "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200 text-sm font-medium";

export default function Sidebar({ mobileSidebar, setMobileSidebar }) {
  const { islogin } = useSelector((state)=>state.auth)
  const dispatch = useDispatch()
  const router = useRouter();
  const [ formData, setFormData ] = useState({
    type:'',
    title:'',
    description:'',
  })
  const [open , setOpen ] = useState(false);
  const [step , setStep ] = useState(1); 

  const handleNext=(data)=>{
     setFormData((prev)=>({
      ...prev,
      ...data,
     }))
     setStep(2)
  }

  const handleSubmit = async(data)=>{
    try{
      const updatedformData = {
        ...formData,
        ...data
      }
      setFormData(updatedformData)
      setStep(1);
    await dispatch(createCommunity({name:updatedformData.title,type:updatedformData.type,description:updatedformData.description}))
    alert("Community created")
  }
  catch(error){
    alert('something went wrong')
  }
  }
  

  useEffect(()=>{
    dispatch(userCheckSession())
  },[])

  return (
    <>
      {/* Mobile overlay */}
      <div
        onClick={() => setMobileSidebar(false)}
        className={[
          "fixed  inset-0 bg-black/40 z-40 transition-opacity duration-300 lg:hidden",
          mobileSidebar ? "opacity-100 visible" : "opacity-0 invisible",
        ].join(" ")}
      />

      {/* Sidebar */}
      <aside
        className={[
          "fixed top-0 left-0 z-50 w-72 h-screen bg-white border-r border-gray-200 rounded-lg",
          "flex flex-col overflow-y-auto transition-transform duration-300",
          "lg:top-16 lg:h-[calc(100vh-64px)] lg:translate-x-0",
          mobileSidebar ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-200">
          <h1 className="font-bold text-2xl text-blue-600">Nexora</h1>
          <button
            onClick={() => setMobileSidebar(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          {/* Main */}
          <div className="mb-6">
            <button onClick={()=>router.push('/')}  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 text-gray-600 font-medium">
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
            <button onClick={()=>router.push('/explore')} className={menuClass}>
              <TrendingUp className="w-5 h-5" />
              <span>Popular Posts</span>
            </button>
          </div>

          {/* Communities */}
          {islogin && (
            <>
             <div className="border-t border-gray-200 pt-5 mb-6">
            <h3 className="px-4 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Communities
            </h3>
            <div className="space-y-1">
              <a href="/browse" className={menuClass}>
                <Compass className="w-5 h-5" />
                <span>Browse Community</span>
              </a>
              <button onClick={()=>setOpen(true)} className={menuClass}>
                <PlusCircle className="w-5 h-5" />
                <span>Create Community</span>
              </button>
            </div>
          </div>

            </>
           )}
         
        </nav>

        {/* User */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
            <div className="flex-1 min-w-0">
               <p className="text-xs text-gray-400">
                © {new Date().getFullYear()} Nexora, Inc. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </aside> 
     {step ===1 && <CommunityPop1 isOpen={open} onClose={()=>setOpen(false)} onNext={handleNext} />}
     {step ===2 && <CommunityPop2 isOpen={open} onBack={()=>setStep(1)} onSubmit={handleSubmit} onClose={()=>setOpen(false)} />}
    </>
  );
}