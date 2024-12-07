import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { NavBars, PageDiv, EmptyDiv } from './Header.styles'
import { HeaderProps } from 'types/header.type'
import AInput from 'components/Elements/AInput/AInput'
import UserDropdown from 'components/Elements/UserDropDown/UserDropdown'

const Header: React.FC<HeaderProps> = ({ handleInputChange }) => {
    const styles = {
        icon: {
            paddingRight: '10px',
            color: '#007bff',
            fontSize: '24px',
            marginRight: '25px',
        },
        link: {
            textDecoration: 'none',
            color: '#333',
            fontWeight: '500',
            fontSize: '16px',
        },
    }

    return (
        <NavBars>
            <EmptyDiv>
                <Link style={styles.link} to="/">
                    <FontAwesomeIcon style={styles.icon} icon={faHouse} />
                </Link>
                <AInput
                    onChange={handleInputChange}
                    type="text"
                    iconType="search"
                    width="300px"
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
