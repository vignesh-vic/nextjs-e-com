import axios from 'axios';

const axiosHandler = axios.create({
    baseURL: 'https://zcom-node-server.onrender.com/zcom',
    //  baseURL: 'http://192.168.0.140:8080/zcom',
    headers: {
        "Content-Type": "application/json",
        "jwt": 'Bearer 5e4aba774effe088d9cd99c434c0f240'
    }
});

export default axiosHandler;
