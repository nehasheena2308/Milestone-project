import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


function TaskDashboard({tasks,deleteTask}){
     const navigate = useNavigate();

    
    const showAddTask = () =>{
        navigate("/addtask");
    }
    return(
        <div>
            <h1> Task Manager App</h1>
            <h2> TaskDashboard</h2>
            <table>
                <thead>
                    <tr>
                    <th>Title</th>
                     <th>Description</th>                    
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Due Date</th>
                      <th>Created At</th>
                        <th>Updated At</th>
                    <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((task,index)=>(
                        <tr key={index}>
                            <td>{task.title}</td>
                            <td>{task.description}</td>
                            <td>{task.status}</td>
                             <td>{task.priority}</td>
                               <td>{task.dueDate}</td>
                                 <td>{task.createdAt}</td>
                                   <td>{task.updatedAt}</td>

                            <td><button onClick={() => deleteTask(task.id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button  onClick={showAddTask} >Add Task</button>
        </div>

    );

}
export default TaskDashboard;