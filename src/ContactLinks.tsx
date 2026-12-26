import { useState } from 'react';
import { ArrowUpRight, Clock3, MapPin, Phone, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { address, dial, links, mapUrl, phone, type Platform } from './business';
import { Modal } from './Modal';

const icons = {
  telegram: (
    <path fill="currentColor" d="M21.9 3.4a1.5 1.5 0 0 0-1-.1c-.8.1-2.5.8-7.6 3C7.7 8.6 3.9 10.2 2 11.1c-1.6.7-1.3 1.5-.3 1.9l4.5 1.4c.8.2 1.5 0 2.2-.5L17.6 8c.6-.4 1-.1.6.3l-6.8 6.3c-1.5 1.4-.3 2.1.6 2.7l5.1 3.4c1.5.9 2.4.8 2.8-1.3.7-3.3 2-11.1 2.3-14.3.1-.8 0-1.4-.3-1.7Z" />
  ),
  max: (
    <path fill="currentColor" fillRule="evenodd" d="M12.3 1C5.6 1 1 5.7 1 12c0 2.6.7 4.7 1.3 6.9.4 1.7 0 4.1 1.6 4.1 1.4 0 2.8-.9 3.5-1.7 1.2.9 3 1.7 5.1 1.7C18.4 23 23 18.3 23 12 23 5.8 18.4 1 12.3 1Zm.1 5a6 6 0 1 1-.1 12 5.9 5.9 0 0 1-4.2-1.8l-.9.7c-.2.1-.4 0-.5-.2-.5-1.6-.7-3.1-.6-4.8C6.2 8.5 9 6 12.4 6Z" />
  ),
  yandex: (
    <>
      <path fill="#ff4433" d="M12 .8A9.2 9.2 0 0 0 2.8 10c0 6.2 7.3 8.6 8.7 13 0 .4.9.4 1 0 1.4-4.4 8.7-6.8 8.7-13A9.2 9.2 0 0 0 12 .8" />
      <circle cx="12" cy="10" r="3.7" fill="#fff" />
    </>
  ),
  gis: (
    <>
      <rect width="24" height="24" rx="5" fill="#19aa23" />
      <path fill="#ffb51b" d="M0 5Q0 0 5 0H19Q24 0 24 5V9L0 5" />
      <path fill="#88cf13" d="M0 21 24 17Q24 24 19 24H5Q1 24 0 21" />
      <path stroke="white" strokeWidth="1.2" d="M0 5 24 9M0 21 24 17" />
      <path stroke="white" strokeWidth="1.2" fill="#0476fa" d="M11.2 19c0-3.5-1.1-4.7-4-4.7C5 9.7 6.9 5.1 12 5.1s7 4.6 4.8 9.2c-2.9 0-4 1.2-4 4.5z" />
    </>
  ),
};

function PlatformIcon({ id }: { id: Platform }) {
  return <svg aria-hidden viewBox="0 0 24 24" width="22" height="22">{icons[id]}</svg>;
}

export function Channels() {
  return (
    <div className="channels gap-2.5">
      {(['telegram', 'max'] as const).map((id) => (
        <a
          key={id}
          className="social-button"
          href={links[id].url}
          title={`Канал CarHub54 в ${links[id].label}`}
          aria-label={`Канал CarHub54 в ${links[id].label}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <PlatformIcon id={id} />
        </a>
      ))}
    </div>
  );
}

function ContactLink({ id }: { id: Platform }) {
  const [showCode, setShowCode] = useState(false);
  const { label, url, caption } = links[id];

  return (
    <div className="contact-link flex items-center gap-4">
      <a href={url} target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center gap-3">
        <PlatformIcon id={id} />{label}<ArrowUpRight size={18} aria-hidden />
      </a>
      <button
        className="icon-button"
        type="button"
        onClick={() => setShowCode(true)}
        title={`Показать QR-код: ${label}`}
        aria-label={`Показать QR-код: ${label}`}
        aria-haspopup="dialog"
      >
        <QrCode size={20} />
      </button>
      {showCode && (
        <Modal title={label} compact onDismiss={() => setShowCode(false)}>
          <QRCodeSVG value={url} size={262} level="M" marginSize={4} title={label} className="mx-auto rounded-xl" />
          <p className="text-gray mt-5 mb-6 text-center">{caption}</p>
          <a href={url} target="_blank" rel="noopener noreferrer" className="button primary w-full">
            Открыть {label}<ArrowUpRight size={20} />
          </a>
        </Modal>
      )}
    </div>
  );
}

export function Contacts() {
  return (
    <section className="contacts" id="contacts" aria-labelledby="contacts-title">
      <div className="wrap grid">
        <div>
          <h2 id="contacts-title">Контакты</h2>
          <address className="not-italic">
            <a href={dial}><Phone size={20} />{phone}</a>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" title="Открыть адрес в 2ГИС">
              <MapPin size={20} />{address}<ArrowUpRight size={17} />
            </a>
            <div className="flex"><Clock3 size={20} /><span>Ежедневно с 10:00 до 19:00<br /><small>Перед приездом позвоните</small></span></div>
          </address>
        </div>
        <div>
          <h2>Каналы CarHub54</h2>
          <p>Подпишись — и получишь <strong>персональную скидку.</strong> Серьёзно, без болтовни.</p>
          <ContactLink id="telegram" />
          <ContactLink id="max" />
        </div>
        <div>
          <h2>Оставьте отзыв</h2>
          <p>Как встала запчасть? Расскажите о&nbsp;покупке на&nbsp;Яндекс Картах или в&nbsp;2ГИС.</p>
          <ContactLink id="yandex" />
          <ContactLink id="gis" />
        </div>
      </div>
    </section>
  );
}