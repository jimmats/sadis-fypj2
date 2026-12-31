import { useState } from 'react';
import { useParams } from 'react-router-dom';
import EditTriage from './EditTriage';  // Adjust path as necessary
import { PropTypes } from 'prop-types';

const EditTriageWrapper = ({ refreshTriageData }) => {
  const { triageID } = useParams();
  const [isOpen, setIsOpen] = useState(true);

  const handleCloseModal = () => {
    setIsOpen(false);
    // Optionally, navigate back to the previous page or another route
  };

  if (!isOpen) return null;

  return (
    <EditTriage
      triageID={triageID}
      closeModal={handleCloseModal}
      refreshTriageData={refreshTriageData}
    />
  );
};

EditTriageWrapper.propTypes = {
  refreshTriageData: PropTypes.func.isRequired,
};

export default EditTriageWrapper;
