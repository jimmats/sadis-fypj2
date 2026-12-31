// db_controller.js

import mysql from "mysql";

const dbController = () => {
    const con = mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3308),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });

    con.connect((err) => {
        if (err) {
            throw err;
        } else {
            console.log('Connected to database');
        }
    });

    const signup = (username, email,type, password, status, callback) => {
        con.query(`SELECT email FROM users WHERE email = ?`, [email], (err, result) => {
            if (err) {
                callback(err, null);
            } else {
                if (result.length === 0) {
                    const query = `INSERT INTO users (username,type, email, password, email_status) VALUES (?,?, ?, ?, ?)`;
                    con.query(query, [username,type, email, password, status], callback);
                } else {
                    const userExistsErr = new Error('User with this email already exists');
                    callback(userExistsErr, null);
                }
            }
        });
    };

    const verify = (username, email, token, callback) => {
        const query = `INSERT INTO verify (username, email, token) VALUES (?, ?, ?)`;
        con.query(query, [username, email, token], callback);
    };

    const getUserId = (email, callback) => {
        const query = `SELECT * FROM verify WHERE email = ?`;
        con.query(query, [email], callback);
    };

    const matchtoken = (id, token, callback) => {
        const query = "SELECT * FROM `verify` WHERE token = ? AND id = ?";
        con.query(query, [token, id], callback);    
        console.log(`Executing query: ${query} with values token=${token}, id=${id}`);
    };
    
    const matchPatientToken = (patientID, phoneNumber, token, callback) => {
        const query = `
            SELECT * FROM paccess 
            WHERE patientID = ? AND phoneNumber = ? 
            ORDER BY createdAt DESC 
            LIMIT 1
        `;
        con.query(query, [patientID, phoneNumber], (err, results) => {
            if (err) {
                return callback(err, null);
            }
            // Compare the token only with the latest entry
            if (results.length > 0 && results[0].token === token) {
                callback(null, results);
            } else {
                callback(null, []);
            }
        });
        console.log(`Executing query: ${query} with values patientID=${patientID}, phoneNumber=${phoneNumber}`);
    };

    const matchPatientEmailToken = (patientID, email, token, callback) => {
        const query = `
            SELECT * FROM peaccess 
            WHERE patientID = ? AND email = ? 
            ORDER BY createdAt DESC 
            LIMIT 1
        `;
        con.query(query, [patientID, email], (err, results) => {
            if (err) {
                return callback(err, null);
            }
            // Compare the token only with the latest entry
            if (results.length > 0 && results[0].token === token) {
                callback(null, results);
            } else {
                callback(null, []);
            }
        });
        console.log(`Executing query: ${query} with values patientID=${patientID}, email=${email}`);
    };


    const updateverify = (email, email_status, callback) => {
        const query = `UPDATE users SET email_status = ? WHERE email = ?`;
        con.query(query, [email_status, email], callback);
        console.log(`Executing query: ${query} with values email_status=${email_status}, email=${email}`);
    };

    const findOne = (email,callback) =>{
        const query = `SELECT * FROM users WHERE email=?`;
        con.query(query, [email], callback);
        console.log(query);
    }
    const temp = (id,email,token,callback) =>{
        const query = `INSERT INTO temp(id,email,token)VALUES(?,?,?)`;
        con.query(query, [id,email,token], callback);
        console.log(query);
    }

    const add_doctor = (
        first_name,
        last_name,
        email,
        dob,
        gender,
        address,
        phone_number,
        image,
        department,
        biography,
        callback
    ) =>{
        const query = `INSERT INTO doctor(
        first_name,
        last_name,
        email,
        dob,
        gender,
        address,
        phone_number,
        image,
        department,
        biography
        )VALUES(?,?,?,?,?,?,?,?,?,?)`;
        con.query(query, [
        first_name,
        last_name,
        email,
        dob,
        gender,
        address,
        phone_number,
        image,
        department,
        biography
        ], callback);
        console.log(query);
    }

    const getAllDoc = (callback) =>{
        const query = `SELECT * FROM doctor`;
        con.query(query, [], callback);
        console.log(query);
    }

    const getDocbyId = (id,callback) =>{
        const query = `SELECT * FROM doctor WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    }

    const editDoc = (
        first_name,
        last_name,
        email,
        dob,
        gender,
        address,
        phone_number,
        image,
        department,
        biography,
        callback
    ) =>{
        const query = `UPDATE doctor SET
        first_name = ?,
        last_name = ?,
        email = ?,
        dob = ?,
        gender = ?,
        address = ?,
        phone_number = ?,
        image = ?,
        department = ?,
        biography = ?
        WHERE id = ?; 
    `;
        con.query(query, [
        first_name,
        last_name,
        email,
        dob,
        gender,
        address,
        phone_number,
        image,
        department,
        biography
        ], callback);
        console.log(query);
    }

    const deleteDoc = (id,callback) =>{
        const query = `DELETE FROM doctor WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    }

    const searchDoc = (id,callback) =>{
        const query = `SELECT * FROM doctor WHERE first_name LIKE ?`;
        con.query(query, [`%${key}%`], callback);
        console.log(query);
    }

    const countDoctors = (callback) => {
        const query = `SELECT COUNT(*) AS count FROM doctor`; // Counting all rows in the 'appointment' table
        con.query(query, (err, result) => {
          if (err) {
            console.error('Error querying database:', err);
            callback(err, null);s
          } else {
            console.log('Query result:', result);
            callback(null, result[0].count); // Extracting count from result
          }
        });
      };

    const getalldept = (callback) =>{
        const query = `SELECT * FROM department`;
        con.query(query, [], callback);
        console.log(query);
    }

    const getleavebyid = (id,callback) =>{
        const query = `SELECT * FROM leaves WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    }

    const delete_leave = (id,callback) =>{
        const query = `DELETE FROM leaves WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    }

    const add_leave = (name,id,type,from,to,reason,callback) =>{
        const query = `INSERT INTO leaves(
            employee,
            emp_id,
            leave_type,
            date_from,
            date_to,
            reason
        )VALUES(?,?,?,?,?,?)`;
        con.query(query, [id,name,type,from,to,reason], callback);
        console.log(query);
    }

    const getAllLeave = (id,callback) =>{
        const query = `SELECT * FROM leaves`;
        con.query(query, [], callback);
        console.log(query);
    }

    const getAllemployee= (id,callback) =>{
        const query = `SELECT * FROM employee`;
        con.query(query, [id], callback);
        console.log(query);
    }

    const add_employee = (name,email,contact,join_date,role,salary,callback) =>{
        const query = `INSERT INTO employee(
            name,
            email,
            contact,
            join_date,
            role,
            salary
        )VALUES(?,?,?,?,?,?)`;
        con.query(query, [name,email,contact,join_date,role,salary], callback);
        console.log(query);
    }

    const searchEmp = (key,callback) =>{
        const query = `SELECT * FROM employee WHERE first_name LIKE ?`;
        con.query(query, [`%${key}%`], callback);
        console.log(query);
    }

    const delete_employee = (id,callback) =>{
        const query = `DELETE FROM employee WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    }

    const edit_employee = (id,name,email,contact,join_date,role,callback) =>{
        const query = `UPDATE employee SET 
        name=?, 
        email=?,
        contact=?,
        join_date=?,
        role=?
        WHERE id=?`;
        con.query(query, [id,name,email,contact,join_date,role], callback);
        console.log(query);
    }

    const getEmpbyId = (id,callback) =>{
        const query = `SELECT * FROM employee WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    }

    const edit_leave = (id,name,leave_type,from,to,reason,callback) =>{
        const query = `UPDATE leaves SET 
        name=?, 
        leave_type=?,
        from=?,
        to=?,
        reason=?
        WHERE id=?`;
        con.query(query, [id,name,email,contact,join_date,role], callback);
        console.log(query);
    }

    const checkToken = (token, callback) => {
        const query = "SELECT * FROM `temp` WHERE `token` = ?";
        con.query(query, [token], callback);
        console.log(query);
    };
    

    const setpassword = (id, password, callback) => {
        const query = "UPDATE `users` SET `password` = ? WHERE `id` = ?";
        con.query(query, [password, id], callback);
    };

    
    const addMed = (name, p_date, expire, e_date, price, quantity, callback) => {
        const query = `INSERT INTO store (name, p_date, expire, expire_end, price, quantity) VALUES (?, ?, ?, ?, ?, ?)`;
        con.query(query, [name, p_date, expire, e_date, price, quantity], callback);
        console.log(query);
    };
    
    const getMedbyId = (id, callback) => {
        const query = `SELECT * FROM store WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    };
    
    const editmed = (id, name, p_date, expire, e_date, price, quantity, callback) => {
        const query = `UPDATE store SET 
            name=?, 
            p_date=?, 
            expire=?, 
            expire_end=?, 
            price=?, 
            quantity=? 
            WHERE id=?`;
        con.query(query, [name, p_date, expire, e_date, price, quantity, id], callback);
        console.log(query);
    };
    
    const getallmed = (callback) => {
        const query = `SELECT * FROM store ORDER BY id DESC`;
        con.query(query, callback);
        console.log(query);
    };
    
    
    
    const add_dept = (name, desc, callback) => {
        const query = `INSERT INTO departments (department_name, department_desc) VALUES (?, ?)`;
        con.query(query, [name, desc], callback);
        console.log(query);
    };

    
    const delete_department = (id, callback) => {
        const query = `DELETE FROM departments WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    };
    
    const getdeptbyId = (id, callback) => {
        const query = `SELECT * FROM departments WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    };
    
    const edit_dept = (id, name, desc, callback) => {
        const query = `UPDATE departments SET 
            department_name=?, 
            department_desc=? 
            WHERE id=?`;
        con.query(query, [name, desc, id], callback);
        console.log(query);
    };
    
    const getuserdetails = (username, callback) => {
        const query = `SELECT * FROM users WHERE username=?`;
        con.query(query, [username], callback);
        console.log(query);
    };
    
    const edit_profile = (id, username, email, password, callback) => {
        const query = `UPDATE users SET 
            username=?, 
            email=?, 
            password=? 
            WHERE id=?`;
        con.query(query, [username, email, password, id], callback);
        console.log(query);
    };
    
    
    const deleteleave = (id, callback) => {
        const query = `DELETE FROM leaves WHERE id=?`;
        con.query(query, [id], callback);
        console.log(query);
    };
    
    const getAllappointment = (callback) => {
        const query = "SELECT * FROM appointment";
        con.query(query, callback);
        console.log(query);
      };
    
      const countAppointments = (callback) => {
        const query = `SELECT COUNT(*) AS count FROM appointment`; // Counting all rows in the 'appointment' table
        con.query(query, (err, result) => {
          if (err) {
            console.error('Error querying database:', err);
            callback(err, null);
          } else {
            console.log('Query result:', result);
            callback(null, result[0].count); // Extracting count from result
          }
        });
      };
    
      const add_appointment = (
        p_name,
        department,
        d_name,
        date,
        time,
        email,
        phone,
        callback
      ) => {
        const query = `INSERT INTO appointment (patient_name, department, doctor_name, date, time, email, phone) 
                       VALUES (?, ?, ?, ?, ?, ?, ?)`;
        con.query(query, [p_name, department, d_name, date, time, email, phone], callback);
      };

      const deleteappointment = (id, callback) => {
        const query = "DELETE FROM appointment WHERE id = ?";
        con.query(query, [id], (err, result) => {
            if (err) {
                console.error('Error deleting appointment:', err);
                return callback(err);
            }
            console.log('Deleted appointment with ID:', id);
            callback(null, result);
        });
    };

    const add_patient = (firstName, lastName, dob, address, phoneNumber, email, maritalStatus, nextOfKin, nextOfKinRelationship, nextOfKinContact, callback) => {
        const query = `INSERT INTO patients (firstName, lastName, dob, address, phoneNumber, email, maritalStatus, nextOfKin, nextOfKinRelationship, nextOfKinContact) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        con.query(query, [firstName, lastName, dob, address, phoneNumber, email, maritalStatus, nextOfKin, nextOfKinRelationship, nextOfKinContact], callback);
        console.log(query);
    };
    
    const editPatient = (id, firstName, lastName, dob, address, phoneNumber, email, maritalStatus, nextOfKin, nextOfKinRelationship, nextOfKinContact, callback) => {
        const query = `UPDATE patients SET firstName=?, lastName=?, dob=?, address=?, phoneNumber=?, email=?, maritalStatus=?, nextOfKin=?, nextOfKinRelationship=?, nextOfKinContact=? WHERE patientID=?`;
        con.query(query, [firstName, lastName, dob, address, phoneNumber, email, maritalStatus, nextOfKin, nextOfKinRelationship, nextOfKinContact, id], callback);
        console.log(query);
    };
    
    const deletePatient = (id, callback) => {
        const query = `DELETE FROM patients WHERE patientID=?`;
        con.query(query, [id], callback);
        console.log(query);
    };
    
    const getAllPatients = (callback) => {
        const query = `SELECT * FROM patients`;
        con.query(query, callback);
        console.log(query);
    };
    
    const searchPatients = (key, callback) => {
        const query = `SELECT * FROM patients WHERE nextOfKin LIKE ? OR firstName LIKE ? OR lastName LIKE ? OR email LIKE ? OR phoneNumber LIKE ?`;
        con.query(query, [`%${key}%`, `%${key}%`, `%${key}%`, `%${key}%`, `%${key}%`], callback);
        console.log(query);
    };
    
    const countPatients = (callback) => {
        const query = `SELECT COUNT(*) AS count FROM patients`; // Counting all rows in the 'patients' table
        con.query(query, (err, result) => {
          if (err) {
            console.error('Error querying database:', err);
            callback(err, null);
          } else {
            console.log('Query result:', result);
            callback(null, result[0].count); // Extracting count from result
          }
        });
    };

    const getPatientById = (id, callback) => {
        const query = "SELECT * FROM patients WHERE patientID = ?";
        con.query(query, [id], (err, results) => {
            if (err) {
                console.error('Error fetching patient:', err);
                return callback(err);
            }
            console.log('Query result:', results);
            callback(null, results[0]);
        });
    };

    const savePatientAccess = (phoneNumber, patientID, token, callback) => {
        const query = `INSERT INTO paccess (phoneNumber, patientID, token) VALUES (?, ?, ?)`;
        con.query(query, [phoneNumber, patientID, token], callback);
    };

    const savePatientEmailAccess = (email, patientID, token, callback) => {
        const query = `INSERT INTO peaccess (email, patientID, token) VALUES (?, ?, ?)`;
        con.query(query, [email, patientID, token], callback);
    };

    const checkUnique = (phoneNumber, email, callback) => {
        const query = "SELECT phoneNumber, email FROM patients WHERE phoneNumber = ? OR email = ?";
        con.query(query, [phoneNumber, email], (err, results) => {
            if (err) {
                console.error('Error checking uniqueness:', err);
                return callback(err);
            }
            console.log('Query result:', results);
            callback(null, results);
        });
        console.log(query);
    };

    const checkExistingPatient = (firstName, lastName, dob, callback) => {
        const query = "SELECT 1 FROM patients WHERE firstName = ? AND lastName = ? AND dob = ?";
        con.query(query, [firstName, lastName, dob], (err, results) => {
            if (err) {
                console.error('Error checking existing patient:', err);
                return callback(err);
            }
            console.log('Query result:', results);
            callback(null, results);
        });
        console.log(query);
    };

    const addTriage = (patientID, userID, doctorName, lmp, bp, bmi, muac, para, abortions, temperature, height, weight, gravida, edd, triageDate, hivStatus, fundalHeight, weeksOfAmenorrhea, presentation, lie, position, returnDate, fetalHeart, relationToBrim, callback) => {
        const query = `INSERT INTO triage (patientID, userID, doctorName, lmp, bp, bmi, muac, para, abortions, temperature, height, weight, gravida, edd, triageDate, hivStatus, fundalHeight, weeksOfAmenorrhea, presentation, lie, position, returnDate, fetalHeart, relationToBrim) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        con.query(query, [patientID, userID, doctorName, lmp, bp, bmi, muac, para, abortions, temperature, height, weight, gravida, edd, triageDate, hivStatus, fundalHeight, weeksOfAmenorrhea, presentation, lie, position, returnDate, fetalHeart, relationToBrim], callback);
        console.log(query);
    };
    
    const editTriage = (triageID, patientID, userID, doctorName, lmp, bp, bmi, muac, para, abortions, temperature, height, weight, gravida, edd, triageDate, hivStatus, fundalHeight, weeksOfAmenorrhea, presentation, lie, position, returnDate, fetalHeart, relationToBrim, callback) => {
        const query = `UPDATE triage SET patientID=?, userID=?, doctorName=?, lmp=?, bp=?, bmi=?, muac=?, para=?, abortions=?, temperature=?, height=?, weight=?, gravida=?, edd=?, triageDate=?, hivStatus=?, fundalHeight=?, weeksOfAmenorrhea=?, presentation=?, lie=?, position=?, returnDate=?, fetalHeart=?, relationToBrim=? WHERE triageID=?`;
        const values = [patientID, userID, doctorName, lmp, bp, bmi, muac, para, abortions, temperature, height, weight, gravida, edd, triageDate, hivStatus, fundalHeight, weeksOfAmenorrhea, presentation, lie, position, returnDate, fetalHeart, relationToBrim, triageID];
        con.query(query, values, callback);
        console.log(query);
    };
    
    
    const deleteTriage = (id, callback) => {
        const query = `DELETE FROM triage WHERE triageID=?`;
        con.query(query, [id], callback);
        console.log(query);
    };
    
    const getAllTriages = (callback) => {
        const query = `SELECT * FROM triage`;
        con.query(query, callback);
        console.log(query);
    };
    
    const searchTriages = (key, callback) => {
        const query = `SELECT * FROM triage WHERE doctorName LIKE ? OR patientID LIKE ?`;
        con.query(query, [`%${key}%`, `%${key}%`], callback);
        console.log(query);
    };
    
    const countTriages = (callback) => {
        const query = `SELECT COUNT(*) AS count FROM triage`;
        con.query(query, (err, result) => {
            if (err) {
                console.error('Error querying database:', err);
                callback(err, null);
            } else {
                console.log('Query result:', result);
                callback(null, result[0].count);
            }
        });
    };
    
    const countPatientTriages = (id, callback) => {
        const query = `SELECT COUNT(*) AS countpt FROM triage where patientID =?`;
        con.query(query, [id], (err, result) => {
            if (err) {
                console.error('Error querying database:', err);
                callback(err, null);
            } else {
                console.log('Query result:', result);
                callback(null, result[0].countpt);
            }
        });
    };
    

    const getTriageById = (id, callback) => {
        const query = `SELECT * FROM triage WHERE triageID = ?`;
        con.query(query, [id], (err, results) => {
            if (err) {
                console.error('Error fetching triage:', err);
                return callback(err);
            }
            console.log('Query result:', results);
            callback(null, results[0]);
        });
    };

    const getTriagesByPatientID = (id, callback) => {
        const query = `SELECT * FROM triage WHERE patientID = ?`;
        con.query(query, [id], (err, results) => {
            if (err) {
                console.error('Error fetching triages:', err);
                callback(err, null);
            } else {
                console.log('Query result:', results);
                callback(null, results);
            }
        });
    };

    const getAllTriagesByPatientID = (id, callback) => {
        const query = `SELECT weight, bmi,height, triageDate FROM triage WHERE patientID = ? ORDER BY triageDate DESC`;
        
        con.query(query, [id], (err, results) => {
            console.log('Executing query:', query);
        console.log('With patientID:', id);
            if (err) {
                console.error('Error fetching triages:', err);
                callback(err, null);
            } else {
                console.log('Query result:', results);
                callback(null, results);
            }
        });
    };
    
    
    
    const getLatestTriageByPatientID = (patientID, callback) => {
        const query = `
            SELECT * 
            FROM triage 
            WHERE patientID = ? 
            ORDER BY triageDate DESC 
            LIMIT 1
        `;
        con.query(query, [patientID], callback);
        console.log(`Executing query: ${query} with value patientID=${patientID}`);
    };
    
    const getUpcomingVisits = (callback) => {
        const query = `
          SELECT 
            t.returnDate,  -- Include returnDate instead of triageDate
            p.firstName,
            p.lastName,
            p.phoneNumber,
            p.email
          FROM triage t
          INNER JOIN patients p ON t.patientID = p.patientID
          INNER JOIN (
            SELECT 
              patientID, 
              MAX(returnDate) AS maxReturnDate  -- Use returnDate here
            FROM triage
            GROUP BY patientID
          ) latest_triage
          ON t.patientID = latest_triage.patientID 
          AND t.returnDate = latest_triage.maxReturnDate
          ORDER BY t.returnDate DESC
        `;
        con.query(query, callback);
        console.log(`Executing query: ${query}`);
      };
      
      
      
         

    return { signup, 
        verify, 
        getUserId,
        matchtoken,
        matchPatientToken,
        matchPatientEmailToken,
        updateverify,
        findOne,
        temp,
        add_doctor, 
        getAllDoc,
        getDocbyId,
        editDoc,
        deleteDoc,
        searchDoc,
        countDoctors,
        getalldept,
        getleavebyid,
        delete_leave,
        add_leave,
        getAllLeave,
        getAllemployee,
        add_employee,
        searchEmp,
        delete_employee,
        edit_employee,
        getEmpbyId,
        edit_leave,
        setpassword,
        checkToken,
        add_employee, 
        addMed, 
        getMedbyId, 
        editmed, 
        getallmed, 
        getAllemployee, 
        add_leave, 
        getAllLeave,
        deleteleave, 
        matchtoken, 
        updateverify, 
        add_dept, 
        getalldept, 
        delete_department, 
        getdeptbyId, 
        edit_dept, 
        getuserdetails, 
        edit_profile,
        getAllappointment,
        countAppointments,
        add_appointment,
        add_patient, 
        editPatient, 
        deletePatient, 
        getAllPatients, 
        searchPatients,
        countPatients,
        savePatientAccess,
        savePatientEmailAccess,
        deleteappointment,
        getPatientById,
        addTriage,
        editTriage,
        deleteTriage,
        getAllTriages,
        searchTriages,
        countTriages,
        countPatientTriages,
        getTriageById,
        getTriagesByPatientID,
        getLatestTriageByPatientID,
        getUpcomingVisits,
        getAllTriagesByPatientID,
        checkUnique,
        checkExistingPatient,
        con }; // Include 'con' in the return to access the connection object
};

export default dbController;
