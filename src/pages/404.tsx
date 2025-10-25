import { Link } from "react-router-dom"
import { NotFoundSpan } from "../styles/GlobalStyle"

import eggIcon from '../assets/images/egg.png'

export const NotFound = () => {
    return (
        <div className="container">
            <h1>Страница не найдена</h1>
            <NotFoundSpan icon={eggIcon}>4 4</NotFoundSpan>
            <Link to='/'>Бежать домой!</Link>
            <h3>Пока дракон не вылупился</h3>
        </div>
    )
}