import './LogInModal.css'

import MoneyMapLogo from '../../assets/icons/MoneyMapLogo.svg'
import ExitLogo from '../../assets/icons/exit.svg'

function LogInModal({ onClose, onSwitchToRegister  }) {
    return (
        <div className="logIn-overlay">

            <div className="logIn-modal">

                <div className='LogIn-header'>
                
                    <div className='moneyMap-logo'>
                        <img src={MoneyMapLogo} alt="" className='moneyMap-logo-img'/>
                
                        <span className='MoneyMap-name'>
                            MoneyMap
                        </span>
                    </div>
                
                    <button type="button" onClick={onClose} className='exit-btn'>
                        <img src={ExitLogo} alt="exit" className = "exit-logo"/>
                    </button>
                </div>

                <h2 className='LogIn-main-text'>Увійдіть у обліковий запис</h2>
                <span className='LogIn-second-text'>Продовжіть керувати фінансами разом із MoneyMap.</span>

                <form className='logIn-labels'>

                    <label className='logIn-label'>Електронна пошта</label>
                    <input className='logIn-input'
                        type="email"
                        placeholder="Введіть електронну адресу"
                    />

                    <label className='logIn-label'>Пароль</label>
                    <input className='logIn-input'
                        type="password"
                        placeholder="Створіть надійний пароль"
                    />

                </form>

                <button type="submit" className='LogIn-submit-btn'>
                        Увійти
                </button>

            </div>

        </div>
    )
}

export default LogInModal