import { ToDoListItem } from "./ToDoListItem/ToDoListItem";
import { ToDo } from "../../models/todo-item";
import { ToDoContainer, ToDoLists } from "./ToDoList.styled";

export const ToDoList = (props: { todos: ToDo[], updateToDo: Function, deleteToDo: Function }) => {
    const checkedList = () => {
        return props.todos
            .filter(item => !item.isDone)
            .map((item, index) => {
                return <ToDoListItem key={index} toDoItem={item} updateToDo={props.updateToDo} deleteToDo={props.deleteToDo} />
            });
    }
    const unCheckedList = () => {
        return props.todos
            .filter(item => item.isDone)
            .map((item, index) => {
                return <ToDoListItem key={index} toDoItem={item} updateToDo={props.updateToDo} deleteToDo={props.deleteToDo} />
            })
    }

    return (
        <ToDoContainer>
            <ToDoLists $isDone={false}>
                {checkedList()}
            </ToDoLists>
            <ToDoLists $isDone={true}>
                {unCheckedList()}
            </ToDoLists>
        </ToDoContainer>
    );
}