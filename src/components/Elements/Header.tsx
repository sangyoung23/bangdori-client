import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'
import styled from '@emotion/styled'
import AInput from 'components/Elements/AInput'
import UserDropdown from 'components/Elements/UserDropdown'
import { Link } from 'react-router-dom'

const NavBars = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 45px;
    height: 80px;
    background-color: #f7f7fa;
`

const PageDiv = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 500px;
    margin-left: 25px;
`

const EmptyDiv = styled.div`
    display: flex;
    align-items: center;
`

const Header = () => {
    const styles = {
        icon: {
            paddingRight: '40px',
            color: 'blue',
            fontSize: '22px',
        },
        link: { textDecoration: 'none', color: '#000000' },
    }
    return (
        <NavBars>
            <EmptyDiv>
                <Link style={styles.link} to="/">
                    <FontAwesomeIcon style={styles.icon} icon={faHouse} />
                </Link>
                <AInput
                    type="text"
                    iconType="search"
                    width="300px"
                    placeholder="Search"
                />
                <PageDiv>
                    <Link style={styles.link} to="/">
                        매물관리
                    </Link>
                    <Link style={styles.link} to="/map">
                        맵검색
                    </Link>
                    <Link style={styles.link} to="/product/registration">
                        매물등록
                    </Link>
                    <Link style={styles.link} to="/bargain/registration">
                        매매등록
                    </Link>
                    <Link style={styles.link} to="/rent/registration">
                        임대등록
                    </Link>
                </PageDiv>
            </EmptyDiv>
            <UserDropdown />
        </NavBars>
    )
}

export default Header
