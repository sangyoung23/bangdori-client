import React from 'react'
import Lottie from 'lottie-react'
import loadingLottie from 'assets/lottie/loading.json'

export const Loader = () => {
    const style = {
        height: 300,
        width: 300,
    }

    return (
        <>
            <Lottie animationData={loadingLottie} style={style} />
        </>
    )
}
