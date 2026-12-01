import { useState } from 'react';
import './SettingsSections.css';

const DEFAULT_CATEGORIES = [
    'Продукти',
    'Транспорт',
    'Житло',
    'Розваги',
    'Покупки',
    'Здоров’я',
    'Кафе та ресторани',
    'Комунальні послуги',
];

function CategoriesSettings() {
    const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
    const [newCategory, setNewCategory] = useState('');

    const handleAddCategory = (e) => {
        e.preventDefault();
        const trimmed = newCategory.trim();
        if (!trimmed || categories.includes(trimmed)) return;
        setCategories([...categories, trimmed]);
        setNewCategory('');
    };

    const handleRemoveCategory = (name) => {
        setCategories(categories.filter((item) => item !== name));
    };

    return (
        <div className="settings-card">
            <h2 className="settings-card__title">Категорії транзакцій</h2>
            <p className="settings-card__subtitle">
                Додавайте власні категорії або видаляйте ті, якими не користуєтесь.
            </p>

            <form className="categories-add-row" onSubmit={handleAddCategory}>
                <input
                    type="text"
                    className="settings-input"
                    placeholder="Назва нової категорії..."
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                />
                <button type="submit" className="settings-btn-primary">
                    Додати
                </button>
            </form>

            <div className="categories-list">
                {categories.map((cat) => (
                    <div key={cat} className="category-chip">
                        <span>{cat}</span>
                        <button
                            type="button"
                            className="category-chip__remove"
                            onClick={() => handleRemoveCategory(cat)}
                            title="Видалити"
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CategoriesSettings;