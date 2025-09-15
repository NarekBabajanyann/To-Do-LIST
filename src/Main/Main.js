import './Main.css'
import AddForm from '../AddForm/AddForm';
import TasksField from '../TasksField/TasksField';

export default function (props) {
    const { tasks, addTask, deleteTask, complete } = props
    
    return (
        <main>
            <AddForm addTask={addTask} />
            <TasksField tasks={tasks} deleteTask={deleteTask} complete={complete} />
        </main>
    )
}