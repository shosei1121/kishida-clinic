import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__info">
            <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="岸田内科クリニック" className="footer__logo" />
            <p className="footer__desc">
              消化器内科の専門性とかかりつけ医としての両面を持ち合わせたクリニックです。
            </p>
          </div>

          <div className="footer__col">
            <h4>診療案内</h4>
            <Link to="/medical">診療科目</Link>
            <Link to="/endoscopy">内視鏡検査</Link>
            <Link to="/fever">発熱外来</Link>
            <Link to="/vaccination">予防接種・ワクチン</Link>
            <Link to="/online">オンライン診療</Link>
          </div>

          <div className="footer__col">
            <h4>医院情報</h4>
            <Link to="/clinic">医院案内</Link>
            <Link to="/access">アクセス</Link>
            <Link to="/cooperation">病院連携</Link>
          </div>

          <div className="footer__col">
            <h4>お問い合わせ</h4>
            <div className="footer__contact">
              <Phone size={16} />
              <div>
                <a href="tel:0798-69-1320" className="footer__phone">0798-69-1320</a>
                <small>FAX: 0798-69-1321</small>
              </div>
            </div>
            <div className="footer__contact">
              <MapPin size={16} />
              <span>兵庫県西宮市高松町7-5</span>
            </div>
            <div className="footer__contact">
              <Clock size={16} />
              <span>月〜土 午前・午後</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} 岸田内科クリニック All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
