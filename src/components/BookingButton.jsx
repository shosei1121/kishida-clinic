import { Phone } from 'lucide-react'
import './BookingButton.css'

export default function BookingButton() {
  return (
    <a href="tel:0798-69-1320" className="booking-btn" aria-label="電話予約">
      <Phone size={24} />
      <span className="booking-btn__text">ご予約</span>
    </a>
  )
}
