import { useState } from "react"
function ToDoList(){
    const [task,setTask]= useState([]);
    const [newTask,setNewTask]= useState('');

    function handleInputChange(event){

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
            <input
            type="text"
            placeholder="Write a task"
            value={newTask}
            onChange={handleInputChange}>

            </input>
            
        </div>
    )
}

export default ToDoList