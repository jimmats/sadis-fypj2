import { useState } from 'react';
import { useParams } from 'react-router-dom';
import SendByPhone from './SendByPhone';


const SendByPhoneWrapper = () => {
  const { triageID } = useParams();
  const [isOpen, setIsOpen] = useState(true);

  const handleCloseModal = () => {
    setIsOpen(false);
    // Optionally, navigate back to the previous page or another route
  };

  if (!isOpen) return null;

  return (
    <SendByPhone triageID={triageID} closeModal={handleCloseModal} />
  );
};

export default SendByPhoneWrapper;
