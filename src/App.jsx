 import React, { useState } from "react";

function UserForm({ userData, setUserData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({...userData, [name]: value });
  };


  

  return (
    <form style={{backgroundColor:"black",height:"200px",width:"500px",marginLeft:"500px"}} >
      <center style={{marginTop:"200px"}}>
      <input
        type="text"
        name="name"
        placeholder="Enter name"
        value={userData.name}
        onChange={handleChange}
      
      />
      <br />
      <br />
      <input
        type="email"
        name="email"
        placeholder="Enter email"
        value={userData.email}
        onChange={handleChange}
        
      />
      <br />
      <br />
      <textarea
        name="bio"
        placeholder="Write a short bio..."
        value={userData.bio}
        onChange={handleChange}
        
      /></center>
    </form>
  );
}

function PreviewCard({ userData }) {
  return (
    <div>
      <center style={{marginTop:"100px"}}>
      <p>{userData.name || "Name"}</p>
      <p>{userData.email || "Email"}</p>
      <p>
        {userData.bio || "Your bio appears here..."}
      </p>
      </center>
    </div>
  );
}

export default function App() {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    bio: "",
  });

  return (
    <div  >
      <UserForm userData={userData} setUserData={setUserData} />
      <PreviewCard userData={userData} />
    </div>
  );
}
