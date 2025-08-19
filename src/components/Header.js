import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Header() {
  const location = useLocation();
  const currentPath = location.pathname;
  const { currentUser, logout } = useAuth();
  
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e6f4ef] px-10 py-3">
      <div className="flex items-center gap-8">
        <Link to="/" className={`flex items-center gap-4 ${currentPath === '/' ? 'text-[#46a080]' : 'text-[#0c1c17]'}`}>
          <div className="size-4">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6H42L36 24L42 42H6L12 24L6 6Z" fill="currentColor"></path></svg>
          </div>
          <h2 className={`text-lg font-bold leading-tight tracking-[-0.015em] ${currentPath === '/' ? 'text-[#46a080]' : 'text-[#0c1c17]'}`}>EstateVista</h2>
        </Link>
        <div className="flex items-center gap-9">
          <Link className={`text-sm font-medium leading-normal ${currentPath === '/buy' ? 'text-[#46a080] font-bold border-b-2 border-[#46a080]' : 'text-[#0c1c17]'}`} to="/buy">Buy</Link>
          <Link className={`text-sm font-medium leading-normal ${currentPath === '/rent' ? 'text-[#46a080] font-bold border-b-2 border-[#46a080]' : 'text-[#0c1c17]'}`} to="/rent">Rent</Link>
          <Link className={`text-sm font-medium leading-normal ${currentPath === '/sell' ? 'text-[#46a080] font-bold border-b-2 border-[#46a080]' : 'text-[#0c1c17]'}`} to="/sell">Sell</Link>
          <Link className={`text-sm font-medium leading-normal ${currentPath === '/mortgage' ? 'text-[#46a080] font-bold border-b-2 border-[#46a080]' : 'text-[#0c1c17]'}`} to="/mortgage">Mortgage</Link>
          <Link className={`text-sm font-medium leading-normal ${currentPath === '/find-an-agent' ? 'text-[#46a080] font-bold border-b-2 border-[#46a080]' : 'text-[#0c1c17]'}`} to="/find-an-agent">Find an Agent</Link>
        </div>
      </div>
      <div className="flex flex-1 justify-end gap-8">
        <label className="flex flex-col min-w-40 !h-10 max-w-64">
          <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
            <div
              className="text-[#46a080] flex border-none bg-[#e6f4ef] items-center justify-center pl-4 rounded-l-xl border-r-0"
              data-icon="MagnifyingGlass"
              data-size="24px"
              data-weight="regular"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                <path
                  d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"
                ></path>
              </svg>
            </div>
            <input
              placeholder="Search properties..."
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#0c1c17] focus:outline-0 focus:ring-0 border-none bg-[#e6f4ef] focus:border-none h-full placeholder:text-[#46a080] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
              defaultValue=""
            />
          </div>
        </label>
        
        {currentUser ? (
          <div className="flex items-center gap-4">
            <Link 
              to="/profile"
              className={`flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${currentPath === '/profile' ? 'bg-[#46a080] text-white' : 'bg-[#e6f4ef] text-[#0c1c17]'} text-sm font-bold leading-normal tracking-[0.015em]`}
            >
              <span className="truncate">Profile</span>
            </Link>
            <button
              onClick={() => logout()}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 bg-[#e6f4ef] text-[#0c1c17] text-sm font-bold leading-normal tracking-[0.015em]"
            >
              <span className="truncate">Logout</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link 
              to="/login"
              className={`flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${currentPath === '/login' ? 'bg-[#46a080] text-white' : 'bg-[#e6f4ef] text-[#0c1c17]'} text-sm font-bold leading-normal tracking-[0.015em]`}
            >
              <span className="truncate">Sign in</span>
            </Link>
            <Link 
              to="/register"
              className={`flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-4 ${currentPath === '/register' ? 'bg-[#46a080] text-white' : 'bg-[#e6f4ef] text-[#0c1c17]'} text-sm font-bold leading-normal tracking-[0.015em]`}
            >
              <span className="truncate">Register</span>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;