import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [SignIn, setSignIn] = useState(true);

  const toggleSignIn = () => {
    setSignIn(!SignIn);
  };

  return (
    <div>
      <Header />
      <div className="absolute">
        <img src="https://9to5toys.com/wp-content/uploads/sites/5/2016/09/hulu.jpg?quality=82&strip=all" />
      </div>
      <form className="absolute p-10 w-3/12 my-50 h-110 bg-black/70 text-white mx-auto right-0 left-0 ">
        <h1 className="font-bold text-xl py-4 ">
          {" "}
          {SignIn ? "Sign In" : "Sign Up"}
        </h1>
        {!SignIn && (
          <input
            type="text"
            placeholder="Enter name"
            className="p-4 my-4 w-full bg-gray-600 rounded-lg"
          />
        )}
        <input
          type="text"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-600 rounded-lg"
        />

        <input
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-600 rounded-lg"
        />
        <button className="p-4 my-3  bg-red-700 w-full text-lg rounded-lg">
          {SignIn ? "Sign In" : "Sign Up"}
        </button>
        <p className="py-4 cursor-pointer" onClick={toggleSignIn}>
          {SignIn
            ? "New to Cinema? Sign Up Now"
            : "Already Registerd? Sign In Now"}
        </p>
      </form>
    </div>
  );
};

export default Login;
