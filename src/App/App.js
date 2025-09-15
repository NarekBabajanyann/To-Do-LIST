import './App.css';
import Header from '../Header/Header';
import Main from '../Main/Main';
import Footer from '../Footer/Footer';
import { useState } from 'react';


export default function App() {
  const [tasks, setTasks] = useState([]);


  const addTask = text => {
    setTasks([...tasks, { id: Date.now(), text, isCompleted: false }])
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const complete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
    ));
  };

  const selectOrDeselect = () => {
    if (tasks.every(task => task.isCompleted === true)) {
      setTasks(tasks.map(task => ({ ...task, isCompleted: false })))
    } else {
      setTasks(tasks.map(task => ({ ...task, isCompleted: true })))
    }
  }

  const clear = () => {
    setTasks(tasks.filter(task => task.isCompleted === false));
  }

  return (
    <div className="App">
      <Header />
      <Main tasks={tasks} addTask={addTask} deleteTask={deleteTask} complete={complete} />
      <Footer tasksCount={tasks.length} complatedCount={tasks.filter(task => task.isCompleted === true).length} selectOrDeselect={selectOrDeselect} clear={clear} />
    </div>
  );
}