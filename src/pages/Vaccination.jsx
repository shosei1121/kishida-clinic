import Breadcrumb from '../components/Breadcrumb'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { Syringe, AlertCircle } from 'lucide-react'
import './Subpage.css'

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useScrollAnimation()
  return <div ref={ref} className={`fade-in ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

export default function Vaccination() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>予防接種・ワクチン</h1>
          <p>Vaccination</p>
        </div>
      </div>
      <Breadcrumb items={[{ label: '診療案内', path: '/medical' }, { label: '予防接種・ワクチン' }]} />

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="info-box" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>
              <Syringe size={40} style={{ color: 'var(--primary)', marginBottom: '12px' }} />
              <h3>各種ワクチン接種実施中</h3>
              <p>インフルエンザ、コロナワクチンは予約不要です。お気軽にお越しください。</p>
            </div>
          </FadeIn>

          <div className="section-title">
            <FadeIn><h2>ワクチン料金表</h2></FadeIn>
          </div>

          <FadeIn>
            <div style={{ overflowX: 'auto' }}>
              <table className="price-table">
                <thead>
                  <tr>
                    <th>ワクチン</th>
                    <th>対象</th>
                    <th>料金（税込）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>インフルエンザ</td><td>一般</td><td>3,500円</td></tr>
                  <tr><td>インフルエンザ</td><td>65歳以上 西宮市民</td><td>1,500円</td></tr>
                  <tr><td>新型コロナ</td><td>一般</td><td>15,000円</td></tr>
                  <tr><td>新型コロナ</td><td>65歳以上 西宮市民（1回目）</td><td>3,260円</td></tr>
                  <tr><td>帯状疱疹</td><td>対象年齢（65,70,75...歳）</td><td>助成金により半額</td></tr>
                  <tr><td>肺炎球菌</td><td>対象者</td><td>お問い合わせ</td></tr>
                  <tr><td>風疹・麻疹・MR</td><td>一般</td><td>お問い合わせ</td></tr>
                  <tr><td>日本脳炎</td><td>一般</td><td>お問い合わせ</td></tr>
                </tbody>
              </table>
            </div>
          </FadeIn>

          <FadeIn>
            <div className="notice" style={{ marginTop: '24px' }}>
              <p>
                <AlertCircle size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                実施期間は10月1日から1月31日まで（例年なくなることはありません）。
                インボイス領収書は非対応、通常領収書は対応しております。
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-title">
            <FadeIn><h2>自費診療</h2></FadeIn>
          </div>
          <FadeIn>
            <div style={{ overflowX: 'auto' }}>
              <table className="price-table">
                <thead>
                  <tr>
                    <th>メニュー</th>
                    <th>内容</th>
                    <th>料金（税込）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>ニンニク注射</td><td>ビタミンB1（フルスルチアミン50mg含有）</td><td>1,500円</td></tr>
                  <tr><td>プラセンタ</td><td>ラエンネック</td><td>1,000円</td></tr>
                  <tr><td>雇入時健康診断</td><td>会社により追加がある場合は別途</td><td>8,600円</td></tr>
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
