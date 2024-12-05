import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { NavBars, PageDiv, EmptyDiv } from './Header.styles'
import AInput from 'components/Elements/AInput/AInput'
import UserDropdown from 'components/Elements/UserDropDown/UserDropdown'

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
