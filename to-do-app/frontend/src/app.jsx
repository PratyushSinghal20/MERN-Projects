
import NavBar from '/./components/NavBar'
import './style/app.css'
import AddTask from '/./components/addTask'
import List from './components/List'
import UpdateTask from './components/UpdateTask'

export function App() {
  

  return (
    <>
    <NavBar/>

    <Routes>
      <Route path ='/' element= {<List/>}   />

       <Route path ='/add' element= {<AddTask/>}   />

       <Route path = '/update/:id' element = {<UpdateTask/> } />
    </Routes>
    </>
  )
}
