import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { Navigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

function AddAppointment(){

    const {id} = useParams();

    const [p_name,setPname] = useState('');
    const [d_name,setDname] = useState('');
    const [date,setDate] = useState('');
    const [time,setTime] = useState('');
    const [email,setEmail] = useState('');
    const [phone,setPhone] = useState('');
    const [redirect,setRedirect] = useState(false);
    

    useEffect(()=>{
        if(!id){
            return;
        }
        axios.get('/appointment/'+id).then(response=>{
            const {data} = response;
            setPname(data.p_name);
            setDname(data.d_name);
            setDate(data.date);
            setTime(data.time);
            setPhone(data.phone);
        });
    }, [id]);


    function inputHeader(text){
        return(
        <h2 className="text-xl mt-4">{text}</h2>
        );
    }

    function inputDescription(text){
        return(
    <p className="text-gray-500 text-sm">{text}</p>
        );
    }

    function preInput(header, description) {
        return(
            <>
                {inputHeader(header)}
                {inputDescription(description)}
            </>
        );
    }

   async function saveAppointment(ev){
        ev.preventDefault();
        const appointmentData = {
        p_name,
        d_name,
        date,
        time,
        email,
        phone,
        }
        if(id){
            //update
            await axios.put(`/edit_appointment/${id}`,{
                id,
               ...appointmentData
              });
              toast.success('Appointment Edited Successfully',{
                duration: 5000,
                position: "bottom-center",
               }
               );
             setRedirect(true);
            }else{
                //new place
                await axios.post('/add_appointment',appointmentData);
                toast.success('Appointment Added Successfully',{
                    duration: 5000,
                    position: "bottom-center",
                   }
                   );
                 setRedirect(true);   
        }
}
        
      
    if(redirect){
        return <Navigate to={'/appointments'} />
    }

    return(
        <div>
            <form onSubmit={saveAppointment}>
            {preInput('Patient Name')}
            <input type='text' placeholder="Name of patient"
            value={p_name} onChange={ev => setPname(ev.target.value)}
             />
            {preInput('Doctor Name')}
            <input type="text" placeholder="Doctor Name" 
                value={d_name} onChange={ev => setDname(ev.target.value)}
            />
            
            {preInput('Date','Date of appointment')}
            <textarea value={date} onChange={ev => setDate(ev.target.value)}/>
          
            {preInput('Time','Time of appointment')}
            <textarea value={date} onChange={ev => setDate(ev.target.value)}/>

            {preInput('Email','Patient email')}
            <textarea value={email} onChange={ev => setEmail(ev.target.value)}/>

            {preInput('Phone number','Patient phone number')}
            <textarea value={phone} onChange={ev => setPhone(ev.target.value)}/>
           
            <div>
                <button onClick={saveAppointment} className="primary my-4">Save</button>
            </div>
            </form>
            </div>
    );
}

export default AddAppointment;