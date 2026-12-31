import { useContext, useState } from 'react';
import axios from 'axios';
import "./FormStyles.scss"; // Assuming you create a separate SCSS file for styling
import { UserContext } from '../UserContext'; // Import UserContext
import { toast } from 'react-hot-toast';

const Emergency = () => {
  const { user } = useContext(UserContext); // Access user object from context
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  // Remove unused variables if they are not needed
  // const [username, setUsername] = useState(user.username);
  // const fetchedUsername = user.username;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Fetch username from context (already available)
      const fetchedUsername = user.username;

      // Submit complaint with username included
      const complaintData = { ...formData, username: fetchedUsername };
      const submitResponse = await axios.post('/complaint', complaintData);
      console.log('Complaint submitted successfully:', submitResponse.data);
      toast.success('Emergency successfully lodged');

      // Optionally, you can reset the form here
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting complaint:', error);
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Your name.." required />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email.." required />

        <label htmlFor="phone">Phone</label>
        <input type="text" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="Your phone.." />

        <label htmlFor="subject">Subject</label>
        <textarea id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject.." style={{ height: '200px' }} required></textarea>

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Write something.." style={{ height: '200px' }} required></textarea>

        <button type="submit" className='primary'>Submit</button>
      </form>
    </div>
  );
};

export default Emergency;
