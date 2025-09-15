import './Task.css';

export default function Task(props) {
    const { text, isCompleted, deleteTask, complete } = props;

    return (
        <article className='task'>
            <input type='checkbox' checked={isCompleted} onChange={complete} />
            <span className='text'>{text}</span>
            <div className='delete' onClick={deleteTask}>🗙</div>
        </article>
    )
}