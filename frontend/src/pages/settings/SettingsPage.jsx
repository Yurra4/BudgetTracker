import { useState } from 'react';
import './SettingsPage.css';

import ProfileSettings from '../../components/settings/ProfileSettings.jsx';
import FinanceSettings from '../../components/settings/FinanceSettings.jsx';
import CategoriesSettings from '../../components/settings/CategoriesSettings.jsx';
import SecuritySettings from '../../components/settings/SecuritySettings.jsx';

const TABS = [
    { id: 'profile', label: 'Профіль' },
    { id: 'finance', label: 'Фінанси та сповіщення' },
    { id: 'categories', label: 'Категорії' },
    { id: 'security', label: 'Безпека' },
];

function SettingsPage() {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="settings-page">
            <div className="settings-page__header">
                <h1 className="settings-page__title">Налаштування</h1>
                <p className="settings-page__subtitle">
                    Керуйте профілем, валютою, категоріями та безпекою облікового запису
                </p>
            </div>

            <div className="settings-layout">
                <aside className="settings-tabs">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            className={`settings-tab ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </aside>

                <section className="settings-content">
                    {activeTab === 'profile' && <ProfileSettings />}
                    {activeTab === 'finance' && <FinanceSettings />}
                    {activeTab === 'categories' && <CategoriesSettings />}
                    {activeTab === 'security' && <SecuritySettings />}
                </section>
            </div>
        </div>
    );
}

export default SettingsPage;