import { Link } from 'react-router-dom'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '40px 20px',
      marginTop: 'var(--header-height)'
    }}>
      <h1 style={{ fontSize: '6rem', fontWeight: 700, color: 'var(--primary-bg)', lineHeight: 1 }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', color: 'var(--text)', marginBottom: '12px' }}>ページが見つかりません</h2>
      <p style={{ color: 'var(--text-light)', marginBottom: '32px' }}>
        お探しのページは存在しないか、移動した可能性があります。
      </p>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link to="/" className="btn btn-primary">
          <Home size={16} />
          トップページへ
        </Link>
        <button
          onClick={() => window.history.back()}
          className="btn btn-outline"
        >
          <ArrowLeft size={16} />
          前のページへ戻る
        </button>
      </div>
    </div>
  )
}
