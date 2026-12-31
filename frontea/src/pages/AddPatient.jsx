import { useState, useEffect } from 'react';
import "../components/dashboard/areaTable/AreaTable.scss"; // Importing the same table styling as Doctors component
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { Navigate } from 'react-router-dom';

const AddPatient = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    address: '',
    phoneNumber: '',
    email: '',
    maritalStatus: '',
    nextOfKin: '',
    nextOfKinRelationship: '',
    nextOfKinContact: ''
  });

  const [age, setAge] = useState('');
  const [redirect, SetRedirect] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  useEffect(() => {
    if (formData.dob) {
      const calculatedAge = calculateAge(formData.dob);
      setAge(calculatedAge);

      if (calculatedAge < 8 || calculatedAge > 60) {
        setFormData(prevState => ({
          ...prevState,
          dob: ''
        }));
        setAge('');
        toast.error('Age must be between 8 and 60 years.');
      }
    }
  }, [formData.dob]);

  if (redirect) {
    return <Navigate to={'/patient'} />;
  }

  const handleSubmit = async () => {
    try {
      // Check if phone number or email already exists
      const checkUniqueResponse = await axios.post('/patient/check_unique', {
        phoneNumber: formData.phoneNumber,
        email: formData.email
      });

      if (checkUniqueResponse.data.existsPhoneNumber) {
        toast.error('Phone number already exists.');
        return;
      }

      if (checkUniqueResponse.data.existsEmail) {
        toast.error('Email already exists.');
        return;
      }

      // Check if patient with the same first name, last name, and DOB already exists
      const checkExistingPatientResponse = await axios.post('/patient/check_existing', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        dob: formData.dob
      });

      if (checkExistingPatientResponse.data.exists) {
        toast.error('Patient with the same first name, last name, and date of birth already exists.');
        return;
      }

      // Add patient
      await axios.post('/patient/add_patient', formData);
      toast.success('Patient Added Successfully');
      SetRedirect(true);
    } catch (error) {
      console.error('Error adding patient:', error);
      toast.error('Failed to add patient, please try again');
    }
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const getCurrentDate = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // Months are zero-based
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <section className="content-area-table">
      <div className="data-table-info">
        <h1 className="data-table-title text-center">BIO DATA</h1>
      </div>
      <div className="data-table-diagram">
        <form>
          <div className="form-group">
            <label>First Name</label>
            <input 
              type="text" 
              name="firstName" 
              value={formData.firstName} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input 
              type="text" 
              name="lastName" 
              value={formData.lastName} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Date of Birth: </label>
            <input 
              type="date" 
              name="dob" 
              value={formData.dob} 
              onChange={handleChange} 
              max={getCurrentDate()} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Age</label>
            <input 
              type="text" 
              name="age" 
              value={age} 
              readOnly 
            />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input 
              type="text" 
              name="address" 
              value={formData.address} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input 
              type="tel" 
              name="phoneNumber" 
              value={formData.phoneNumber} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Marital Status</label>
            <input 
              type="text" 
              name="maritalStatus" 
              value={formData.maritalStatus} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Next of Kin</label>
            <input 
              type="text" 
              name="nextOfKin" 
              value={formData.nextOfKin} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Next of Kin Relationship</label>
            <input 
              type="text" 
              name="nextOfKinRelationship" 
              value={formData.nextOfKinRelationship} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <label>Next of Kin Contact</label>
            <input 
              type="tel" 
              name="nextOfKinContact" 
              value={formData.nextOfKinContact} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="flex mt-4">
            <button type="button" className="primary2 rounded-xl justify-center" onClick={handleSubmit}>Submit</button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default AddPatient;
