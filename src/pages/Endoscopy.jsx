import Breadcrumb from '../components/Breadcrumb'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Eye, Shield, Zap, Phone, CheckCircle } from 'lucide-react'
import './Subpage.css'

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return <div ref={ref} className={`fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

export default function Endoscopy() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>内視鏡検査</h1>
          <p>Endoscopy</p>
        </div>
      </div>
      <Breadcrumb items={[{ label: '診療案内', path: '/medical' }, { label: '内視鏡検査' }]} />

      <section className="section">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>当院の内視鏡検査の特徴</h2></FadeIn>
          </div>
          <div className="grid-3">
            {[
              { icon: Eye, title: '豊富な実績', desc: '勤務医時代も含め症例数1万例超。毎日実施（月〜土、主に午前中）。' },
              { icon: Shield, title: '眠ったまま検査', desc: '鎮静薬を使用し、眠っている間に検査が終了。負担の少ない検査を提供。' },
              { icon: Zap, title: '最新設備', desc: '拡大内視鏡対応、炭酸ガス送気で検査後の腹部膨満感を軽減。' },
              { icon: CheckCircle, title: '経口・経鼻対応', desc: '胃内視鏡は口からも鼻からもお選びいただけます。' },
              { icon: Phone, title: '電話予約OK', desc: '胃内視鏡は電話でもご予約可能。西宮市の胃がん検診も実施。' },
              { icon: Shield, title: '下剤注入法', desc: '下剤が苦手な方には胃内視鏡検査時に十二指腸から直接注入も可能。' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="card detail-card">
                  <h3><item.icon size={20} /> {item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="content-section">
            <FadeIn>
              <h2>胃内視鏡検査</h2>
              <p>食道、胃、十二指腸の病気を見つけ、適切な治療方針を検討するために行います。</p>
            </FadeIn>
            <FadeIn>
              <div className="step-flow">
                {[
                  { num: 1, title: '前日の準備', desc: '前日の食事は9時までに済ませ、当日は絶食でお越しください。コップ1杯程度のお水は飲んでいただけます。' },
                  { num: 2, title: '検査前処置', desc: '予約時間に来院いただき、胃の泡を洗う飲み薬を飲んだ後、咽頭麻酔薬を3分間含んでいただきます。' },
                  { num: 3, title: '検査準備', desc: '検査室で左を下にした状態で寝ていただきます。血圧・脈拍・血中酸素濃度を測定します。' },
                  { num: 4, title: '麻酔・検査開始', desc: '麻酔薬注射後、しっかりお休みされた状態を確認してから検査を開始します。' },
                  { num: 5, title: '検査（5〜10分）', desc: '検査は5〜10分程度で終了します。' },
                  { num: 6, title: '検査後', desc: '麻酔が覚めるまで1時間半〜2時間お休みいただきます。覚醒確認後、医師より検査の説明を行います。' },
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
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="content-section">
            <FadeIn>
              <h2>大腸内視鏡検査</h2>
              <p>大腸の病気を見つけ、適切な治療方針を検討するために行います。</p>
            </FadeIn>
            <FadeIn>
              <div className="step-flow">
                {[
                  { num: 1, title: '前日の準備', desc: '検査前日より腸管内をきれいにする処置を行います。' },
                  { num: 2, title: '鎮静・鎮痙', desc: '鎮静薬、消化管の動きを弱める薬を注射します。検査当日は車等の運転はしないでください。' },
                  { num: 3, title: '検査開始', desc: '太さ約1cmの内視鏡を肛門から挿入し、大腸をくまなく観察します。' },
                  { num: 4, title: '病理組織検査', desc: '必要に応じて小さな組織を採取し、顕微鏡検査を行います。' },
                  { num: 5, title: 'ポリープ切除', desc: 'ポリープが見つかった場合、医師の判断により切除する場合があります。' },
                  { num: 6, title: '検査後', desc: 'リクライニングシートで休んでいただきます。念のため止血剤の点滴を行います。' },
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

          <FadeIn>
            <div className="notice">
              <p>
                <strong>偶発症について：</strong>日本消化器内視鏡学会の全国集計（2010年）によると、
                上部内視鏡の偶発症頻度は0.024%、大腸内視鏡は0.08%と報告されています。
                当クリニックではこの事を十分に認識した上で検査を行っております。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
