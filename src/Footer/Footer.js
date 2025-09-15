import './Footer.css';

export default function Footer(props) {
    const { tasksCount, complatedCount, selectOrDeselect, clear } = props;
    return (
        <footer>
            <span>{complatedCount}/{tasksCount}</span>
            <div>
                <input type='checkbox' id='selectAll' onChange={selectOrDeselect} checked={complatedCount === tasksCount && tasksCount !== 0} />
                <label htmlFor='selectAll'>{complatedCount === tasksCount && tasksCount != 0 ?
                    "Deselect" : "Select"}</label>
            </div>
            <button onClick={clear}>CLEAR</button>
        </footer >
    )
}