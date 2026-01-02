import axios from "axios";

const auth = axios.create({
  baseURL: `https://api.grahak24.com`,
});
export default auth;
