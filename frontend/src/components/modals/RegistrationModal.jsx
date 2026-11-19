import './RegistrationModal.css';

import MoneyMapLogo from '../../assets/icons/MoneyMapLogo.svg'
import ExitLogo from '../../assets/icons/exit.svg'

function RegistrationModal({ onClose }) {
    return (
        <div className="registration-overlay">

            <div className="registration-modal">

                <div className='registration-header'>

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

                <h2 className='registration-main-text'>Створіть обліковий запис</h2>
                <span className='registration-second-text'>Почніть керувати фінансами разом із MoneyMap.</span>

                <form className='registration-labels'>
                    <label className='registration-label'>Ім'я</label>
                    <input className='registration-input'
                        type="text"
                        placeholder="Введіть ваше ім’я"
                    />

                    <label className='registration-label'>Електронна пошта</label>
                    <input className='registration-input'
                        type="email"
                        placeholder="Введіть електронну адресу"
                    />

                    <label className='registration-label'>Пароль</label>
                    <input className='registration-input'
                        type="password"
                        placeholder="Створіть надійний пароль"
                    />

                    <span className='registration-form-footer'>Щонайменше 8 символів</span>
                </form>

                <button type="submit" className='registration-submit-btn'>
                        Зареєструватися
                </button>

            </div>

        </div>
    );
}

export default RegistrationModal;