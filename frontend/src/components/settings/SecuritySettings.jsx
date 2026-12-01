import { useState } from 'react';
import './SettingsSections.css';

function SecuritySettings() {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [saved, setSaved] = useState(false);

    const handleChangePassword = (e) => {
        e.preventDefault();
        if (newPassword.length < 8) return;
        setCurrentPassword('');
        setNewPassword('');
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    return (
        <div className="settings-card">
            <h2 className="settings-card__title">Безпека</h2>
            <p className="settings-card__subtitle">
                Змініть пароль або керуйте доступом до облікового запису.
            </p>

            <form className="settings-form" onSubmit={handleChangePassword}>
                <div className="settings-row">
                    <label className="settings-field">
                        Поточний пароль
                        <input
                            type="password"
                            className="settings-input"
                            placeholder="Введіть поточний пароль"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            required
                        />
                    </label>

                    <label className="settings-field">
                        Новий пароль (мін. 8 символів)
                        <input
                            type="password"
                            className="settings-input"
                            placeholder="Створіть новий пароль"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            minLength={8}
                            required
                        />
                    </label>
                </div>

                <div className="settings-actions">
                    <button type="submit" className="settings-btn-primary">
                        Оновити пароль
                    </button>
                    {saved && <span className="settings-saved-msg">Пароль оновлено!</span>}
                </div>
            </form>

            <div className="danger-zone">
                <h3 className="danger-zone__title">Видалення облікового запису</h3>
                <p className="danger-zone__desc">
                    Усі ваші транзакції та бюджети буде видалено без можливості відновлення.
                </p>
                <button
                    type="button"
                    className="settings-btn-danger"
                    onClick={() => alert('Функція видалення запрацює після підключення бекенду.')}
                >
                    Видалити обліковий запис
                </button>
            </div>
        </div>
    );
}

export default SecuritySettings;