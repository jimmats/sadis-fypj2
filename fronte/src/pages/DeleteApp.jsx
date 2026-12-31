// import React, { useState } from "react";
// import { useHistory } from "react-router-dom";
// import axios from "axios";
// import Modal from "react-modal";
// import { toast } from 'react-hot-toast';

// Modal.setAppElement('#root');

// const DeleteApp = ({ appointmentId, isOpen, onRequestClose }) => {
//     const history = useHistory();
//     const [isDeleting, setIsDeleting] = useState(false);

//     const handleDelete = () => {
//         setIsDeleting(true);
//         axios.delete(`/delete_appointment/:id`)
//             .then(response => {
//                 console.log('Appointment deleted successfully:', response.data);
//                 toast.success('Appointment deleted successfully!')
//                 history.push('/appointments'); // Redirect back to /appointments
//             })
//             .catch(error => {
//                 console.error('Error deleting appointment:', error);
//                 toast.error('Error deleting appointment!');
//                 setIsDeleting(false);
//             });
//     };

//     const customStyles = {
//         content: {
//             width: "30%",
//             height: "30%",
//             margin: "auto",
//             textAlign: "center",
//         },
//     };

//     return (
//         <Modal
//             isOpen={isOpen}
//             onRequestClose={onRequestClose}
//             contentLabel="Delete Appointment"
//             style={customStyles}
//         >
//             <h2>Confirm Deletion</h2>
//             <p>Are you sure you want to delete this appointment?</p>
//             <div className="modal-actions">
//                 <button onClick={handleDelete} disabled={isDeleting} className="btn btn-danger">
//                     {isDeleting ? 'Deleting...' : 'Delete'}
//                 </button>
//                 <button onClick={onRequestClose} className="btn btn-secondary">
//                     Cancel
//                 </button>
//             </div>
//         </Modal>
//     );
// };

// export default DeleteApp;
