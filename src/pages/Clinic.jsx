import Breadcrumb from '../components/Breadcrumb'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Award, Users, Building2, Clock } from 'lucide-react'
import './Subpage.css'

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return (
    <div ref={ref} className={`fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function Clinic() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>医院案内</h1>
          <p>About Our Clinic</p>
        </div>
      </div>
      <Breadcrumb items={[{ label: '医院案内' }]} />

      <section className="section">
        <div className="container">
          <div className="two-col">
            <FadeIn>
              <div className="two-col__text">
                <h2>院長ご挨拶</h2>
                <p>
                  みなさん、こんにちは。当クリニックは約15年の病院勤務を経験後、地元、西宮北口に2000年7月に開院いたしました。
                </p>
                <p>
                  当院は消化器内科としての専門性とかかりつけ医としてのクリニックとしての両面を持ち合わせているクリニックです。
                  消化器内科として、胃、大腸内視鏡等の検査は毎日行っています。
                </p>
                <p>
                  他方、かかりつけ医の役割として生活習慣病、風邪等通常の診療はもちろんのこと、通院できない患者様には、往診、訪問診療にも積極的に行っています。
                </p>
                <p>
                  さらに高度な治療が必要な場合には、ご希望の病院あるいは、それぞれの病院の特徴をご説明しより適切な病院をご紹介することを心がけています。
                </p>
                <p>
                  病院で行うCT、MRI検査の予約は病院を受診し予約をしなくても、当院で予約をすることができます。
                  検査後、病院診断医による詳細な結果は当院に送られてくるので、当院で結果をご説明することができます。
                </p>
                <p>
                  なるべく待ち時間を減らすように工夫し、地域の皆さんから頼れるホームドクターを目指して診療しております。
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={200}>
              <div className="two-col__image">
                <img src={`${import.meta.env.BASE_URL}images/clinic-front.jpg`} alt="岸田内科クリニック外観" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>当院の理念</h2></FadeIn>
          </div>
          <div className="grid-4">
            {[
              { icon: Award, title: '専門性', desc: '消化器内科の豊富な経験と実績' },
              { icon: Users, title: '地域密着', desc: '西宮北口で25年以上の信頼' },
              { icon: Building2, title: '病院連携', desc: '近隣病院との強固なネットワーク' },
              { icon: Clock, title: '利便性', desc: '駅近・毎日内視鏡検査実施' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="icon-card card">
                  <div className="icon-card__icon">
                    <item.icon size={28} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>診療時間</h2></FadeIn>
          </div>
          <FadeIn>
            <div className="time-table-wrap">
              <img src={`${import.meta.env.BASE_URL}images/clinic-time.jpg`} alt="診療時間表" className="time-table" />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
