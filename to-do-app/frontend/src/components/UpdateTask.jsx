import '../style/addTask'

export default function UpdateTask() {

    const [taskData, setTaskData] = useState();
     
    const {id} = useparams()

    useEffect(() => {
       getTask(id)
    },[])

    const getTask = async (id) => {
   let task = await fetch(`http://localhost:3200/task/{id}`)
   task = await task.json()
   if(task.result) {
    setTaskData(task.result)
   }
    }

    
    return (
        <div className = "container">
            <h1>Update New Task </h1>
            
                <label  htmlFor="Title"></label>
                <input value = {taskData.title} onChange= {(event)=> {
                    setTaskData({...taskData , title : event.target.value})
                }} type="text" name = "title" placeholder = "Enter task here" />
                <label htmlFor=""Description></label>
                <textarea  value = { taskData.description} onChange= {(event)=> {
                    setTaskData({...taskData , discription : event.target.value})
                }}rows  ={4} name="description"  placehoder = "Enter task here" id=""></textarea>

            <button  className = "submit">update task</button>    
            
        </div>
    )
}

