import React from "react";
import { useRef, useState, useEffect } from "react";

const Manager = () => {
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);
  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    let passwordsArray;
    if (passwords) {
      setpasswordArray(JSON.parse(passwords));
    }
  }, []);

  const ref = useRef();
  const passwordRef = useRef();

  const showPassword = () => {
    passwordRef.current.type = "text"
    if (ref.current.src.includes("/eyecross.svg")) {
      passwordRef.current.type = "password";
      ref.current.src = "/eye.svg";
    } else {
      passwordRef.current.type = "text"
      ref.current.src = "/eyecross.svg";
    }
  };

  const savePassword = () => {
    setpasswordArray([...passwordArray, form]);
    localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]));
    console.log(passwordArray);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div className="relative isolate min-h-screen overflow-hidden bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-0 right-0 top-0 m-auto h-77.5 w-77.5 rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
        </div>
        <div className="mx-auto mycontainer relative z-10">
        <h1 className="logo font-bold text-2xl text-bold text-center">
          <span className="text-green-500">&lt;</span>
          Pass
          <span className="text-green-500">OP/&gt;</span>
        </h1>
        <p className="text-green-900 text-center text-lg">
          Your password manager
        </p>
        <div className="flex flex-col items-center p-4 text-black py-4 gap-6">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter website URL"
            className="bg-white px-4 py-2 rounded-full border border-green-500 w-full"
            type="text"
            name="site"
            id=""
          />
          <div className="flex w-full gap-8">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="bg-white px-4 py-2 rounded-full border border-green-500 w-full"
              type="text"
              name="username"
            />
            <div className="relative">
              <input
                ref = {passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="bg-white px-4 py-2 rounded-full border border-green-500 w-full"
                type="password"
                name="password"
              />
              <span
                className="absolute right-1 top-0.75 cursor-pointer"
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  className="p-1"
                  width={35}
                  src="/eye.svg"
                  alt="Toggle Password Visibility"
                />
              </span>
            </div>
          </div>

          <button
            onClick={savePassword}
            className="flex items-center justify-center bg-green-500 rounded-full py-2 px-4 gap-2 hover:bg-green-400 w-fit border-2 border-green-800"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              color="currentColor"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12Z"></path>
              <path d="M12 8V16M16 12H8"></path>
            </svg>
            Add Password
          </button>
        </div>
        <div className="passwords ">
          <h2 className="text-2xl font-bold text-green-600 mb-4">
            Your Passwords
          </h2>
          {passwordArray.length === 0 && <div> No passwords to show</div>}
          {passwordArray.length != 0 && (
            <table className="w-full border-collapse border border-green-500">
              <thead>
                <tr className="bg-green-100">
                  <th className="border border-green-500 px-4 py-2 text-left">
                    Website
                  </th>
                  <th className="border border-green-500 px-4 py-2 text-left">
                    Username
                  </th>
                  <th className="border border-green-500 px-4 py-2 text-left">
                    Password
                  </th>
                </tr>
              </thead>
              <tbody>
                {passwordArray.length === 0 ? (
                  <tr>
                    <td
                      colSpan="3"
                      className="border border-green-500 px-4 py-2 text-center text-gray-500"
                    >
                      No passwords saved yet
                    </td>
                  </tr>
                ) : (
                  passwordArray.map((item, index) => (
                    <tr key={index} className="hover:bg-green-50">
                      <td className="border border-green-500 px-4 py-2">
                        <a 
                          href={item.site.includes('http') ? item.site : 'https://' + item.site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 underline"
                        >
                          {item.site}
                        </a>
                      </td>
                      <td className="border border-green-500 px-4 py-2">
                        {item.username}
                      </td>
                      <td className="border border-green-500 px-4 py-2">
                        {item.password}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
        </div>
      </div>
    </>
  );
};

export default Manager;
