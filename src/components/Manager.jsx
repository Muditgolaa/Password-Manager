import React from "react";
import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from 'uuid'; 

const Manager = () => {
  const [form, setForm] = useState({
    site: "",
    username: "",
    password: "",
    action: "",
  });
  const [passwordArray, setPasswordArray] = useState([]);
  useEffect(() => {
    let passwords = localStorage.getItem("passwords");
    let passwordsArray;
    if (passwords) {
      setPasswordArray(JSON.parse(passwords));
    }
  }, []);

  const ref = useRef();
  const passwordRef = useRef();

  const copyText = (text) => {
    toast("Copied to clipboard!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  const showPassword = () => {
    passwordRef.current.type = "text";
    if (ref.current.src.includes("/eyecross.svg")) {
      passwordRef.current.type = "password";
      ref.current.src = "/eye.svg";
    } else {
      passwordRef.current.type = "text";
      ref.current.src = "/eyecross.svg";
    }
  };

  const savePassword = () => {
    if(form.site.length > 3 && form.username.length > 3 && form.password.length > 3){
      const newPassword = { ...form, id: uuidv4() };
      const updatedPasswords = [...passwordArray, newPassword];
      setPasswordArray(updatedPasswords);
      localStorage.setItem("passwords", JSON.stringify(updatedPasswords));
      console.log(updatedPasswords);
      setForm({site: "",username: "",password: "",});
      toast("Password saved!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
    else{
      toast("Password not saved!",{theme:"dark"})
    }
  };

  const deletePassword = (id) =>{
    let c = confirm("Are you sure you want to delete this password?");
    if(c){
      toast("Password deleted!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
      console.log("Deleting this password with id:", id);
      setPasswordArray(passwordArray.filter(item => item.id !== id));
      localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)));
    }
  }
  
  const editPassword = (id) =>{
    console.log("Editing  this password with id:", id);
    setForm(passwordArray.find(item => item.id === id));
    setPasswordArray(passwordArray.filter(item => item.id !== id));
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div className="relative isolate min-h-screen overflow-hidden bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-0 right-0 top-0 m-auto h-77.5 w-77.5 rounded-full bg-green-400 opacity-20 blur-[100px]"></div>
        </div>
        <div className="p-3 md:mycontainer min-h-[88.2vh] ">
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
              id="site"
            />
            <div className="flex w-full gap-8 flex-col md:flex-row ">
              <input
                value={form.username}
                onChange={handleChange}
                placeholder="Enter Username"
                className="bg-white px-4 py-2 rounded-full border border-green-500 w-full md:w-3/5"
                type="text"
                name="username"
                id="username"
              />
              <div className="relative w-full md:w-2/5">
                <input
                  ref={passwordRef}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter Password"
                  className="bg-white px-4 py-2 rounded-full border border-green-500 w-full"
                  type="password"
                  name="password"
                  id="password"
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
              Save Password
            </button>
          </div>
          <div className="passwords ">
            <h2 className="text-2xl font-bold text-green-600 mb-4">
              Your Passwords
            </h2>
            {passwordArray.length === 0 && <div> No passwords to show</div>}
            {passwordArray.length != 0 && (
              <table className="w-full rounded-lg overflow-hidden mb:10">
                <thead className="bg-green-800 text-white">
                  <tr>
                    <th className="px-4 py-2 text-center">Site</th>
                    <th className="px-4 py-2 text-center">Username</th>
                    <th className="px-4 py-2 text-center">Password</th>
                    <th className="px-4 py-2 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-green-100">
                  {passwordArray.length === 0 ? (
                    <tr>
                      <td
                        colSpan="3"
                        className="px-4 py-2 text-center text-gray-500"
                      >
                        No passwords saved yet
                      </td>
                    </tr>
                  ) : (
                    passwordArray.map((item, index) => (
                      <tr key={index}>
                        <td className="px-4 py-2 text-center">
                          <span className="inline-flex items-center gap-2">
                            <a
                              href={
                                item.site.includes("http")
                                  ? item.site
                                  : "https://" + item.site
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.site}
                            </a>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              width="20"
                              height="20"
                              color="currentColor"
                              fill="none"
                              className="cursor-pointer"
                              onClick={() => copyText(item.site)}
                            >
                              <path
                                d="M9 15C9 12.1716 9 10.7574 9.87868 9.87868C10.7574 9 12.1716 9 15 9L16 9C18.8284 9 20.2426 9 21.1213 9.87868C22 10.7574 22 12.1716 22 15V16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H15C12.1716 22 10.7574 22 9.87868 21.1213C9 20.2426 9 18.8284 9 16L9 15Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                              <path
                                d="M16.9999 9C16.9975 6.04291 16.9528 4.51121 16.0022 3.55296C15.0555 2.59863 13.5303 2.55295 10.4999 2.55295C7.46955 2.55295 5.94436 2.59863 4.99766 3.55296C4.05097 4.50729 4.00171 6.04291 4.00171 9C4.00171 11.9571 3.98622 13.4888 4.99766 14.4470C5.94436 15.4013 7.46955 15.4470 10.4999 15.4470"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </td>
                        <td className="px-4 py-2 text-center">
                          <span className="inline-flex items-center gap-2">
                            {item.username}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              width="20"
                              height="20"
                              color="currentColor"
                              fill="none"
                              className="cursor-pointer"
                              onClick={() => copyText(item.username)}
                            >
                              <path
                                d="M9 15C9 12.1716 9 10.7574 9.87868 9.87868C10.7574 9 12.1716 9 15 9L16 9C18.8284 9 20.2426 9 21.1213 9.87868C22 10.7574 22 12.1716 22 15V16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H15C12.1716 22 10.7574 22 9.87868 21.1213C9 20.2426 9 18.8284 9 16L9 15Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                              <path
                                d="M16.9999 9C16.9975 6.04291 16.9528 4.51121 16.0022 3.55296C15.0555 2.59863 13.5303 2.55295 10.4999 2.55295C7.46955 2.55295 5.94436 2.59863 4.99766 3.55296C4.05097 4.50729 4.00171 6.04291 4.00171 9C4.00171 11.9571 3.98622 13.4888 4.99766 14.4470C5.94436 15.4013 7.46955 15.4470 10.4999 15.4470"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </td>
                        <td className="px-4 py-2 text-center">
                          <span className="inline-flex items-center gap-2">
                            {item.password}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              width="20"
                              height="20"
                              color="currentColor"
                              fill="none"
                              className="cursor-pointer"
                              onClick={() => copyText(item.password)}
                            >
                              <path
                                d="M9 15C9 12.1716 9 10.7574 9.87868 9.87868C10.7574 9 12.1716 9 15 9L16 9C18.8284 9 20.2426 9 21.1213 9.87868C22 10.7574 22 12.1716 22 15V16C22 18.8284 22 20.2426 21.1213 21.1213C20.2426 22 18.8284 22 16 22H15C12.1716 22 10.7574 22 9.87868 21.1213C9 20.2426 9 18.8284 9 16L9 15Z"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                              <path
                                d="M16.9999 9C16.9975 6.04291 16.9528 4.51121 16.0022 3.55296C15.0555 2.59863 13.5303 2.55295 10.4999 2.55295C7.46955 2.55295 5.94436 2.59863 4.99766 3.55296C4.05097 4.50729 4.00171 6.04291 4.00171 9C4.00171 11.9571 3.98622 13.4888 4.99766 14.4470C5.94436 15.4013 7.46955 15.4470 10.4999 15.4470"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </td>
                        <td className="px-4 py-2 text-center">
                          <span className="cursor-pointer mx-2" onClick={() =>{editPassword(item.id)}}>
                            <lord-icon
                              src="https://cdn.lordicon.com/exymduqj.json"
                              trigger="hover"
                              style={{ width: "25px", height: "25px" }}
                            ></lord-icon>
                          </span>
                          <span className="cursor-pointer mx-2" onClick={() =>{deletePassword(item.id)}}>
                            <lord-icon
                              src="https://cdn.lordicon.com/jzinekkv.json"
                              trigger="hover"
                              style={{ width: "25px", height: "25px" }}
                            ></lord-icon>
                          </span>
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
