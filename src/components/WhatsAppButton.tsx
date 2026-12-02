import { useEffect, useState } from 'react';
import whatsappIcon from '../assets/icon-whatsapp.png';
import { whatsappLink } from '../config';

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      className={`whatsapp-fab${visible ? ' whatsapp-fab--visible' : ''}`}
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      tabIndex={visible ? 0 : -1}
    >
      <img src={whatsappIcon} alt="" width={30} height={30} />
    </a>
  );
}
