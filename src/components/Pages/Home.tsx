import React, { useEffect, useState } from 'react'
import Header from 'components/Elements/Header'
import styled from '@emotion/styled'
import ACheckBoxGroup from 'components/Elements/ACheckBoxGroup'
import { useAxios } from 'api/Axios'
import axios from 'axios'

// const CommDiv = styled.div`
//     display: flex;
// `

function Home() {
    const { get } = useAxios()

    useEffect(() => {
        async function getCommCode() {
            const response = await get('/api/comm/code/comms')

            if (response.valid) {
                console.log(response.result, 'result') // response.result.list 로 접근할 수도 있음
            }
        }
        getCommCode()
    }, [])

    return (
        <div>
            <Header />
            {/* <CommDiv>

            </CommDiv> */}
        </div>
    )
}

export default Home
