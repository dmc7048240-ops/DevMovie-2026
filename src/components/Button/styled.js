import styled, { css } from "styled-components";

const buttonStyles = css`
  border: 3px solid #ffffff;
    background-color: transparent;
    color: #ffffff;
    border-radius: 10px;
    padding: 10px 20px;
    font-size: 20px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease-in-out;
    &:hover{
        background-color: #ffffff;
        color: #ff0000;
    }
`;


export const ButtonWhite = styled.button`
    ${buttonStyles}
`

export const ButtonRed = styled.button`
    ${buttonStyles}
    background-color: #ff0000;
    border: 4px solid transparent;
    box-shadow: 10px 10px 5px black;

    &:hover{
        box-shadow: 0px 0px 0px 15px rgb(255 0 0 / 30%);
        background-color: #ff0000;
        color: #ffffff;
    }
`;