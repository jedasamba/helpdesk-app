import './Badge.css'

export default function Badge({ type, value }) {
  return <span className={`badge badge-${type}-${value}`}>{value}</span>
}