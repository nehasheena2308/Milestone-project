import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function AddTask({ addTask }) {
  const [title, settitle] = useState('');
  const [status, setStatus] = useState('');
 const [description, setdescription] = useState('');
  const navigate = useNavigate();
const[priority,setpriority]=useState("");
const[duedate,setduedate]=useState("");
  const handleSubmit = (event) => {
    event.preventDefault();

    const newTask = {
      id: Math.random(),
      title: title,
      status: status,
      description:description,
      priority:priority,
      duedate:duedate
    };

    addTask(newTask);

    navigate('/');
  };

  return (
    <div>
      <h1>Task Manager App</h1>
      <h2>Add Task</h2>

      <form className="basic-form" onSubmit={handleSubmit}>
        <label>Task Name</label>

        <input type="text" value={title} onChange={(event) => settitle(event.target.value)}/>
        <br />
<label>Task description</label>

        <input type="text" value={description} onChange={(event) => setdescription(event.target.value)}/>
        <br />
        <label>Task Status</label>
<select value={status} onChange={(event) => setStatus(event.target.value)}>
                        <option>pending</option>
                        <option>in-progress</option>
                        <option>completed</option>
                    </select><br></br>
        <input
          type="Text"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
        />

        <br />
 <label>Task priority</label>
 <select value={priority} onChange={(event) => setpriority(event.target.value)}>
                        <option>low</option>
                        <option>medium</option>
                        <option>high</option>
                    </select><br></br>

        
<label>Task duedate</label>

        <input type="date"value={duedate}onChange={(event) => setduedate(event.target.value)}/>
        <br />
        <button type="submit">Add Task</button>
      </form>
    </div>
  );
}

export default AddTask;