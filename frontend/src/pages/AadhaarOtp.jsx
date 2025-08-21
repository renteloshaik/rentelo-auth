import { useState } from 'react'
import Card from '../components/Card'
import TextInput from '../components/TextInput'
import Button from '../components/Button'
import { api } from '../api'

export default function AadhaarOtp(){
  const [aadhaar, setAadhaar] = useState('');
  const [mobile, setMobile] = useState('');
  const [sent, setSent] = useState(false);
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');

  async function send(){
    try { setMsg(''); await api('/api/otp/send', { method:'POST', body: JSON.stringify({ aadhaar, mobile }) }); setSent(true); setMsg('OTP sent (mock). Check backend console.'); }
    catch(e){ setMsg(e.message); }
  }
  async function verify(){
    try { setMsg(''); await api('/api/otp/verify', { method:'POST', body: JSON.stringify({ mobile, code }) }); setMsg('OTP verified!'); }
    catch(e){ setMsg(e.message); }
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <Card title="Aadhaar Mobile OTP (Mock)">
        <div className="space-y-3">
          <TextInput label="Aadhaar Number" value={aadhaar} onChange={setAadhaar} placeholder="XXXX‑XXXX‑XXXX" />
          <TextInput label="Registered Mobile" value={mobile} onChange={setMobile} placeholder="10‑digit number" />
          {!sent ? (
            <Button onClick={send}>Send OTP</Button>
          ) : (
            <div className="space-y-3">
              <TextInput label="Enter OTP" value={code} onChange={setCode} placeholder="6‑digit" />
              <div className="flex gap-2">
                <Button onClick={verify}>Verify OTP</Button>
                <Button kind="ghost" onClick={send}>Resend</Button>
              </div>
            </div>
          )}
          {msg && <div className="text-sm {msg.includes('verified') ? 'text-green-700' : 'text-gray-700'}">{msg}</div>}
          <div className="text-xs text-gray-500">Production note: Replace MOCK with a licensed UIDAI eKYC/OTP provider.</div>
        </div>
      </Card>
    </div>
  )
}