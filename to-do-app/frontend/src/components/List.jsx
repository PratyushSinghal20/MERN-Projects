import {Fragment, useEffect , useState} from "react"
import "../style/list.css "

export default function List() {
  const [taskData, setTaskData] = useState();

  useEffect(() => {
    getListData();
  }, []);

  const getListData = async () => {
    let list = await fetch("http://localhost:3200/tasks ");
    list = await list.json();

    if (list.success) {
      setTaskData(list.result);
    }
  }

  const deleteTask = async(id) => {
     let list = await fetch("http://localhost:3200/delete/ "+id, {method : 'delete'});
    list = await list.json();

    if (list.success) {
       getListData() 
    }
  

  }
  return(

  <div>
    <h1>To do List</h1>

    <ul className = "task-list">
      <li className = "list-header">s.no</li>
      <li className = "list-header">Title</li>
      <li className = "list-header">Description</li>
      <li className = "list-header">Action</li>

      {taskData && taskData.map((item, index) => {
        <Fragment key = {item._id}>
          <li className = "list-item">{index + 1}</li>
          <li className = "list-item">{item.title}</li>
          <li className = "list-item">{item.description}</li>
          <li className = "list-item">
            <button className = "delete-item" onClick ={()=>deleteTask(item._id)}>Delete</button>
            <Link to = {"/update/"+item._id } className = "delete-item">Update</Link></li>

        </Fragment>
      })}
    </ul>
  </div>
  )
}
