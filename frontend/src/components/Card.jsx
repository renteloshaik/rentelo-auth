export default function Card({ title, children, footer }){
  return (
    <div className="card">
      {title && <h2 className="text-xl font-semibold mb-4">{title}</h2>}
      <div>{children}</div>
      {footer && <div className="mt-4">{footer}</div>}
    </div>
  )
}