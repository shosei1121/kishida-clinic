import Breadcrumb from '../components/Breadcrumb'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Building2, ArrowRight, Scan, FileCheck } from 'lucide-react'
import './Subpage.css'

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return <div ref={ref} className={`fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

export default function Cooperation() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>病院連携</h1>
          <p>Hospital Cooperation</p>
        </div>
      </div>
      <Breadcrumb items={[{ label: '病院連携' }]} />

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="content-section">
              <h2>近隣病院との連携</h2>
              <p>
                当院では近隣病院との連携に力を入れています。クリニックだけでは対応できないことも、
                病院との強い連携により、迅速かつ適切な医療をご提供できます。
              </p>
              <p>
                もし入院が必要な病気になった場合、ご希望の病院はもちろん、
                それぞれの病院の特徴をご説明し、より適切な病院をご紹介することを心がけています。
              </p>
            </div>
          </FadeIn>

          <div className="grid-3">
            <FadeIn>
              <div className="card detail-card">
                <h3><Scan size={20} /> CT・MRI検査予約</h3>
                <p>
                  病院に受診して予約をしなくても、当院から直接CT・MRI等の検査予約が可能です。
                  結果も当院に送られてくるので、当院で結果をご説明します。
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="card detail-card">
                <h3><Building2 size={20} /> 紹介体制</h3>
                <p>
                  ご希望の病院へのご紹介はもちろん、症状に応じてより適切な病院をご相談しながら決めていきます。
                  西宮市立中央病院、県立西宮病院の消化器内科とは特に強い連携があります。
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="card detail-card">
                <h3><FileCheck size={20} /> 迅速な対応</h3>
                <p>
                  急な対応が必要な時も、連携病院に迅速に対応いただいております。
                  かかりつけ医として、入院から退院後のフォローまで一貫してサポートします。
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section section--green">
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
              <Building2 size={48} style={{ color: 'var(--primary)', marginBottom: '16px' }} />
              <h2 style={{ color: 'var(--primary-dark)', marginBottom: '16px' }}>当院で予約可能な検査</h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '24px' }}>
                以下の検査は、病院に行かなくても当院から予約できます。
                検査結果も当院でご説明いたします。
              </p>
              <div className="grid-3" style={{ textAlign: 'left' }}>
                {['CT検査', 'MRI検査', 'PET検査', '心臓カテーテル検査', '各種専門検査', 'その他'].map((item, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '12px 16px', background: 'var(--white)', borderRadius: 'var(--radius-sm)',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
                  }}>
                    <ArrowRight size={16} style={{ color: 'var(--primary)' }} />
                    <span style={{ fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
