import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CalendarPlus, Check, MailOpen, MapPin, VolumeX } from 'lucide-react';
import cat from '../../public/assets/cheering-cat.webp';
import restingCat from '../../public/assets/cheering-cat-still.webp';
import { ASSETS, GENERAL_INVITATION, GUEST_GROUPS, GuestGroupId, PARTY_CONFIG } from '../config/partyConfig';
import { SilverPalaceCanvas } from './SilverPalaceCanvas';

const DECOR_STAMPS = [
  { title: 'Genshin Impact', img: ASSETS.genshin.poster },
  { title: 'Honkai: Star Rail', img: ASSETS.hsr.pcCover },
  { title: 'Escape from Tarkov', img: ASSETS.tarkov.raidShot },
];

function calendarDate(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, '').replace('.000', '');
}

function downloadPartyIcs(hostName: string) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Birthday Invitation 2026//VI',
    'BEGIN:VEVENT',
    'UID:vinh-birthday-2026-12-19@hbd',
    'DTSTAMP:20261218T050000Z',
    `DTSTART:${calendarDate(PARTY_CONFIG.partyDateISO)}`,
    `DTEND:${calendarDate(PARTY_CONFIG.partyEndISO)}`,
    `SUMMARY:Sinh nhật ${hostName}`,
    `DESCRIPTION:Mừng sinh nhật sớm cùng ${hostName}.`,
    `LOCATION:Tại ${PARTY_CONFIG.venue}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sinh-nhat-${hostName.toLowerCase()}-19-12-2026.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

interface InvitationExperienceProps {
  stage: 'sealed' | 'opening' | 'opened';
  guestName: string | null;
  group: GuestGroupId | null;
  onOpenEnvelope: () => void;
  onRefoldEnvelope: () => void;
  playing: boolean;
  onToggleMusic: () => void;
}

function CheeringCat() {
  return (
    <picture className="cheering-cat" aria-hidden="true">
      <source media="(prefers-reduced-motion: reduce)" srcSet={restingCat} />
      <img src={cat} width={240} height={240} draggable={false} alt="" />
    </picture>
  );
}

function BirthdayTitle({ hostName }: { hostName: string }) {
  return <h1>Sinh nhật <em>{hostName}</em></h1>;
}

interface CoverProps extends Pick<InvitationExperienceProps, 'stage' | 'onOpenEnvelope'> {
  hostName: string;
  salutation: string | null;
}

function Cover({ hostName, salutation, stage, onOpenEnvelope }: CoverProps) {
  const opening = stage === 'opening';
  return (
    <section className="cover" aria-busy={opening}>
      <div className="cover-heading">
        <p className={salutation ? 'eyebrow named' : 'eyebrow'}>
          <span>{salutation ?? 'Thư mời'}</span>
        </p>
        <BirthdayTitle hostName={hostName} />
      </div>

      <div className="artwork" aria-hidden="true">
        <SilverPalaceCanvas />
      </div>

      <div className="when">
        <time className="cover-date" dateTime={PARTY_CONFIG.partyDateISO}>
          {PARTY_CONFIG.partyDateDisplay.replace(/\//g, '.')}
        </time>
        <p>{PARTY_CONFIG.partyTimeDisplay} tại {PARTY_CONFIG.venue}</p>
      </div>

      <div className="opening-actions">
        <CheeringCat />
        <button
          className="open-button"
          type="button"
          onClick={onOpenEnvelope}
          disabled={opening}
        >
          <MailOpen size={19} strokeWidth={1.6} />
          Mở thư mời
        </button>
      </div>
    </section>
  );
}

export function InvitationExperience({
  stage, guestName, group, onOpenEnvelope, onRefoldEnvelope, playing, onToggleMusic,
}: InvitationExperienceProps) {
  const invitation = group ? GUEST_GROUPS[group] : GENERAL_INVITATION;
  const { hostName } = invitation;
  const salutation = guestName
    ? `${group === 'family' ? 'Kính gửi' : 'Thân gửi'} ${guestName}`
    : null;
  const [savedIcs, setSavedIcs] = useState(false);
  const letter = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = `Thiệp mời sinh nhật ${hostName} — 19/12/2026`;
  }, [hostName]);

  useEffect(() => {
    if (stage !== 'opened') return;
    window.scrollTo(0, 0);
    letter.current?.focus({ preventScroll: true });
  }, [stage]);

  const handleSaveCalendar = () => {
    downloadPartyIcs(hostName);
    setSavedIcs(true);
  };

  if (stage !== 'opened') {
    return (
      <Cover
        hostName={hostName}
        salutation={salutation}
        stage={stage}
        onOpenEnvelope={onOpenEnvelope}
      />
    );
  }

  const refold = () => {
    setSavedIcs(false);
    onRefoldEnvelope();
    window.scrollTo(0, 0);
    requestAnimationFrame(() => document.querySelector<HTMLButtonElement>('.open-button')?.focus({ preventScroll: true }));
  };

  return (
    <div className="opened-layout">
      <div className="artwork" aria-hidden="true"><SilverPalaceCanvas /></div>
      <article className="paper letter" tabIndex={-1} ref={letter}>
        <div className="letter-tools">
          <div className="letter-actions">
            <button type="button" className="text-action" onClick={refold}>
              <ArrowLeft size={16} /> Gấp thư
            </button>
            <button
              type="button"
              className="text-action music-toggle"
              onClick={onToggleMusic}
              aria-label={playing ? 'Tắt nhạc' : 'Bật nhạc'}
              title={playing ? 'Tắt nhạc' : 'Bật nhạc'}
            >
              {playing ? (
                <span className="music-bars" aria-hidden="true"><i /><i /><i /><i /><i /></span>
              ) : <VolumeX size={18} aria-hidden="true" />}
              <span className="music-label">{playing ? 'Tắt nhạc' : 'Bật nhạc'}</span>
            </button>
          </div>
          <div className="postage">
            {DECOR_STAMPS.map(({ title, img }) => (
              <img key={title} className="stamp" src={img} alt={title} title={title} />
            ))}
          </div>
        </div>

        <div className="letter-heading">
          <BirthdayTitle hostName={hostName} />
          <div className="party-details">
            <time dateTime={PARTY_CONFIG.partyDateISO}>
              {PARTY_CONFIG.partyDateDisplay} lúc {PARTY_CONFIG.partyTimeDisplay}
            </time>
            <span><MapPin size={15} /> Tại {PARTY_CONFIG.venue}</span>
          </div>
        </div>

        <div className="letter-body">
          <h2>{salutation ? `${salutation},` : invitation.greeting}</h2>
          <p>{invitation.message(guestName)}</p>
        </div>

        <footer className="letter-footer">
          <button type="button" onClick={handleSaveCalendar} className="text-action" aria-live="polite">
            {savedIcs ? <Check size={16} /> : <CalendarPlus size={16} />}
            {savedIcs ? 'Đã tải lịch' : 'Lưu lịch'}
          </button>
          <CheeringCat />
          <span className="signature">{hostName}</span>
        </footer>
      </article>
    </div>
  );
}
