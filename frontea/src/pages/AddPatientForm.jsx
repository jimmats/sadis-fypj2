import { useState, useEffect } from "react";
import axios from "axios";
import Modal from "react-modal";
import DatePicker from "react-datepicker"; // Import date picker component
import "react-datepicker/dist/react-datepicker.css"; // Date picker styles
import "../components/dashboard/areaTable/AreaTable.scss";
import AddIcon from "../assets/icons/add.svg";

Modal.setAppElement('#root');

function AddPatientf() {
    const [patients, setPatients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUserID, setSelectedUserID] = useState(null);
    const [initialStartDate, setInitialStartDate] = useState(new Date());

    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = () => {
        axios.get('/user-patients')
            .then(response => setPatients(response.data))
            .catch(error => console.error('Error fetching patients:', error));
    };

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedUserID(null); // Reset selected user ID
        setInitialStartDate(new Date()); // Reset initial start date
    };

    const handleAddPatient = () => {
        if (!selectedUserID) {
            console.error('No user selected.');
            return;
        }
    
        // Format date to 'YYYY-MM-DD' format
        const formattedDate = initialStartDate.toISOString().split('T')[0];
    
        axios.post('/add-patient', { userID: selectedUserID, initialStartDate: formattedDate })
            .then(response => {
                console.log('Patient added successfully:', response.data);
                // Optionally, you can fetch updated patients list after adding
                fetchPatients();
                closeModal(); // Close modal after adding patient
            })
            .catch(error => console.error('Error adding patient:', error));
    };
    
    const handleSelectUser = (userID) => {
        setSelectedUserID(userID);
    };

    const customStyles = {
        content: {
            width: "50%", // Adjust the width as needed
            height: "70%", // Adjust the height as needed
            margin: "auto",
        },
    };

    return (
        <section className="content-area-table">
            <div className="data-table-info">
                <h4 className="data-table-title">Add Patient</h4>
                <button onClick={openModal} className="inline-block rounded-2xl p-1 flex justify-center items-center">
                    <h5 className="data-table-info text-sm">Select Patient</h5>
                    <img className="rounded-sm h-10 w-10" src={AddIcon} alt="Select Patient" />
                </button>
            </div>

            <Modal
                isOpen={isModalOpen}
                onRequestClose={closeModal}
                contentLabel="Select Patient"
                style={customStyles}
            >
                <button onClick={closeModal} className="close-modal">Close</button>
                <div className="data-table-diagram">
                    <table>
                        <thead>
                            <tr>
                                <th>User ID</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map(patient => (
                                <tr key={patient.id}>
                                    <td>{patient.id}</td>
                                    <td>{patient.username}</td>
                                    <td>{patient.email}</td>
                                    <td>
                                        <button onClick={() => handleSelectUser(patient.id)}>Add as Patient</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {selectedUserID && (
                    <div className="datepicker-container">
                        <label>Select Initial Start Date:</label>
                        <DatePicker
                            selected={initialStartDate}
                            onChange={date => setInitialStartDate(date)}
                            dateFormat="MMMM d, yyyy"
                        />
                        <button onClick={handleAddPatient}>Add Patient</button>
                    </div>
                )}
            </Modal>
        </section>
    );
}

export default AddPatientf;
