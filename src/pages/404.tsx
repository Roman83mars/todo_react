import { Link } from "react-router-dom"

export const NotFound = () => {
    return (
        <div className="container">
            <h1>Страница не найдена</h1>
            <span className="span_404">4 4</span>
            <Link to='/'>Бежать домой!</Link>
            <h3>Пока дракон не вылупился</h3>
        </div>
    )
}