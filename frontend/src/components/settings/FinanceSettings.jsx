import { useState } from 'react';
import './SettingsSections.css';

function FinanceSettings() {
    const [currency, setCurrency] = useState(localStorage.getItem('app_currency') || 'UAH');
    const [monthStartDay, setMonthStartDay] = useState(localStorage.getItem('month_start_day') || '1');
    const [budgetAlerts, setBudgetAlerts] = useState(true);
    const [monthlyReport, setMonthlyReport] = useState(true);
    const [saved, setSaved] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('app_currency', currency);
        localStorage.setItem('month_start_day', monthStartDay);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    return (
        <div className="settings-card">
            <h2 className="settings-card__title">Фінанси та сповіщення</h2>
            <p className="settings-card__subtitle">
                Налаштуйте основну валюту, початок фінансового місяця та сповіщення.
            </p>

            <form className="settings-form" onSubmit={handleSubmit}>
                <div className="settings-row">
                    <label className="settings-field">
                        Основна валюта
                        <select
                            className="settings-select"
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                        >
                            <option value="UAH">₴ Гривня (UAH)</option>
                            <option value="USD">$ Долар США (USD)</option>
                            <option value="EUR">€ Євро (EUR)</option>
                        </select>
                    </label>

                    <label className="settings-field">
                        День початку бюджетного місяця
                        <input
                            type="number"
                            min="1"
                            max="28"
                            className="settings-input"
                            value={monthStartDay}
                            onChange={(e) => setMonthStartDay(e.target.value)}
                        />
                    </label>
                </div>

                <div>
                    <div className="settings-toggle-row">
                        <div className="settings-toggle-info">
                            <span className="settings-toggle-title">Попередження про ліміт бюджету</span>
                            <span className="settings-toggle-desc">Сповіщати при витраті понад 80% запланованого ліміту</span>
                        </div>
                        <input
                            type="checkbox"
                            className="settings-checkbox"
                            checked={budgetAlerts}
                            onChange={(e) => setBudgetAlerts(e.target.checked)}
                        />
                    </div>

                    <div className="settings-toggle-row">
                        <div className="settings-toggle-info">
                            <span className="settings-toggle-title">Щомісячний підсумок</span>
                            <span className="settings-toggle-desc">Формувати короткий звіт доходів і витрат в кінці місяця</span>
                        </div>
                        <input
                            type="checkbox"
                            className="settings-checkbox"
                            checked={monthlyReport}
                            onChange={(e) => setMonthlyReport(e.target.checked)}
                        />
                    </div>
                </div>

                <div className="settings-actions">
                    <button type="submit" className="settings-btn-primary">
                        Зберегти параметри
                    </button>
                    {saved && <span className="settings-saved-msg">Збережено!</span>}
                </div>
            </form>
        </div>
    );
}

export default FinanceSettings;