import { useState } from 'react'
import Card from '../components/Card'
import TextInput from '../components/TextInput'
import Button from '../components/Button'
import { api } from '../api'

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function onLogin(){
    try {
      setError('');
      const data = await api('/api/auth/login', { method:'POST', body: JSON.stringify({ email, password }) });
      localStorage.setItem('token', data.token);
      location.href = '/';
    } catch(e){ setError(e.message); }
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <Card title="Login to Rentelo">
        <div className="space-y-3">
          <TextInput label="Email" value={email} onChange={setEmail} placeholder="you@rentelo.in" />
          <TextInput label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
          {error && <div className="text-sm text-red-600">{error}</div>}
          <Button onClick={onLogin}>Login</Button>
        </div>
      </Card>
    </div>
  )
}