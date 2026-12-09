import '../style/addTask'

export default function AddTask() {

    const [taskData, setTaskData] = useState();
    const navigate = useNavigate();

    const handleAddTask = async () => {
        console.log(taskData);
        let result =  await fetch('http://localhost:3200/add-task', {
            method : 'POST',
            body:JSON.stringify(taskdata),
            header : {
                'Content-Type' : 'Application/JSON'
            }
        })
        result = await result.json()

        if(result) {
            navigate('/')
            console.log("new task added");
             
        }
    }
    return (
        <div className = "container">
            <h1>Add New Task </h1>
            
                <label htmlFor="Title"></label>
                <input onChange= {(event)=> {
                    setTaskData({...taskData , title : event.target.value})
                }} type="text" name = "title" placeholder = "Enter task here" />
                <label htmlFor=""Description></label>
                <textarea  onChange= {(event)=> {
                    setTaskData({...taskData , discription : event.target.value})
                }}rows  ={4} name="description"  placehoder = "Enter task here" id=""></textarea>

            <button  onClick = {handleAddTask} className = "submit">Add new task</button>    
            
        </div>
    )
}

