import './TasksField.css';
import Task from '../Task/Task';
import { useEffect, useRef } from 'react';

export default function TasksField(props) {
    const { tasks, deleteTask, complete } = props;

    const containerRef = useRef(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTo({
                top: containerRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [tasks]);


    return (
        <section className='TasksField' ref={containerRef}>
            {tasks.map(task => {
                return (
                    <Task
                        text={task.text}
                        isCompleted={task.isCompleted}
                        deleteTask={() => deleteTask(task.id)}
                        complete={() => complete(task.id)}
                    />)
            })}
        </section>
    )
}