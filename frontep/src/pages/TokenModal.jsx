import { useState } from 'react';
import { PropTypes } from 'prop-types';

export default function TokenModal({ onClose, onSubmit }) {
  const [token, setToken] = useState('');

  const handleSubmit = (ev) => {
    ev.preventDefault();
    onSubmit(token);
  };

  return (
    <div className="mt-4 grow flex items-center justify-around">
      <div className="modal-content">
        <h2 className="text-2xl mb-4">Enter Token</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Enter the token"
              value={token}
              onChange={ev => setToken(ev.target.value)}
              className="input-field"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="primary"
            >
              Authenticate
            </button>
            <button
              type="button"
              onClick={onClose}
              className="secondary ml-4"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

TokenModal.propTypes = {
    closeModal: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    onClose: PropTypes.func.isRequired,
  };

