import axios from "axios";

export const loginUser = async (userData) => {
    console.log(userData);

  const response = await axios.post(
    "http://localhost:5000/login",
    userData
  );

  return response.status;
};

export const registerUser = (data) => {
  return axios.post("http://localhost:5000/register", data);
};