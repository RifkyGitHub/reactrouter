import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Container from './HelloWorld/Container.jsx'
import HelloWorld from './HelloWorld/HelloWorld.jsx'
import TodoList from './ToDoList/Todo.jsx'
import Todo from './ToDoList/Todo.jsx'
import AlertButton from './MyButton/AlertButton.jsx'
import MyButton from './MyButton/MyButton.jsx'
import Toolbar from './MyButton/Toolbar.jsx'
import SearchForm from './form/SearchForm.jsx'
import SayHelloForm from './form/SayHelloForm.jsx'
import Counter from './form/Counter.jsx'
import ContactForm from './Contact/ContactForm.jsx'
import Task from './Task/Task.jsx'
import TaskForm from './Task/TaskForm.jsx'
import TaskList from './Task/TaskList.jsx'
import Counterr from './Counter/Counterr.jsx'
import CounterApp from './Counter/CounterApp.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Container>
    <HelloWorld/>
    <TodoList/>
    <Todo/>
    <AlertButton text="click" message={"button clicked!"} />
    <MyButton text="hit me !" onSmash={() => alert ("you hit me")} />
      <Toolbar onClick={(e) => {e.stopPropagation(); alert ("you click toolbar !")}}/>
        <SearchForm/>
        <SayHelloForm/>
        <Counter/>
        <ContactForm/>
        <Task/>
        <TaskForm/>
        <TaskList/>
        <Counterr/>
        <CounterApp/>
    </Container>
  </StrictMode>,
)
