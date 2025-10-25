import styled, { css } from 'styled-components'
import { Link } from "react-router-dom"

export const ListLink = styled(Link) <{ $isDone: boolean }>`
    text-decoration: none;
    padding: 10px;

    ${props => props.$isDone && css`
        color: green;
    `}
        
    ${props => !props.$isDone && css`
        color: red;
    `}
`