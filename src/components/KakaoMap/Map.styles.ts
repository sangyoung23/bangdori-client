import styled from '@emotion/styled'

export const CommDiv = styled.div`
    display: flex;
    justify-content: start;
    align-items: center;
    margin: 2rem 0;
    padding: 0 40px;
    flex-wrap: nowrap;

    @media (max-width: 1024px) {
        flex-wrap: wrap;
        gap: 10px;
        padding: 0 20px;
    }

    @media (max-width: 768px) {
        justify-content: center;
        align-items: stretch;
        padding: 0 15px;
    }
`

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    height: 100vh;

    @media (min-width: 1024px) {
        flex-direction: row;
    }
`

export const Sidebar = styled.div`
    width: 100%;
    padding: 16px;
    overflow-y: auto;

    height: auto;

    @media (min-width: 1024px) {
        width: 360px;
        height: 100vh;
    }
`

export const MapWrapper = styled.div`
    flex: 1;
    min-height: 60vh;
    border: 2px solid #ddd;
    border-radius: 8px;
    margin-top: 16px;
    background-color: #f0f0f0;

    @media (max-width: 1024px) {
        min-height: 50vh;
    }

    @media (max-width: 768px) {
        min-height: 40vh;
    }
`

export const Card = styled.div`
    background-color: #ffffff;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 16px;
    margin-bottom: 12px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: transform 0.2s ease;

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }

    h3 {
        font-size: 16px;
        font-weight: bold;
        margin-bottom: 10px;
    }

    p {
        font-size: 14px;
        color: #555;
        margin: 8px 0;
    }

    .highlight {
        color: #ff6b6b;
        font-weight: bold;
    }

    @media (max-width: 1024px) {
        padding: 12px;
    }

    @media (max-width: 768px) {
        padding: 10px;
    }
`

export const BtnDiv = styled.div`
    display: flex;
    justify-content: center;
    margin-top: 10px;

    @media (max-width: 768px) {
        align-items: stretch;
        justify-content: space-around;

        > * {
            margin-bottom: 10px;
            width: 50px;
        }
    }

    @media (min-width: 1024px) {
        justify-content: flex-start;
        gap: 10px;
    }
`
