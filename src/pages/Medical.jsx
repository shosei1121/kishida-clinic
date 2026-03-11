import { Link } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import {
  Stethoscope, Activity, Heart, Brain, Syringe, Thermometer, Home, ClipboardList, ChevronRight, Ban
} from 'lucide-react'
import './Subpage.css'

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return <div ref={ref} className={`fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

const departments = [
  {
    icon: Stethoscope, title: '内科全般', link: null,
    desc: '風邪、頭痛、腹痛、胃痛、下痢、嘔吐、検診異常など、幅広い症状に対応いたします。慢性疾患、発熱、かぜ症状以外の症状で受診の方は、ご予約なしで診察いただけます。'
  },
  {
    icon: Activity, title: '消化器内科', link: '/endoscopy',
    desc: '胃・大腸内視鏡検査を毎日実施。慢性C型肝炎のDAA治療、慢性肝炎・肝硬変の総合的治療、潰瘍性大腸炎、クローン病治療、胃瘻管理なども行っています。'
  },
  {
    icon: Heart, title: '生活習慣病', link: null,
    desc: '高血圧、糖尿病、脂質異常症、心房細動など。2024年6月より生活習慣病管理料が適用され、28日以上の長期投薬やリフィル処方箋の交付が可能です。'
  },
  {
    icon: Brain, title: '心療内科', link: null,
    desc: '当院は神経科ではありませんが、他院の神経科の予約が先になってしまう場合など、お困りの際に診察をいたします。'
  },
  {
    icon: Syringe, title: '予防接種', link: '/vaccination',
    desc: 'インフルエンザ、新型コロナ、肺炎球菌、風疹、麻疹、MR、日本脳炎ワクチンなど各種予防接種を実施しています。'
  },
  {
    icon: Thermometer, title: '発熱外来', link: '/fever',
    desc: '完全予約制・専用診察室で診療。感染拡大防止に配慮し、お一人ずつ専用室で診察を行います。'
  },
  {
    icon: Home, title: '往診・訪問診療', link: null,
    desc: '体力がなくなった方、またその他諸事情で通院するのが困難な方を訪問診療いたします。'
  },
  {
    icon: ClipboardList, title: '健康診断・自費診療', link: null,
    desc: '雇入時健康診断（8,600円）、プラセンタ（1,000円）、ニンニク注射（1,500円）など。'
  },
  {
    icon: Ban, title: '禁煙外来', link: null,
    desc: '禁煙外来再開しました。予約は不要です。ニコチンパッチ、チャンピックス両方お選びいただけます。'
  },
]

export default function Medical() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>診療案内</h1>
          <p>Medical Information</p>
        </div>
      </div>
      <Breadcrumb items={[{ label: '診療案内' }]} />

      <section className="section">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>診療科目</h2></FadeIn>
            <FadeIn delay={100}><p>当院でご提供している診療科目のご案内</p></FadeIn>
          </div>

          <div className="grid-3">
            {departments.map((dept, i) => (
              <FadeIn key={i} delay={i * 80}>
                <div className="card detail-card">
                  <h3><dept.icon size={20} /> {dept.title}</h3>
                  <p>{dept.desc}</p>
                  {dept.link && (
                    <Link to={dept.link} style={{ fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '8px' }}>
                      詳しく見る <ChevronRight size={14} />
                    </Link>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>実施している検査・手術</h2></FadeIn>
          </div>
          <div className="grid-2">
            {[
              { title: '一般内科検査', items: ['血液・尿検査', 'レントゲン撮影', '心電図', '24時間心電図', '肺機能検査', '骨密度測定', '睡眠時無呼吸検査', '頸動脈エコー検査', '甲状腺エコー検査'] },
              { title: '消化器内科検査', items: ['腹部エコー検査', '経口胃内視鏡検査', '経鼻胃内視鏡検査', '大腸内視鏡検査', '尿素呼気試験'] },
              { title: '日帰り手術', items: ['内視鏡的胃ポリープ切除術', '内視鏡的大腸ポリープ切除術', '腹水穿刺', '内視鏡的食道静脈瘤結紮術'] },
              { title: '介護保険', items: ['主治医意見書の作成', '申請方法のご説明', 'かかりつけ医がまだ決まっていない方もご相談ください'] },
            ].map((cat, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="info-box">
                  <h3>{cat.title}</h3>
                  <ul>
                    {cat.items.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
