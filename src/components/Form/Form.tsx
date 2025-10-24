import { useState } from 'react';
import './Form.scss';
import { ToastContainer, toast } from 'react-toastify';

export const Form = (props: { createNewToDo: Function }) => {
    const notify = () => toast('Новая задача добавлена!', {
        position: 'bottom-right',
    });
    const [text, setText] = useState<string>('');

    const formSubmit = (event: React.SyntheticEvent) => {
        event.preventDefault()
        if (text) {
            props.createNewToDo(text);
            setText('');
        }
    }

    return (
        <div className="form-wrapper">
            <form action="#" onSubmit={formSubmit}>
                <label>
                    <input
                        value={text}
                        type="text"
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button onClick={notify}></button>
                    <ToastContainer />
                </label>
            </form>
        </div>
    );
}