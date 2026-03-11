import Breadcrumb from '../components/Breadcrumb'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Thermometer, Shield, Phone } from 'lucide-react'
import './Subpage.css'

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return <div ref={ref} className={`fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

export default function Fever() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>発熱外来</h1>
          <p>Fever Outpatient</p>
        </div>
      </div>
      <Breadcrumb items={[{ label: '診療案内', path: '/medical' }, { label: '発熱外来' }]} />

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="info-box" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 40px' }}>
              <Thermometer size={40} style={{ color: 'var(--primary)', marginBottom: '12px' }} />
              <h3>完全予約制・専用診察室で安心の診療</h3>
              <p>
                当院では感染予防の観点から、発熱・かぜ外来は予約制で専用室にて診察いたします。
                お一人ずつ診察を行い、感染拡大に配慮しています。
              </p>
            </div>
          </FadeIn>

          <div className="section-title">
            <FadeIn><h2>受診の流れ</h2></FadeIn>
          </div>

          <FadeIn>
            <div className="step-flow">
              {[
                { num: 1, title: '電話予約', desc: 'お電話にて診察時間をご予約ください（TEL: 0798-69-1320）' },
                { num: 2, title: 'ご来院', desc: 'クリニックに来院されましたら、保険証をお持ちの上、玄関左にあるインターフォンを押してください。' },
                { num: 3, title: '専用診察室へ', desc: '発熱外来専用診察室にご案内します。正面玄関からはお入りにならないでください。' },
                { num: 4, title: '診察', desc: '感染予防のため、モニターも併用して診察を行います。' },
                { num: 5, title: '検査', desc: '必要に応じて新型コロナ、インフルエンザ検査、採血、レントゲン検査を行います。' },
                { num: 6, title: '投薬', desc: '診察後、ご希望により投薬いたします。' },
              ].map((step, i) => (
                <FadeIn key={i} delay={i * 80}>
                  <div className="step-item">
                    <div className="step-item__num">{step.num}</div>
                    <div className="step-item__content">
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="grid-3">
            <FadeIn>
              <div className="card detail-card">
                <h3><Shield size={20} /> 感染対策</h3>
                <p>発熱患者様と一般患者様が接触しないよう、待合室・診察室を完全に分離しています。</p>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="card detail-card">
                <h3><Thermometer size={20} /> 陰圧室完備</h3>
                <p>さらに必要な場合は陰圧室で診察いたします。</p>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="card detail-card">
                <h3><Phone size={20} /> ご予約</h3>
                <p>診察は基本30分ごとの予約制です。お電話にてご予約ください。</p>
                <a href="tel:0798-69-1320" className="btn btn-primary" style={{ marginTop: '12px', fontSize: '0.85rem' }}>
                  <Phone size={14} /> 0798-69-1320
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
