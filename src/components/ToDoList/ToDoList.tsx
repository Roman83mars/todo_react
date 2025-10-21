import { ToDoListItem } from "./ToDoListItem/ToDoListItem";
import "./ToDoList.scss";
import { ToDo } from "../../models/todo-item";

export const ToDoList = (props: { todos: ToDo[], updateToDo: Function, deieteToDo: Function }) => {
    const checkedList = () => {
        return props.todos
            .filter(item => !item.isDone)
            .map((item, index) => {
                return <ToDoListItem key={index} toDoItem={item} updateToDo={props.updateToDo} deieteToDo={props.deieteToDo} />
            });
    }
    const unCheckedList = () => {
        return props.todos
            .filter(item => item.isDone)
            .map((item, index) => {
                return <ToDoListItem key={index} toDoItem={item} updateToDo={props.updateToDo} deieteToDo={props.deieteToDo} />
            })
    }

    return (
        <div className="todo-container">
            <ul className="todo-list failed">
                {checkedList()}
            </ul>
            <ul className="todo-list completed">
                {unCheckedList()}
            </ul>
        </div>
    );
}