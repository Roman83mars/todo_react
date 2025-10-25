import { ToDo } from "../../models/todo-item"
import { ListLink } from "./ListItem.styled"

export const ListItem = ({ todo }: { todo: ToDo }) => {
    return (
        <ListLink
            $isDone={todo.isDone}
            to={`/list/${todo.id}`}
            rel="noreferrer"
        >{todo.text}</ListLink>
    )
}