import axios from "axios";

const BASE_URL = "https://dummyjson.com/users";

export const fetchUsers = async () => {
  const res = await axios.get(BASE_URL);
  return res.data;
};