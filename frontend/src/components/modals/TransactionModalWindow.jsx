import "./TransactionModalWindow.css"

import CloseTransactionBtn from '../../assets/icons/x.svg';

function TransactionModalWindow({ onClose }) {

    const categories = [
        { id: 1, title: 'Продукти' },
        { id: 2, title: 'Транспорт' },
        { id: 3, title: 'Житло' },
        { id: 4, title: 'Розваги' },
        { id: 5, title: 'Покупки' },
        { id: 6, title: "Здоров'я" },
        { id: 7, title: 'Кафе та ресторани' },
        { id: 8, title: 'Комунальні послуги' },
        { id: 9, title: 'Інше' }
    ];

    return (
        <div className="modal-overlay">
            <div className="modal-window">

                <div className="modal-header">
                    <h2>Додати транзакцію</h2>

                    <button
                        className="modal-close"
                        onClick={onClose}
                    >
                        <img
                            src={CloseTransactionBtn}
                            className="modal-close-img"
                            alt="Закрити"
                        />
                    </button>
                </div>

                <div className="modal-categories">
                    category
                </div>

            </div>
        </div>
    );
}

export default TransactionModalWindow;