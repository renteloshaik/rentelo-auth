export default function TextInput({ label, type='text', value, onChange, placeholder }){
  return (
    <label className="block space-y-1">
      <span className="text-sm text-gray-700">{label}</span>
      <input className="input" type={type} value={value} onChange={(e)=>onChange(e.target.value)} placeholder={placeholder} />
    </label>
  )
}