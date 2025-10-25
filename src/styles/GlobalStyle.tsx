import styled, { createGlobalStyle } from "styled-components";
import normalize from "styled-normalize";

export const GlobalStyle = createGlobalStyle`
    ${normalize}

    * {
        box-sizing: border-box;
    }

    body {
        background-color: #edf0f1;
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
`