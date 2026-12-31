import { Modal, Button, Form } from 'react-bootstrap';
import PropTypes from 'prop-types';
import { toast } from 'react-hot-toast';

const SendByEmailModal = ({ show, handleClose, handleSendEmail, email, returnDate, firstName, lastName, daysRemaining }) => {
  const formattedDate = new Date(returnDate).toLocaleDateString();
  const message = `
  Dear Patient, ${firstName} ${lastName}
  This is a reminder of your next antenatal visit on date: ${formattedDate}. You have ${daysRemaining} days remaining.
  `;

  const handleSend = () => {
    handleSendEmail(email, message)
      .then(() => {
        toast.success('Email sent successfully');
        handleClose();
      })
      .catch(() => {
        toast.error('Failed to send email');
      });
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Send by Email</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="formEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              readOnly
            />
          </Form.Group>
          <Form.Group controlId="formMessage">
            <Form.Label>Message</Form.Label>
            <Form.Control as="textarea" rows={3} value={message} readOnly />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <div className='flex'>
          <Button variant="secondary" onClick={handleClose} className='primary3 rounded-xl'>
            Close
          </Button>
          <Button variant="primary" onClick={handleSend} className='mx-40 primary3 rounded-xl'>
            Send Email
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

SendByEmailModal.propTypes = {
  show: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleSendEmail: PropTypes.func.isRequired,
  email: PropTypes.string.isRequired,
  firstName: PropTypes.string.isRequired,
  lastName: PropTypes.string.isRequired,
  returnDate: PropTypes.string.isRequired,
  daysRemaining: PropTypes.number.isRequired,
};

const SendByPhoneModal = ({ show, handleClose, handleSendPhone, phoneNumber, returnDate, firstName, lastName, daysRemaining }) => {
  const formattedDate = new Date(returnDate).toLocaleDateString();
  const message = `
  Dear Patient, ${firstName} ${lastName}
  This is a reminder for your next antenatal visit on date: ${formattedDate}. You have ${daysRemaining} days remaining.
  `;

  const handleSend = () => {
    handleSendPhone(phoneNumber, message)
      .then(() => {
        toast.success('SMS sent successfully');
        handleClose();
      })
      .catch(() => {
        toast.error('Failed to send SMS');
      });
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Send by Phone</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="formPhone">
            <Form.Label>Phone number</Form.Label>
            <Form.Control
              type="tel"
              placeholder="Enter phone number"
              value={phoneNumber}
              readOnly
            />
          </Form.Group>
          <Form.Group controlId="formMessage">
            <Form.Label>Message</Form.Label>
            <Form.Control as="textarea" rows={3} value={message} readOnly />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <div className='flex'>
          <Button variant="secondary" onClick={handleClose} className='primary3 rounded-xl'>
            Close
          </Button>
          <Button variant="primary" onClick={handleSend} className='mx-40 primary3 rounded-xl'>
            Send SMS
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

SendByPhoneModal.propTypes = {
  show: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
  handleSendPhone: PropTypes.func.isRequired,
  phoneNumber: PropTypes.string.isRequired,
  returnDate: PropTypes.string.isRequired,
  firstName: PropTypes.string.isRequired,
  lastName: PropTypes.string.isRequired,
  daysRemaining: PropTypes.number.isRequired,
};

export { SendByEmailModal, SendByPhoneModal };
