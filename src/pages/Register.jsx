import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import Card from '../components/Card'
import TextInput from '../components/TextInput'
import Button from '../components/Button'
import { api } from '../api'

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);
  const navigate = useNavigate();

  async function onRegister(){
    try{
      setError('');
      setOk(false);
      await api('/api/auth/register', { 
        method:'POST', 
        body: JSON.stringify({ name, email, password, aadhaar, mobile }) 
      });
      setOk(true);

      // Redirect to login page after short delay
      setTimeout(() => navigate('/login'), 1500);
    } catch(e){ 
      setError(e.message); 
    }
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <Card title="Create your Rentelo account">
        <div className="space-y-3">
          <TextInput label="Full name" value={name} onChange={setName} placeholder="Full Name" />
          <TextInput label="Email" value={email} onChange={setEmail} placeholder="you@rentelo.in" />
          <TextInput label="Password" type="password" value={password} onChange={setPassword} placeholder="Choose a strong password" />
          <TextInput label="Aadhaar Number" value={aadhaar} onChange={setAadhaar} placeholder="XXXX-XXXX-XXXX" />
          <TextInput label="Registered Mobile" value={mobile} onChange={setMobile} placeholder="10-digit number" />
          {error && <div className="text-sm text-red-600">{error}</div>}
          {ok && <div className="text-sm text-green-700">Registered! Redirecting to login...</div>}
          <Button onClick={onRegister}>Register</Button>
        </div>
      </Card>
    </div>
  )
}
