import styled from '@emotion/styled'

export const Wrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: flex-start;
    height: 200vh;
`
export const TitleWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-bottom: 16px;
`

export const ContantWrap = styled.div`
    width: 80%;
    height: 100%;
    margin-top: 2%;
`

export const Title = styled.h1`
    font-size: 23px;
    font-weight: 500;
    background-clip: text;
    -webkit-background-clip: text;
    text-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    letter-spacing: 2px;
    width: 440%;
`

export const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    border-radius: 8px;
    background-color: #fafafa;
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1);
    margin-top: 40px;
    position: relative;
    margin: 6% 0;
`

export const TableCaption = styled.caption`
    position: absolute;
    top: -35px;
    padding: 5px 10px;
    font-size: 16px;
    font-weight: bold;
    color: #747474;
    border-radius: 5px;
`

export const Cell = styled.td`
    width: 35%;
    height: 60px;
    text-align: center;
    background-color: #fff;
    color: #000;
    font-size: 14px;
    line-height: 2;
    padding: 1% 0.5%;
`

export const CellInput = styled.td`
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 90%;
    height: 60px;
    text-align: center;
    background-color: #fff;
    color: #000;
    font-size: 14px;
    line-height: 2;
    padding: 1% 0.1%;
`

export const CellInput2 = styled.td`
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 100%;
    height: 60px;
    text-align: center;
    background-color: #fff;
    color: #000;
    font-size: 14px;
    line-height: 2;
    padding: 1% 0.5%;
`

export const SpecialCell = styled(Cell)`
    width: 14%;
    background-color: #f9f9f9;
    vertical-align: middle;
`

export const MapCell = styled(Cell)`
    width: 50%;
    background-color: #f9f9f9;
    vertical-align: middle;
`
export const BtnCell = styled(Cell)`
    text-align: start;
    padding-left: 10px;
`

export const ImgCell = styled(SpecialCell)`
    width: 6.5% !important;
    height: 200px !important;
`

export const ImageContainer = styled.div`
    display: inline-flex;
    gap: 10px;
    width: 100%;
    padding: 5px 0;
    max-width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
`

export const ImageWrapper = styled.div`
    display: inline-block;
    height: 100px;
    width: 100px;
    background-color: #ddd;
    border-radius: 5px;
    overflow: hidden;
    position: relative;
`

export const ImagePreview = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`

export const RemoveButton = styled.button`
    position: absolute;
    top: 5px;
    right: 5px;
    background: #ff0000;
    color: white;
    border: none;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    cursor: pointer;
    font-size: 14px;
    display: flex;
    justify-content: center;
    align-items: center;
`

export const JosoPopWrap = styled.div`
    width: 100%;
`
