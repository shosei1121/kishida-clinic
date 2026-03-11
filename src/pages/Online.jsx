import Breadcrumb from '../components/Breadcrumb'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Monitor, CheckCircle, AlertTriangle, Smartphone } from 'lucide-react'
import './Subpage.css'

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return <div ref={ref} className={`fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

export default function Online() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>オンライン診療</h1>
          <p>Online Medical Consultation</p>
        </div>
      </div>
      <Breadcrumb items={[{ label: '診療案内', path: '/medical' }, { label: 'オンライン診療' }]} />

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="notice">
              <p>
                <strong>現在、発熱外来を行っているため、オンライン診療は停止中です。</strong>
                再開時にはこちらのページでお知らせいたします。
              </p>
            </div>
          </FadeIn>

          <div className="content-section">
            <FadeIn>
              <h2>オンライン診療について</h2>
              <p>
                当院では、対面診療が基本ですが、オンライン診療もできる体制を整えています（医療機関コード: 8b12）。
                下記の留意点、デメリットをご承諾いただける方には、オンライン診療を受けていただくことが可能です。
              </p>
            </FadeIn>
          </div>

          <div className="grid-2">
            <FadeIn>
              <div className="info-box">
                <h3><CheckCircle size={18} style={{ verticalAlign: 'middle', marginRight: '6px', color: 'var(--primary)' }} /> メリット</h3>
                <ul>
                  <li>クリニックに行く必要がありません</li>
                  <li>制限はありますが、処方箋の発行も可能です</li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={100}>
              <div className="info-box" style={{ background: '#FFF3E0' }}>
                <h3><AlertTriangle size={18} style={{ verticalAlign: 'middle', marginRight: '6px', color: '#FF9800' }} /> デメリット</h3>
                <ul>
                  <li>スマートフォン等の操作が必要</li>
                  <li>保険診療費とは別に自費負担（990円/回）が発生</li>
                  <li>予約から診察まで数日かかる場合あり</li>
                  <li>問診のみの診療のため対症療法的になる可能性</li>
                  <li>薬局への受け取りは必要</li>
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="content-section">
            <FadeIn><h2>留意事項</h2></FadeIn>
            <FadeIn>
              <ul style={{ lineHeight: 2.2, paddingLeft: '1.5em' }}>
                <li style={{ listStyle: 'decimal' }}>疾患の限定はありませんが、自覚症状の軽い方、症状の安定している方に限ります</li>
                <li style={{ listStyle: 'decimal' }}>個人情報、クレジット番号の入力、保険証のアップロードが必要です</li>
                <li style={{ listStyle: 'decimal' }}>初診：最大1週間の処方。お薬情報がある場合は2週間まで可能</li>
                <li style={{ listStyle: 'decimal' }}>再診：最大2週間の処方</li>
                <li style={{ listStyle: 'decimal' }}>安定剤、睡眠薬等の抗精神病薬の処方はできません</li>
                <li style={{ listStyle: 'decimal' }}>次回は原則として対面診療となります</li>
              </ul>
            </FadeIn>
          </div>

          <div className="section-title">
            <FadeIn><h2>準備するもの</h2></FadeIn>
          </div>
          <div className="grid-3">
            {[
              { icon: Smartphone, title: 'スマートフォン / iPad', desc: 'オンライン診療に使用します' },
              { icon: Monitor, title: 'curonアプリ', desc: '事前にインストールしてください（無料）' },
              { icon: CheckCircle, title: 'クレジットカード', desc: 'お支払いに必要です' },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="card detail-card" style={{ textAlign: 'center' }}>
                  <item.icon size={32} style={{ color: 'var(--primary)', marginBottom: '12px' }} />
                  <h3 style={{ justifyContent: 'center' }}>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
