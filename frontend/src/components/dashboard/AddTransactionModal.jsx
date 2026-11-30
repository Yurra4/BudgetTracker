import './AddTransactionModal.css';

function AddTransactionModal({ onClick }) {
    return (
        <button
            className='AddTransactionModal-btn'
            onClick={onClick}
        >
            + Додати транзакцію
        </button>
    )
}

export default AddTransactionModal;