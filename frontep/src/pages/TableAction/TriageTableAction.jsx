import { useEffect, useRef, useState } from "react";
import { HiDotsHorizontal } from "react-icons/hi";
import { Link } from "react-router-dom";
import { PropTypes } from 'prop-types';
import jsPDF from "jspdf";
import axios from 'axios';
import { toast } from 'react-hot-toast';

const TriageTableAction = ({ triageID, patientID }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const dropdownRef = useRef(null);

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const downloadTriageAsPDF = async () => {
    try {
      // Fetch triage data
      const triageResponse = await axios.get(`/triage/get_triage/${triageID}`);
      const triage = triageResponse.data;

      // Fetch patient data
      const patientResponse = await axios.get(`/patient/view_patient/${patientID}`);
      const patient = patientResponse.data;

      const doc = new jsPDF();

      // Add patient name and ID as header
      doc.setFontSize(16);
      doc.text(`Patient: ${patient.firstName} ${patient.lastName}`, 10, 10);
      doc.text(`Patient ID: ${patient.patientID}`, 10, 20);
      doc.setFontSize(12);

      // Format dates
      const formatDate = (date) => {
        const parsedDate = new Date(date);
        return isNaN(parsedDate) ? "Invalid Date" : parsedDate.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        });
      };

      // Add triage details
      const yOffset = 30;
      doc.text(`Doctor Name: ${triage.doctorName || ''}`, 10, yOffset);
      doc.text(`Last Normal Menstrual Period: ${formatDate(triage.lmp)}`, 10, yOffset + 10);
      doc.text(`BP (mmHg/mmHg): ${triage.bp || ''}`, 10, yOffset + 20);
      doc.text(`MUAC (cm): ${triage.muac || ''}`, 10, yOffset + 30);
      doc.text(`Parity (Para): ${triage.para || ''}`, 10, yOffset + 40);
      doc.text(`Abortions: ${triage.abortions || ''}`, 10, yOffset + 50);
      doc.text(`Temperature (deg Celsius): ${triage.temperature || ''}`, 10, yOffset + 60);
      doc.text(`Height (cm): ${triage.height || ''}`, 10, yOffset + 70);
      doc.text(`Weight (kg): ${triage.weight || ''}`, 10, yOffset + 80);
      doc.text(`Gravida: ${triage.gravida || ''}`, 10, yOffset + 90);
      doc.text(`Estimated Due Date: ${formatDate(triage.edd)}`, 10, yOffset + 100);
      doc.text(`HIV Status: ${triage.hivStatus || ''}`, 10, yOffset + 110);
      doc.text(`Fundal Height (cm): ${triage.fundalHeight || ''}`, 10, yOffset + 120);
      doc.text(`Weeks of Amenorrhea: ${triage.weeksOfAmenorrhea || ''}`, 10, yOffset + 130);
      doc.text(`Presentation: ${triage.presentation || ''}`, 10, yOffset + 140);
      doc.text(`Lie: ${triage.lie || ''}`, 10, yOffset + 150);
      doc.text(`Position: ${triage.position || ''}`, 10, yOffset + 160);
      doc.text(`Return Date: ${formatDate(triage.returnDate)}`, 10, yOffset + 170);
      doc.text(`Fetal Heart (bpm): ${triage.fetalHeart || ''}`, 10, yOffset + 180);
      doc.text(`Relation to Brim: ${triage.relationToBrim || ''}`, 10, yOffset + 190);

      doc.save(`${patient.firstName}triage_${triage.triageID}.pdf`);
      toast.success('PDF downloaded successfully');
    } catch (error) {
      console.error('Error downloading triage as PDF:', error);
      toast.error('Failed to download PDF, please try again');
    }
  };

  return (
    <>
      <button
        type="button"
        className="action-dropdown-btn"
        onClick={handleDropdown}
      >
        <HiDotsHorizontal size={18} />
        {showDropdown && (
          <div className="action-dropdown-menu" ref={dropdownRef}>
            <ul className="dropdown-menu-list">
              <li className="dropdown-menu-item">
                <Link to={`/view_triage/${triageID}`} className="dropdown-menu-link">
                  View
                </Link>
              </li>
              <li className="dropdown-menu-item">
                <button onClick={downloadTriageAsPDF} className="dropdown-menu-link">
                  Download PDF
                </button>
              </li>
            </ul>
          </div>
        )}
      </button>
    </>
  );
};

TriageTableAction.propTypes = {
  triageID: PropTypes.string.isRequired,
  patientID: PropTypes.string.isRequired,
  onTriageDeleted: PropTypes.func.isRequired,
};

export default TriageTableAction;
