import React from 'react'
import Lottie from 'lottie-react'
import loadingLottie from 'assets/lottie/loading.json'
import { useUiStateStore } from 'store/UiState'

const Loader = () => {
    const isLoading = useUiStateStore(state => state.isLoading)

    if (!isLoading) return null

    const style = {
        height: 250,
        width: 250,
        position: 'fixed' as const,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 1000,
    }

    return <Lottie animationData={loadingLottie} style={style} />
}

export default Loader
