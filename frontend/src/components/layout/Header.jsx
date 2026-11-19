import { useState } from 'react';

import './Header.css';

import Avatar from '../../assets/icons/avatar.svg'
import registrationButton from '../../assets/icons/registrationButton.svg'

import RegistrationModal from '../modals/RegistrationModal.jsx'

function Header() {
    //стан кнопки реєстрації
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    //стан модального вікна 'заєреструватись'
    const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

    return (
        <>

        <header>
            <div className='user_registration'>
                <img src={Avatar}
                alt="avatar" 
                className='user_profile__photo'
                />

                    <span className='user_name'>
                        Name
                    </span>

                <div className='registration-menu'>
                    <button 
                className='registration-button'
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <img 
                    className='registrationButton'
                    src={registrationButton} 
                    alt="registration" 
                    />
                </button>

                {isMenuOpen && (
                    <div className='registration-dropdown'>
                        <button 
                        className='dropdown-item'
                        >
                            Увійти
                        </button>

                        <button
                        className='dropdown-item'
                        onClick={() => {
                            setIsRegistrationOpen(true)
                            setIsMenuOpen(false)
                        }}
                        >
                            Заєреструватись
                        </button>
                    </div>
                )}
                </div>
            </div>

            
        </header>
        
        {isRegistrationOpen && (
            <RegistrationModal 
                onClose = {() => setIsRegistrationOpen(false)} 
            />
        )}

        </>
    )
}

export default Header;