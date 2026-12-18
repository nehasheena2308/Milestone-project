import axios from "axios"
const API_URL="http://127.0.0.1:5000/"

export const checkStatus=async () => {
    const result=await axios.get(API_URL);
    return result;
}
export const addTaskToDB= (newTask) => {
    return axios.post(API_URL+"tasks", newTask);
}
export const fetchALLTasks = () => {
    return axios.get(API_URL+"tasks",);
}