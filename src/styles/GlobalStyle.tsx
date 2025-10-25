import styled, { createGlobalStyle } from "styled-components";
import normalize from "styled-normalize";
import { Theme } from "../models/theme";

export const GlobalStyle = createGlobalStyle<{ theme: Theme }>`
    ${normalize}

    * {
        box-sizing: border-box;
    }

    body {
        transition: background-color .2s;
        background-color: ${({ theme }) => theme.colors.backgroundSecondary};
        padding: 50px 0 0 0;
        font-family: 'Roboto', sans-serif;
        font-size: 16px;
        line-height: 1.429;
        color: black;
    }

    .container {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 20px;
    }
`

export const NotFoundSpan = styled.span<{ icon: string }>`
    font-size: 300px;
    line-height: 0.9;
    background-image: url(${(props) => props.icon});
    background-repeat: no-repeat;
    letter-spacing: 50px;
    background-position: 5px;
    
`