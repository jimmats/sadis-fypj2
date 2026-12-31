import { useState } from 'react';
import { useParams } from 'react-router-dom';
import ViewTriage from './ViewTriage';

const ViewTriageWrapper = () => {
  const { triageID } = useParams();
  const [isOpen, setIsOpen] = useState(true);

  const handleCloseModal = () => {
    setIsOpen(false);
    // Optionally, navigate back to the previous page or another route
  };

  if (!isOpen) return null;

  return (
    <ViewTriage triageID={triageID} closeModal={handleCloseModal} />
  );
};

export default ViewTriageWrapper;
