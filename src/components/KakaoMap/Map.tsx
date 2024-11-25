import React, { useEffect } from 'react'

declare global {
    interface Window {
        kakao: any
    }
}

const Map = () => {
    useEffect(() => {
        if (!window.kakao || !window.kakao.maps) {
            console.error('Kakao Maps SDK is not loaded.')
            return
        }

        const container = document.getElementById('map')
        const options = {
            center: new window.kakao.maps.LatLng(37.5665, 126.978),
            level: 3,
        }

        const map = new window.kakao.maps.Map(container, options)
        const geocoder = new window.kakao.maps.services.Geocoder()

        // 주소 검색 후 결과를 지도에 표시
        geocoder.addressSearch(
            '서울특별시 화곡동 987-1',
            (result: any, status: any) => {
                if (status === window.kakao.maps.services.Status.OK) {
                    const coords = new window.kakao.maps.LatLng(
                        result[0].y,
                        result[0].x,
                    )

                    // 커스텀 마커 이미지 설정
                    const imageSrc =
                        'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/marker_red.png' // 마커 이미지 URL
                    const imageSize = new window.kakao.maps.Size(64, 69) // 마커 이미지의 크기
                    const imageOption = {
                        offset: new window.kakao.maps.Point(27, 69),
                    } // 마커의 좌표에서 이미지 좌표

                    const markerImage = new window.kakao.maps.MarkerImage(
                        imageSrc,
                        imageSize,
                        imageOption,
                    )

                    // 커스텀 마커 생성
                    const marker = new window.kakao.maps.Marker({
                        map: map,
                        position: coords,
                        image: markerImage, // 커스텀 이미지 적용
                    })

                    // 지도 중심 이동
                    map.setCenter(coords)
                } else {
                    console.error('Address search failed:', status)
                }
            },
        )
    }, [])

    return (
        <div
            id="map"
            style={{
                width: '100%',
                height: '500px',
                border: '2px solid #ddd',
                borderRadius: '8px',
            }}
        ></div>
    )
}

export default Map
