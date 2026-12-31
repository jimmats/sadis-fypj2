import { useEffect, useState } from "react";
import AreaCard from "./AreaCard";
import "./AreaCards.scss";
import axios from 'axios';

const AreaCards = () => {

  // const [appointmentCount, setAppointmentCount] = useState(0);
  const [patientCount, setPatientCount] = useState(0);
  const [doctorCount, setDoctorCount] = useState(0);
  // useEffect(() => {
  //   // Fetch appointment count from backend
  //   axios.get('/appointment/count')
  //     .then(response => {
  //       setAppointmentCount(response.data.count);
  //     })
  //     .catch(error => {
  //       console.error('Error fetching appointment count:', error);
  //     });
  // }, []);

  useEffect(() => {
    // Fetch appointment count from backend
    axios.get('/patient/count')
      .then(response => {
        setPatientCount(response.data.count);
      })
      .catch(error => {
        console.error('Error fetching patient count:', error);
      });
  }, []);

  useEffect(() => {
    // Fetch appointment count from backend
    axios.get('/hworker_count')
      .then(response => {
        setDoctorCount(response.data.counthw);
      })
      .catch(error => {
        console.error('Error fetching doctor count:', error);
      });
  }, []);

  return (
    <section className="content-area-cards">
      <AreaCard
        colors={["#e4e8ef", "#475be8"]}
        percentFillValue={80}
        cardInfo={{
          title: "Health Care Workers",
          value: doctorCount.toString(),
          text: "Total Number of Doctors",
        }}
      />
      <AreaCard
        colors={["#e4e8ef", "#4ce13f"]}
        percentFillValue={20}
        cardInfo={{
          title: "Patients",
          value: patientCount.toString(),
          text: "Total Number of Patients",
        }}
      />
      {/* <AreaCard
        colors={["#e4e8ef", "#f29a2e"]}
        percentFillValue={40}
        cardInfo={{
          title: "Appointments",
          value: appointmentCount.toString(),
          text: "Scheduled Appointments",
        }}
      /> */}
    </section>
  );
};

export default AreaCards;
