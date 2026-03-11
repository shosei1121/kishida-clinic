import { Link } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import {
  Phone, Stethoscope, Heart, Syringe, Brain, Activity, Home as HomeIcon,
  Thermometer, ClipboardList, Star, Clock, MapPin, ChevronRight, Quote, Shield
} from 'lucide-react'
import './Home.css'

function FadeIn({ children, className = '', delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return (
    <div
      ref={ref}
      className={`fade-in ${visible ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

const services = [
  { icon: Stethoscope, title: '内科全般', desc: '風邪・頭痛・腹痛・検診異常など', path: '/medical' },
  { icon: Activity, title: '消化器内科', desc: '胃・大腸内視鏡、肝炎治療', path: '/endoscopy' },
  { icon: Heart, title: '生活習慣病', desc: '高血圧・糖尿病・高脂血症', path: '/medical' },
  { icon: Brain, title: '心療内科', desc: '神経科予約困難な方の相談', path: '/medical' },
  { icon: Syringe, title: '予防接種', desc: 'インフルエンザ・コロナワクチン', path: '/vaccination' },
  { icon: Thermometer, title: '発熱外来', desc: '完全予約制・専用診察室', path: '/fever' },
  { icon: HomeIcon, title: '往診・訪問診療', desc: '通院困難な方の在宅医療', path: '/medical' },
  { icon: ClipboardList, title: '健康診断', desc: '雇入時健診・各種検査', path: '/medical' },
]

const features = [
  { icon: Activity, title: '内視鏡検査 毎日実施', desc: '月曜から土曜まで毎日実施。症例数1万例超の豊富な経験。' },
  { icon: Shield, title: '感染対策の徹底', desc: '発熱外来は専用診察室で完全分離。安心の診療環境。' },
  { icon: Heart, title: '地域のかかりつけ医', desc: '2000年開院以来、西宮北口で地域の皆様の健康を守っています。' },
  { icon: Star, title: '病院との強い連携', desc: 'CT・MRI検査の院内予約可能。必要時は適切な病院をご紹介。' },
]

const testimonials = [
  { name: 'T.S.様（50代女性）', text: '胃カメラを受けましたが、眠っている間に終わっていました。先生の説明も丁寧で安心できました。', rating: 5 },
  { name: 'K.M.様（40代男性）', text: '駅から近くて通いやすいです。生活習慣病で通院していますが、いつも親身に相談にのってくれます。', rating: 5 },
  { name: 'A.Y.様（60代女性）', text: '母の訪問診療でお世話になっています。自宅まで来ていただけるので本当に助かっています。', rating: 5 },
]

const news = [
  { date: '2025.03', text: '3月28日（土）は11時30分までの診療です' },
  { date: '2025.02', text: 'インフルエンザ・コロナワクチン接種実施中（予約不要）' },
  { date: '2025.01', text: '禁煙外来再開しました（予約不要）' },
]

export default function HomePage() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__particles" />
        </div>
        <div className="hero__content container">
          <FadeIn>
            <p className="hero__sub">西宮市 阪急西宮北口駅 徒歩3分</p>
          </FadeIn>
          <FadeIn delay={200}>
            <h1 className="hero__title">
              岸田内科クリニック
            </h1>
          </FadeIn>
          <FadeIn delay={400}>
            <p className="hero__desc">
              消化器内科の専門性と<br className="sp-only" />
              かかりつけ医の安心を
            </p>
          </FadeIn>
          <FadeIn delay={600}>
            <div className="hero__actions">
              <a href="tel:0798-69-1320" className="btn btn-white">
                <Phone size={18} />
                0798-69-1320
              </a>
              <Link to="/medical" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>
                診療案内を見る
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={800}>
            <div className="hero__badges">
              <span>🔬 内視鏡検査 毎日実施</span>
              <span>🏥 症例数 10,000件超</span>
              <span>🚶 駅徒歩3分</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* News */}
      <section className="section" style={{ paddingTop: '48px', paddingBottom: '48px' }}>
        <div className="container">
          <FadeIn>
            <div className="news-bar">
              <span className="news-bar__label">お知らせ</span>
              <div className="news-bar__list">
                {news.map((item, i) => (
                  <div key={i} className="news-bar__item">
                    <span className="news-bar__date">{item.date}</span>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>診療科目</h2></FadeIn>
            <FadeIn delay={100}><p>幅広い診療で地域の皆様の健康をサポートします</p></FadeIn>
          </div>
          <div className="grid-4">
            {services.map((svc, i) => (
              <FadeIn key={i} delay={i * 80}>
                <Link to={svc.path} className="service-card card">
                  <div className="service-card__icon">
                    <svc.icon size={28} />
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.desc}</p>
                  <span className="service-card__arrow"><ChevronRight size={16} /></span>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>当院の特徴</h2></FadeIn>
            <FadeIn delay={100}><p>25年以上の実績と信頼</p></FadeIn>
          </div>
          <div className="grid-2">
            {features.map((feat, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="feature-card">
                  <div className="feature-card__icon">
                    <feat.icon size={32} />
                  </div>
                  <div>
                    <h3>{feat.title}</h3>
                    <p>{feat.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Endoscopy Highlight */}
      <section className="section section--green">
        <div className="container">
          <FadeIn>
            <div className="highlight-box">
              <div className="highlight-box__text">
                <h2>胃・大腸内視鏡検査</h2>
                <p>
                  勤務医時代も含め<strong>症例数1万例超</strong>の豊富な経験。
                  経口・経鼻内視鏡に対応し、眠ったまま検査が可能です。
                  拡大内視鏡・炭酸ガス送気で患者様の負担を軽減します。
                </p>
                <ul>
                  <li>✓ 月曜〜土曜 毎日実施</li>
                  <li>✓ 経口・経鼻対応</li>
                  <li>✓ 眠ったまま検査可能</li>
                  <li>✓ 電話予約OK</li>
                </ul>
                <Link to="/endoscopy" className="btn btn-primary" style={{ marginTop: '16px' }}>
                  詳しく見る <ChevronRight size={16} />
                </Link>
              </div>
              <div className="highlight-box__image">
                <img src={`${import.meta.env.BASE_URL}images/medical-4.jpg`} alt="内視鏡検査" />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>患者様の声</h2></FadeIn>
            <FadeIn delay={100}><p>ご来院いただいた患者様からのお声</p></FadeIn>
          </div>
          <div className="grid-3">
            {testimonials.map((t, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="testimonial card">
                  <Quote size={24} className="testimonial__quote" />
                  <p className="testimonial__text">{t.text}</p>
                  <div className="testimonial__stars">
                    {'★'.repeat(t.rating)}
                  </div>
                  <p className="testimonial__name">{t.name}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Access */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>アクセス</h2></FadeIn>
          </div>
          <FadeIn>
            <div className="access-preview">
              <div className="access-preview__map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3279.5!2d135.356!3d34.745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000f3a0a0a0a0a0%3A0x0!2z5bKz55Sw5YaF56eR44Kv44Oq44OL44OD44Kv!5e0!3m2!1sja!2sjp!4v1"
                  width="100%"
                  height="300"
                  style={{ border: 0, borderRadius: 'var(--radius)' }}
                  allowFullScreen
                  loading="lazy"
                  title="岸田内科クリニック 地図"
                />
              </div>
              <div className="access-preview__info">
                <div className="access-preview__item">
                  <MapPin size={20} />
                  <div>
                    <strong>住所</strong>
                    <p>兵庫県西宮市高松町7-5</p>
                  </div>
                </div>
                <div className="access-preview__item">
                  <Phone size={20} />
                  <div>
                    <strong>電話</strong>
                    <p><a href="tel:0798-69-1320">0798-69-1320</a></p>
                  </div>
                </div>
                <div className="access-preview__item">
                  <Clock size={20} />
                  <div>
                    <strong>アクセス</strong>
                    <p>阪急西宮北口駅 南改札口から南へ徒歩3分</p>
                  </div>
                </div>
                <Link to="/access" className="btn btn-outline" style={{ marginTop: '16px' }}>
                  詳しいアクセス情報
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ textAlign: 'center' }}>
          <FadeIn>
            <h2>お気軽にご相談ください</h2>
            <p>慢性疾患・発熱・かぜ症状以外の症状は、ご予約なしで診察いただけます。</p>
            <div style={{ marginTop: '24px', display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:0798-69-1320" className="btn btn-white">
                <Phone size={18} />
                0798-69-1320
              </a>
              <Link to="/access" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>
                <MapPin size={18} />
                アクセス
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
