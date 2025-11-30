import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/cart'); // after login go to cart so user can see merged cart
    } catch (err) {
      // error shown via toast in auth context
    }
  };

  return (
    <div className="container container-max">
      <h3>Login</h3>
      <form onSubmit={submit} style={{maxWidth:400}}>
        <div className="mb-2">
          <input className="form-control" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div className="mb-2">
          <input type="password" className="form-control" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button className="btn btn-primary">Login</button>
      </form>
    </div>
  );
}
