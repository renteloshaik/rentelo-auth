export default function Button({ children, onClick, kind='primary', className='' }){
  const base = kind==='primary' ? 'btn btn-primary' : 'btn btn-ghost';
  return <button className={`${base} ${className}`} onClick={onClick}>{children}</button>
}