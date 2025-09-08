import React from "react";
import {useState} from 'react';
function Personalinfo(){
    const[name, setName]=useState("");
    const[age, setAge]=useState("");
    const[gender, setGender]=useState("");
    const[phno, setPhno]=useState("");
    const[location, setLocation]=useState("");
    const [bio, setBio] = useState("");
    
    return(
        <div style={{ padding: '20px', backgroundcolour: 'cyan', border: '1px solid #c8a5a5ff', maxWidth: '500px' }}>
            <h1>Enter your Personal Info:</h1>
            <input 
        type="text" 
        placeholder="Name" 
        value={name}
        onChange={(e) => setName(e.target.value)} 
      />
      <br></br>
      <input 
        type="number" 
        placeholder="Age" 
        value={age}
        onChange={(e) => setAge(e.target.value)} 
        />
        <br></br>
        <input 
        type="gender" 
        placeholder="Gender" 
        value={gender}
        onChange={(e) => setGender(e.target.value)} 
        />
        <br></br>
        <input 
        type="number" 
        placeholder="Phno" 
        value={phno}
        onChange={(e) => setPhno(e.target.value)} 
        />
        <br></br>
        <input 
        type="text" 
        placeholder="Location" 
        value={location}
        onChange={(e) => setLocation(e.target.value)} 
      />
      <br /><br />
      <textarea 
        placeholder="Short Bio" 
        value={bio}
        onChange={(e) => setBio(e.target.value)} 
      />
      <br /><br />
      <div style={{ marginTop: '30px' }}>
        <h3>Profile Preview:</h3>
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Age:</strong> {age}</p>
        <p><strong>Gender:</strong> {gender}</p>
        <p><strong>Bio:</strong> {bio}</p>
        <p><strong>Phno:</strong> {phno}</p>
        <p><strong>Location:</strong> {location}</p>
        
        
      </div>

        </div>
    );
};
export default Personalinfo;