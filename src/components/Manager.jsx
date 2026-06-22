import React from "react";
import {useRef} from "react";

const Manager = () => {
    const ref = useRef();
    const showPassword = ()=>{
        alert("show the password")
        if(ref.current.src.includes("/eyecross.svg")){
            ref.current.src = "/eye.svg"
        }
        else ref.current.src = "/eyecross.svg"
    }
  return (
    <>
      <div class="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
        <div class="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
      </div>
      <div className=" mx-auto mycontainer">
        <h1 className="logo font-bold text-2xl text-bold text-center">
          <span className="text-green-500">&lt;</span>
          Pass
          <span className="text-green-500">OP/&gt;</span>
        </h1>
        <p className="text-green-900 text-center text-lg">
          Your password manager
        </p>
        <div className="flex flex-col items-center p-4 text-black py-4 gap-6">
          <input placeholder="Enter website URL" 
            className="bg-white px-4 py-2 rounded-full border border-green-500 w-full"
            type="text"
            name=""
            id=""
          />
          <div className="flex w-full gap-8">
            <input placeholder="Enter Username"
              className="bg-white px-4 py-2 rounded-full border border-green-500 w-full"
              type="text"
            />
            <div className="relative">

            <input placeholder="Enter Password"
              className="bg-white px-4 py-2 rounded-full border border-green-500 w-full"
              type="text"
              />
            <span className="absolute right-1 top-[3px] cursor-pointer" onClick={showPassword}>
                <img ref={ref}className="p-1" width={35} src="/eye.svg" alt="Toggle Password Visibility" />
            </span>
              </div>
          </div>

          <button className="flex items-center justify-center bg-green-500 rounded-full py-2 px-4 gap-2 hover:bg-green-400 w-fit border-2 border-green-800">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              color="currentColor"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z"></path>
              <path d="M12 8V16M16 12H8"></path>
            </svg>
            Add Password
          </button>
        </div>
      </div>
    </>
  );
};

export default Manager;
