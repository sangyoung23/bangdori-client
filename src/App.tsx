import 'App.css'
import { Route, Routes } from 'react-router-dom'
import Loader from 'components/Elements/Loader/Loader'
import Login from 'components/Pages/Login/Login'
import Home from 'components/Pages/Home/Home'
import Map from 'components/KakaoMap/Map'
import ProdRegistration from 'components/Pages/ProdRegistration'
import BarRegistration from 'components/Pages/BarRegistration'
import RentRegistration from 'components/Pages/RentRegistration'

const App = () => {
    return (
        <>
            <Loader />
            <Routes>
                {/* <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} /> */}
                <Route path="/login" element={<Login />} />
                {/* 매물관리 */}
                <Route path="/" element={<Home />} />
                {/* 맵검색 */}
                <Route path="/map" element={<Map />} />
                {/* 매물등록 */}
                <Route
                    path="/product/registration"
                    element={<ProdRegistration />}
                />
                {/* 매매등록 */}
                <Route
                    path="/bargain/registration"
                    element={<BarRegistration />}
                />
                {/* 임대등록 */}
                <Route
                    path="/rent/registration"
                    element={<RentRegistration />}
                />
            </Routes>
        </>
    )
}

export default App
