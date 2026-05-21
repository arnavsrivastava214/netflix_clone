import React, { useState } from "react";
import { registerUser } from "../../services/AuthApi";

const RegisterPage = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
  
      const userData = {
        name,
        email,
        password,
      };
      const data = await registerUser(userData);
  
      console.log(data);
  
      if (data.data.status === 200) {
        alert("User Registered Successfully");
      }
  
    } catch (error) {
  
      if (error.response.data.status === 300) {
        alert(error.response.data.message);
      }
  
      else {
        alert("Something went wrong");
      }
  
    }
  };
  return (
    <div className="h-screen w-screen flex justify-center items-center bg-black">

      <div className="w-96 bg-white text-black rounded-2xl shadow-2xl px-8 py-10">

        <h1 className="text-3xl font-bold text-center mb-8">
          Register
        </h1>

        <div className="mb-5">
          <label className="block mb-2 font-semibold">
            Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border-2 border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-black"
          />

        </div>

        <div className="mb-5">

          <label className="block mb-2 font-semibold">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-2 border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-black"
          />

        </div>

        <div className="mb-6">

          <label className="block mb-2 font-semibold">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border-2 border-gray-300 px-4 py-2 rounded-lg outline-none focus:border-black"
          />

        </div>
        <button
          onClick={handleRegister}
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:scale-105 duration-300"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default RegisterPage;