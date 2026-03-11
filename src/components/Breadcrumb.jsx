import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumb({ items }) {
  return (
    <div className="breadcrumb">
      <div className="container" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px' }}>
        <Link to="/">ホーム</Link>
        {items.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <ChevronRight size={14} />
            {item.path ? (
              <Link to={item.path}>{item.label}</Link>
            ) : (
              <span style={{ color: 'var(--text)' }}>{item.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
