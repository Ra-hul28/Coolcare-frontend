import './WhatsappButton.css';
import whatsapp from '../assets/Whatsapp.png'

const WhatsAppButton = () => {
  return (
    <>
      <a
        href="https://wa.me/916374762249"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
      >
        <img
          src={whatsapp}
          alt="WhatsApp"
        />
      </a> 
    </>
  )
}

export default WhatsAppButton
