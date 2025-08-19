import React from 'react';

function HeroSection() {
  return (
    <div
      className="bg-cover bg-center flex min-h-[320px] flex-1 flex-col justify-between px-4 pb-4 pt-5 @[480px]:rounded-xl @[480px]:px-8 @[480px]:pb-6 @[480px]:pt-8"
      style={{
        backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAludxgKZyKVr1nsv2wtGjjpiY-NgG3pkkz2EVltBJSNWzpe8uoeoIk8XS5KiTWB69xaDLSOmjpZ-YiDlp148zB4RrapvjRYtzzS03gmXhugoVpzq0WYl0SvVXQWd6C6H6s-pYhUPcIovZYA0fuOt7c45d0v6ojxtSMVFheOZmjR95recju43mnrheKgJfrJW0rLwzvltDCHeoUAja9N84DJbItyDQ8sAak4WiRVM2mmHqdkXG6ZPI7CNsyklZmixj9MuqtGXxl7hs")'
      }}
    >
      <label className="flex flex-col min-w-40 h-12">
        <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
          <div
            className="text-[#46a080] flex border-none bg-[#f8fcfa] items-center justify-center pl-4 rounded-l-xl border-r-0"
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
            placeholder="Search by city, neighborhood, address, or ZIP code"
            className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#0c1c17] focus:outline-0 focus:ring-0 border-none bg-[#f8fcfa] focus:border-none h-full placeholder:text-[#46a080] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
            defaultValue=""
          />
        </div>
      </label>
      <div className="flex flex-col items-end gap-3">
        <div className="flex flex-col gap-0.5">
          <button className="flex size-10 items-center justify-center rounded-t-xl bg-[#f8fcfa] shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
            <div className="text-[#0c1c17]" data-icon="Plus" data-size="24px" data-weight="regular">
              <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"></path>
              </svg>
            </div>
          </button>
          <button className="flex size-10 items-center justify-center rounded-b-xl bg-[#f8fcfa] shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
            <div className="text-[#0c1c17]" data-icon="Minus" data-size="24px" data-weight="regular">
              <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"></path>
              </svg>
            </div>
          </button>
        </div>
        <button className="flex size-10 items-center justify-center rounded-xl bg-[#f8fcfa] shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
          <div className="text-[#0c1c17]" data-icon="NavigationArrow" data-size="24px" data-weight="regular">
            <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256" transform="scale(-1, 1)">
              <path
                d="M229.33,98.21,53.41,33l-.16-.05A16,16,0,0,0,32.9,53.25a1,1,0,0,0,.05.16L98.21,229.33A15.77,15.77,0,0,0,113.28,240h.3a15.77,15.77,0,0,0,15-11.29l23.56-76.56,76.56-23.56a16,16,0,0,0,.62-30.38ZM224,113.3l-76.56,23.56a16,16,0,0,0-10.58,10.58L113.3,224h0l-.06-.17L48,48l175.82,65.22.16.06Z"
              ></path>
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
}

export default HeroSection;