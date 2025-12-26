import { useState } from "react"
function ToDoList(){
    const [tasks,setTasks]= useState(['Eat breakfast','Take a shower']);
    const [newTask,setNewTask]= useState('');

    function handleInputChange(event){
        setNewTask(event.target.value);

    }
    function addTask(){

    }
    function deleteTask(index){

    }
    function moveTaskUp(index){

    }
      function moveTaskDown(index){
        
    }








    return(
        <div className="to-do-app">
            <h1>To Do App</h1>
            <div>
            <input
            type="text"
            placeholder="Write a task"
            value={newTask}
            onChange={handleInputChange}>

            </input>
            <button className="add-task"
            onClick={addTask}>Add
            </button>
            </div>
            <ol>
                {tasks.map((task,index)=>
                <li key={index}>
                    <span className="text">{task}</span>
                    <button className="delete-button"
                    onClick={deleteTask(index)}>
                        Delete 
                    </button>
                     <button className="move-button"
                    onClick={deleteTask(index)}>
                        Move 
                    </button>
                </li>)}
            </ol>
        </div>
    
    )
}

export default ToDoList