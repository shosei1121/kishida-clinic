import Breadcrumb from '../components/Breadcrumb'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { MapPin, Phone, Clock, Train } from 'lucide-react'
import './Subpage.css'

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return <div ref={ref} className={`fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

export default function Access() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>アクセス</h1>
          <p>Access</p>
        </div>
      </div>
      <Breadcrumb items={[{ label: 'アクセス' }]} />

      <section className="section">
        <div className="container">
          <FadeIn>
            <div style={{ borderRadius: 'var(--radius)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', marginBottom: '48px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3279.5!2d135.3568!3d34.7455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z5bKz55Sw5YaF56eR44Kv44Oq44OL44OD44Kv!5e0!3m2!1sja!2sjp!4v1"
                width="100%"
                height="450"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                title="岸田内科クリニック 地図"
              />
            </div>
          </FadeIn>

          <div className="grid-2">
            <FadeIn>
              <div className="info-box">
                <h3>医院情報</h3>
                <div className="advantage-list">
                  <div className="advantage-item">
                    <MapPin size={20} />
                    <div>
                      <h4>住所</h4>
                      <p>〒663-8204 兵庫県西宮市高松町7-5</p>
                    </div>
                  </div>
                  <div className="advantage-item">
                    <Phone size={20} />
                    <div>
                      <h4>電話・FAX</h4>
                      <p>TEL: <a href="tel:0798-69-1320">0798-69-1320</a><br />FAX: 0798-69-1321</p>
                    </div>
                  </div>
                  <div className="advantage-item">
                    <Train size={20} />
                    <div>
                      <h4>最寄り駅</h4>
                      <p>阪急西宮北口駅 南改札口から南へ徒歩3分</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div>
                <img
                  src={`${import.meta.env.BASE_URL}images/clinic-front.jpg`}
                  alt="岸田内科クリニック外観"
                  style={{ borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', width: '100%', marginBottom: '24px' }}
                />
                <div className="info-box">
                  <h3>診療時間</h3>
                  <img
                    src={`${import.meta.env.BASE_URL}images/clinic-time.jpg`}
                    alt="診療時間表"
                    style={{ width: '100%', borderRadius: 'var(--radius-sm)' }}
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>夜間・休日の急病は</h2></FadeIn>
          </div>
          <FadeIn>
            <div className="info-box" style={{ maxWidth: '700px', margin: '0 auto' }}>
              <h3>西宮応急診療所（内科・小児科のみ）</h3>
              <p>西宮市池田町13-3（TEL: 32-0021）</p>
              <ul style={{ marginTop: '12px' }}>
                <li>日曜・祝日：9:00〜13:45受付、17:00〜23:15受付</li>
                <li>土曜：17:00〜23:15受付</li>
                <li>平日（月〜金）：20:30〜23:15受付</li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
