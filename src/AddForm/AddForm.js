import './AddForm.css';
import { useState } from 'react';

export default function AddForm(props) {
    const { addTask } = props;
    const [text, setText] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim() === '') return;
        addTask(text)
        setText('');
    };

    return (
        <form className='AddForm'yo onSubmit={handleSubmit}>
            <input type='text' placeholder='Enter task...' required autoFocus value={text} maxLength={150} onChange={e => { setText(e.target.value) }} />
            <button type='submit'>Add</button>
        </form>
    )

}
