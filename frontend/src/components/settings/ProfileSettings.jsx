import { useState, useRef } from 'react';
import DefaultAvatar from '../../assets/icons/avatar.svg';
import './SettingsSections.css';

function ProfileSettings() {
    const [name, setName] = useState(localStorage.getItem('user_name') || 'Олександр');
    const [email, setEmail] = useState(localStorage.getItem('user_email') || 'oleksandr@moneymap.ua');
    const [avatar, setAvatar] = useState(localStorage.getItem('user_avatar') || '');
    const [error, setError] = useState('');
    const [saved, setSaved] = useState(false);

    const fileInputRef = useRef(null);

    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            setError('Оберіть файл зображення (PNG, JPG, WEBP).');
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError('Файл завеликий. Максимальний розмір — 2 МБ.');
            return;
        }

        setError('');
        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatar(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleRemoveAvatar = () => {
        setAvatar('');
        setError('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('user_name', name);
        localStorage.setItem('user_email', email);

        if (avatar) {
            localStorage.setItem('user_avatar', avatar);
        } else {
            localStorage.removeItem('user_avatar');
        }

        // Повідомляємо Header, що аватарка або ім'я змінилися
        window.dispatchEvent(new Event('profileUpdated'));

        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    return (
        <div className="settings-card">
            <h2 className="settings-card__title">Профіль користувача</h2>
            <p className="settings-card__subtitle">
                Оновіть фото профілю, ім’я та електронну пошту для облікового запису.
            </p>

            <form className="settings-form" onSubmit={handleSubmit}>
                <div className="settings-avatar-row">
                    <img
                        src={avatar || DefaultAvatar}
                        alt="avatar"
                        className="settings-avatar-img"
                    />

                    <div className="settings-avatar-controls">
                        <div className="settings-avatar-buttons">
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                className="settings-file-input"
                                onChange={handleAvatarChange}
                            />
                            <button
                                type="button"
                                className="settings-btn-secondary"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                Змінити фото
                            </button>

                            {avatar && (
                                <button
                                    type="button"
                                    className="settings-btn-text-danger"
                                    onClick={handleRemoveAvatar}
                                >
                                    Видалити
                                </button>
                            )}
                        </div>
                        <span className="settings-toggle-desc">
                            JPG, PNG або WEBP. Максимум 2 МБ.
                        </span>
                        {error && <span className="settings-error-msg">{error}</span>}
                    </div>
                </div>

                <div className="settings-row">
                    <label className="settings-field">
                        Ім’я
                        <input
                            type="text"
                            className="settings-input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </label>

                    <label className="settings-field">
                        Електронна пошта
                        <input
                            type="email"
                            className="settings-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </label>
                </div>

                <div className="settings-actions">
                    <button type="submit" className="settings-btn-primary">
                        Зберегти зміни
                    </button>
                    {saved && <span className="settings-saved-msg">Зміни збережено!</span>}
                </div>
            </form>
        </div>
    );
}

export default ProfileSettings;