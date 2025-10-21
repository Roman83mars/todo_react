import { ToDo } from '../../../models/todo-item';
import './ToDoListItem.scss';
import { ToastContainer, toast } from 'react-toastify';

export const ToDoListItem = (props: { toDoItem: ToDo, updateToDo: Function, deleteToDo: Function }) => {
    const updateNotify = () => toast('Задача изменена!', {
        position: 'bottom-right',
    });
    const deleteNotify = () => {
        toast('Задача удалена!', {
            position: 'bottom-right',
        })
        setTimeout(() => {
            props.deleteToDo(props.toDoItem)
        }, 1000);
    };
    return (
        <li className="todo-list-item__wrapper">
            <span>{props.toDoItem.text}</span>
            <div className="todo-list-item__buttons">
                <button
                    className="btn-trash"
                    onClick={deleteNotify}
                ></button>
                <ToastContainer />
                <button
                    className={props.toDoItem.isDone ? 'btn-check' : 'btn-uncheck'}
                    onClick={() => props.updateToDo(props.toDoItem)}
                    onMouseDown={updateNotify}
                ></button>
                <ToastContainer />
            </div>
        </li>
    );
}