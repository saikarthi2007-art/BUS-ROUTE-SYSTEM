import axios from "axios"
const API=axios.create({
    baseURL:"https://bus-route-system-7zrj.vercel.app/"
})

export default API;