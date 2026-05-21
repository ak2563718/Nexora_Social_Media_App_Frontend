'use client';

import axios from 'axios';

import CreatePost from './CreatePost';

import {
  Search,
  Plus,
  User,
  Menu,
  ChevronDown,
  LogOut,
  Settings,
} from 'lucide-react';

import { useRouter } from 'next/navigation';

import {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  useDispatch,
  useSelector,
} from 'react-redux';

import { createPost } from '@/redux/features/post/postAction';
import { userLogout } from '@/redux/features/auth/authAction';

export default function Navbar({
  mobileSidebar,
  setMobileSidebar,
}) {

  const [isOpen, setIsOpen] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState('');

  const [uploadProgress, setUploadProgress] =
    useState(0);

  const [uploading, setUploading] =
    useState(false);

  const [dropdownOpen, setDropdownOpen] =
    useState(false);

  const dropdownRef = useRef(null);

  const { islogin, user } = useSelector(
    (state) => state.auth
  );

  const router = useRouter();

  const dispatch = useDispatch();

  // close dropdown outside click

  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target
        )
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener(
      'mousedown',
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      );
    };

  }, []);

  // upload + create post

  const handleSubmit = async (
    formData
  ) => {

    const data = new FormData();

    data.append(
      'file',
      formData.image
    );

    data.append(
      'upload_preset',
      'akashconfig'
    );

    setUploading(true);

    try {

      const res = await axios.post(
        'https://api.cloudinary.com/v1_1/dho81wfoz/image/upload',
        data,
        {
          onUploadProgress: (
            progressEvent
          ) => {

            const progress =
              Math.round(
                (
                  progressEvent.loaded *
                  100
                ) /
                  progressEvent.total
              );

            setUploadProgress(
              progress
            );
          },
        }
      );

      await dispatch(
        createPost({
          title: formData.title,

          content:
            formData.description,

          imageUrl:
            res.data.secure_url,
        })
      );

    } catch (error) {

      console.log(error);

      alert(
        'Error uploading image'
      );

    } finally {

      setUploading(false);

    }
  };

  // logout

  const handleLogout = () => {

    console.log('logout');
    dispatch(userLogout())
    setDropdownOpen(false);

  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-gray-200 px-3 sm:px-4 bg-white backdrop-blur-md">

        <div className="h-full max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">

          {/* LEFT */}

          <div className="flex items-center gap-2 shrink-0">

            {/* MOBILE MENU */}

            <button
              onClick={() =>
                setMobileSidebar(
                  !mobileSidebar
                )
              }
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >

              <Menu className="w-5 h-5" />

            </button>

            {/* LOGO */}

            <a
              href="/"
              className="flex items-center gap-2"
            >

              <img
                src="/icon.png"
                alt="Logo"
                className="w-9 h-9 object-contain"
              />

              <span className="hidden sm:block font-bold text-xl text-blue-400">
                Nexora
              </span>

            </a>

          </div>

          {/* SEARCH */}

          <div className="flex-1 max-w-xl hidden md:block">

            <div className="relative">

              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(
                    e.target.value
                  )
                }
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 border border-transparent focus:outline-none focus:border-blue-500 focus:bg-white hover:bg-white transition-all"
              />

            </div>

          </div>

          {/* RIGHT */}

          <div className="flex items-center gap-2 shrink-0">

            {/* MOBILE SEARCH */}

            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100">

              <Search className="w-5 h-5" />

            </button>

            {/* CREATE BUTTON */}

            <button
              onClick={() =>
                setIsOpen(true)
              }
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200"
            >

              <Plus className="w-4 h-4" />

              <span className="hidden lg:inline">
                Create
              </span>

            </button>

            {/* USER */}

            {islogin ? (

              <div
                className="relative"
                ref={dropdownRef}
              >

                {/* PROFILE BUTTON */}

                <button
                  onClick={() =>
                    setDropdownOpen(
                      !dropdownOpen
                    )
                  }
                  className="flex items-center gap-2 p-1 sm:pr-3 rounded-full hover:bg-gray-100 transition-colors"
                >

                  {/* avatar */}

                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shrink-0">

                    <User className="w-4 h-4 text-white" />

                  </div>

                  {/* user info */}

                  <div className="hidden md:flex flex-col text-left">

                    <span className="text-sm text-gray-700 font-medium">
                      {user?.name ||
                        'Username'}
                    </span>

                  </div>

                  {/* arrow */}

                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform ${
                      dropdownOpen
                        ? 'rotate-180'
                        : ''
                    }`}
                  />

                </button>

                {/* DROPDOWN */}

                {dropdownOpen && (

                  <div className="absolute right-0 mt-2 w-60 bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden z-50">

                    {/* top */}

                    <div className="px-4 py-3 border-b border-gray-100">

                      <p className="text-sm font-semibold text-gray-700">

                        {user?.name ||
                          'Username'}

                      </p>

                      <p className="text-xs text-gray-500">

                        {user?.email ||
                          'user@gmail.com'}

                      </p>

                    </div>

                    {/* menu */}

                    <div className="py-2">

                      {/* profile */}

                      <button
                        onClick={() => {
                          router.push(
                            '/profile'
                          );

                          setDropdownOpen(
                            false
                          );
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition"
                      >

                        <User className="w-4 h-4" />

                        Profile

                      </button>

                      {/* settings */}

                      <button
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 transition"
                      >

                        <Settings className="w-4 h-4" />

                        Settings

                      </button>

                      {/* logout */}

                      <button
                        onClick={
                          handleLogout
                        }
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition"
                      >

                        <LogOut className="w-4 h-4" />

                        Logout

                      </button>

                    </div>

                  </div>

                )}

              </div>

            ) : (

              <button
                onClick={() =>
                  router.push(
                    '/signup'
                  )
                }
                className="px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-orange-500 text-white font-semibold text-sm shadow-lg transition-all duration-300 hover:scale-[1.02]"
              >

                Get Started

              </button>

            )}

          </div>

        </div>

      </nav>

      {/* CREATE POST MODAL */}

      <CreatePost
        isOpen={isOpen}
        onClose={() =>
          setIsOpen(false)
        }
        onSubmit={handleSubmit}
        upload={uploading}
        progress={uploadProgress}
      />
    </>
  );
}