import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Register(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      // error handled in AuthContext via toast
    }
  };

  return (
    <div className="container container-max">
      <h3>Register</h3>
      <form onSubmit={submit} style={{maxWidth:400}}>
        <div className="mb-2"><input className="form-control" placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} /></div>
        <div className="mb-2"><input className="form-control" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} /></div>
        <div className="mb-2"><input type="password" className="form-control" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} /></div>
        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}
