import { ToDo } from '../../../models/todo-item';
import { ToastContainer, toast } from 'react-toastify';
import { ToDoItem, ToDoItemControl, ToDoItemControls, ToDoItemText } from './ToDoListItem.styled';

import checkIcon from '../../../assets/images/check.png'
import uncheckIcon from '../../../assets/images/uncheck.png'
import trashIcon from '../../../assets/images/trash.png'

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
        <ToDoItem>
            <ToDoItemText>{props.toDoItem.text}</ToDoItemText>
            <ToDoItemControls>
                <ToDoItemControl
                    icon={trashIcon}
                    onClick={deleteNotify}
                ></ToDoItemControl>
                <ToastContainer />
                <ToDoItemControl
                    icon={props.toDoItem.isDone ? checkIcon : uncheckIcon}
                    onClick={() => props.updateToDo(props.toDoItem)}
                    onMouseDown={updateNotify}
                ></ToDoItemControl>
                <ToastContainer />
            </ToDoItemControls>
        </ToDoItem>
    );
}