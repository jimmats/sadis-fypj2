import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import 'react-time-picker/dist/TimePicker.css';
import TimePicker from 'react-time-picker';
import { Modal, Button, Form } from 'react-bootstrap';

function AddReminder() {
    const { id } = useParams();
    const navigate = useNavigate(); // To handle navigation

    const [p_name, setPname] = useState('');
    const [date, setDate] = useState(new Date()); // Initialize with current date
    const [time, setTime] = useState(''); // Initialize with empty time
    const [phone, setPhone] = useState('');
    const [showPhoneModal, setShowPhoneModal] = useState(false); // Modal visibility
    const [message, setMessage] = useState(''); // Editable message

    useEffect(() => {
        if (!id) {
            return;
        }
        axios.get(`/appointment/${id}`).then(response => {
            const { data } = response;
            setPname(data.p_name);
            setDate(new Date(data.date)); // Parse date string to Date object
            setTime(data.time);
            setPhone(data.phone);
        });
    }, [id]);

    const generateMessage = () => {
        const formattedDate = new Date(date).toLocaleDateString();
        return `Dear Patient ${p_name}, this is a reminder for your next antenatal visit on ${formattedDate} at ${time}.`;
    };

    const handleSendPhone = async (phoneNumber, message) => {
        try {
            await axios.post('/send-sms', { phone, message });
        } catch (error) {
            throw new Error('Error sending SMS');
        }
    };

    const handleSend = () => {
        handleSendPhone(phone, message)
            .then(() => {
                toast.success('SMS sent successfully');
                setShowPhoneModal(false);
            })
            .catch(() => {
                toast.error('Failed to send SMS');
            });
    };

    // Update message when form details change
    useEffect(() => {
        setMessage(generateMessage());
    }, [p_name, date, time]);

    return (
        <div>
            <form>
                <h2 className="text-xl mt-4">Patient Name</h2>
                <input
                    type='text'
                    placeholder="Enter patient name"
                    value={p_name}
                    onChange={ev => setPname(ev.target.value)}
                />

                <h2 className="text-xl mt-4">Date</h2>
                <DatePicker
                    selected={date}
                    onChange={date => setDate(date)}
                    minDate={new Date()} // Restrict to future dates
                    dateFormat="yyyy-MM-dd"
                />

                <h2 className="text-xl mt-4">Time</h2>
                <TimePicker
                    onChange={time => setTime(time)}
                    value={time}
                    disableClock={false} // Enable clock interface
                    clearIcon={null} // Remove clear icon
                />

                <h2 className="text-xl mt-4">Phone Number</h2>
                <input
                    type="tel"
                    placeholder="Patient phone number"
                    value={phone}
                    onChange={ev => setPhone(ev.target.value)}
                />

                <h2 className="text-xl mt-4">Message</h2>
                <input
                    type="text"
                    placeholder="Generated message"
                    value={message}
                    onChange={ev => setMessage(ev.target.value)}
                />

                <div>
                    <Button type="button" className="primary my-4" onClick={() => setShowPhoneModal(true)}>Send SMS</Button>
                    <Button type="button" className="secondary my-4" onClick={() => navigate(-1)}>Back</Button>
                </div>
            </form>

            {/* Phone Modal */}
            <Modal show={showPhoneModal} onHide={() => setShowPhoneModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Send by Phone</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group controlId="formPhone">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control
                                type="tel"
                                placeholder="Enter phone number"
                                value={phone}
                                readOnly
                            />
                        </Form.Group>
                        <Form.Group controlId="formMessage">
                            <Form.Label>Message</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                value={message}
                                onChange={ev => setMessage(ev.target.value)}
                            />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <div className='flex'>
                        <Button variant="secondary" onClick={() => setShowPhoneModal(false)} className='primary3 rounded-xl'>
                            Close
                        </Button>
                        <Button variant="primary" onClick={handleSend} className='mx-40 primary3 rounded-xl'>
                            Send SMS
                        </Button>
                    </div>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default AddReminder;
