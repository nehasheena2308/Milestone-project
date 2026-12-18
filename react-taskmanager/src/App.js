import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TaskDashboard from './components/taskdashboard';
import AddTask from './components/addtask';
import { useEffect, useState } from 'react';
import { checkStatus,addTaskToDB,fetchALLTasks} from './service/apiService';

function App() {
  const [tasks, setTasks] = useState([]);
   

  
  useEffect(()=>{
        doCheckServerStatus();
        doLoadTasks();
     },[])
const doCheckServerStatus=async()=>{
  const result=await checkStatus();
  console.log(result.data);
}
     const doLoadTasks = async()=>{
    const allTasks = await fetchALLTasks();
      console.log(allTasks.data);
      setTasks(allTasks.data);
     }
     const addTask = async(newTask) => {
      console.log(newTask)
      const result=await addTaskToDB(newTask);
      console.log(result.data);
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    const updated = tasks.filter(task => task.id !== id);
    setTasks(updated);
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <TaskDashboard
                tasks={tasks}
                deleteTask={deleteTask}
              />
            }
          />

          <Route
            path="/addtask"
            element={<AddTask addTask={addTask} />}
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;