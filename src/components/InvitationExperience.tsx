import { FormEvent, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, CalendarPlus, Check, ChevronDown, ChevronUp, Copy,
  MailOpen, MapPin, MessageSquareHeart, VolumeX,
} from 'lucide-react';
import {
  ACTIVITY_OPTIONS, ASSETS, GUEST_GROUPS, GuestGroupId, INITIAL_HOST_NOTE,
  PARTY_CONFIG, SampleWish,
} from '../config/partyConfig';
import { TactileLikeButton, triggerCelebrationConfetti } from './HighCraftPrimitives';

const STORAGE_KEY_WISHES = 'vinh-hbd-2026-wishes-v1';
const STORAGE_KEY_LIKED = 'vinh-hbd-2026-liked-v1';

const DECOR_STAMPS = [
  { title: 'Genshin Impact', img: ASSETS.genshin.poster },
  { title: 'Honkai: Star Rail', img: ASSETS.hsr.pcCover },
  { title: 'Escape from Tarkov', img: ASSETS.tarkov.raidShot },
];

const ATTENDANCE_OPTIONS = [
  { value: 'going', label: 'Chắc chắn có mặt tại nhà Vinh' },
  { value: 'dropby', label: 'Ghé chung vui một lát' },
  { value: 'remote', label: 'Gửi lời chúc từ xa' },
] as const;

interface CountdownState {
  status: 'upcoming' | 'today' | 'passed';
  days: number;
  hours: number;
  minutes: number;
}

function computeCountdown(): CountdownState {
  const now = Date.now();
  const target = new Date(PARTY_CONFIG.partyDateISO).getTime();
  const end = new Date(PARTY_CONFIG.partyEndISO).getTime();
  const diff = target - now;

  if (now >= target && now <= end) return { status: 'today', days: 0, hours: 0, minutes: 0 };
  if (diff <= 0) return { status: 'passed', days: 0, hours: 0, minutes: 0 };

  const totalMin = Math.floor(diff / 60000);
  return {
    status: 'upcoming',
    days: Math.floor(totalMin / 1440),
    hours: Math.floor((totalMin % 1440) / 60),
    minutes: totalMin % 60,
  };
}

function downloadPartyIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vinh Birthday 2026//VI',
    'BEGIN:VEVENT',
    'UID:vinh-birthday-2026-12-19@hbd',
    'DTSTAMP:20261218T050000Z',
    'DTSTART:20261219T110000Z',
    'DTEND:20261219T160000Z',
    'SUMMARY:Sinh Nhat Vinh (To chuc som tai nha)',
    'DESCRIPTION:Moi ho hang, ban be, anh em ve nha Vinh an tiec sinh nhat som ngay 19/12 truoc khi Vinh quay lai thanh pho ngay 20 va di hoc ngay 21/12.',
    'LOCATION:Tai nha Vinh',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'sinh-nhat-vinh-19-12-2026.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

interface InvitationExperienceProps {
  stage: 'sealed' | 'opening' | 'opened';
  guestName: string | null;
  activeGroup: GuestGroupId;
  onChangeGroup: (g: GuestGroupId) => void;
  onOpenEnvelope: (withAudio: boolean) => void;
  onRefoldEnvelope: () => void;
}

function BirthdayTitle() {
  return <h1>Sinh nhật <em>{PARTY_CONFIG.hostName}</em></h1>;
}

type CoverProps = Pick<InvitationExperienceProps, 'guestName' | 'stage' | 'onOpenEnvelope'>;

function Cover({ guestName, stage, onOpenEnvelope }: CoverProps) {
  const opening = stage === 'opening';
  return (
    <section className="cover" aria-busy={opening}>
      <div className="cover-heading">
        <p className="eyebrow">
          <span>{guestName ? `Thân gửi ${guestName}` : 'Thư mời'}</span>
        </p>
        <BirthdayTitle />
        <time className="cover-date" dateTime={PARTY_CONFIG.partyDateISO}>
          Thứ Bảy <i aria-hidden="true" /> 19.12.2026 <i aria-hidden="true" /> 18:00
        </time>
      </div>

      <button
        type="button"
        className="envelope"
        aria-label="Mở phong bì thư mời sinh nhật"
        onClick={() => onOpenEnvelope(true)}
        disabled={opening}
      >
        <span className="envelope-body" aria-hidden="true">
          <span className="enclosure" />
          <span className="pocket" />
          <span className="flap" />
        </span>
      </button>

      <div className="opening-actions">
        <button
          className="open-button"
          type="button"
          onClick={() => onOpenEnvelope(true)}
          disabled={opening}
        >
          <MailOpen size={19} strokeWidth={1.6} />
          Mở thư mời
          <ArrowRight size={18} strokeWidth={1.5} />
        </button>
        <button
          className="quiet-button"
          type="button"
          onClick={() => onOpenEnvelope(false)}
          disabled={opening}
        >
          <VolumeX size={16} strokeWidth={1.6} /> Mở thư không bật nhạc
        </button>
      </div>
    </section>
  );
}

function Countdown() {
  const [countdown, setCountdown] = useState(computeCountdown);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(computeCountdown()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  if (countdown.status === 'today') return <span>Hôm nay khai tiệc!</span>;
  if (countdown.status === 'passed') return <span>Đã diễn ra</span>;
  return (
    <span>
      Còn {countdown.days > 0 && `${countdown.days} ngày `}
      {countdown.hours} giờ {countdown.minutes} phút
    </span>
  );
}

export function InvitationExperience({
  stage, guestName, activeGroup, onChangeGroup, onOpenEnvelope, onRefoldEnvelope,
}: InvitationExperienceProps) {
  const reducedMotion = useReducedMotion();
  const [savedIcs, setSavedIcs] = useState(false);
  const [letterHeartLiked, setLetterHeartLiked] = useState(false);
  const [showRsvpDrawer, setShowRsvpDrawer] = useState(false);
  const [showWishesList, setShowWishesList] = useState(false);
  const [name, setName] = useState(guestName ?? '');
  const [attendance, setAttendance] = useState<SampleWish['attendance']>('going');
  const [activities, setActivities] = useState<string[]>(['dinner']);
  const [message, setMessage] = useState('');
  const [nameError, setNameError] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SampleWish | null>(null);
  const [copiedZalo, setCopiedZalo] = useState(false);
  const [manualCopy, setManualCopy] = useState(false);
  const letter = useRef<HTMLElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const reply = useRef<HTMLDivElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stage !== 'opened') return;
    window.scrollTo(0, 0);
    letter.current?.focus({ preventScroll: true });
  }, [stage]);

  useEffect(() => {
    if (showRsvpDrawer) {
      reply.current?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [showRsvpDrawer, reducedMotion]);

  useEffect(() => {
    if (submittedRecord) {
      confirmation.current?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [submittedRecord, reducedMotion]);

  const [wishes, setWishes] = useState<SampleWish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_WISHES);
      if (saved) {
        const parsed = JSON.parse(saved) as SampleWish[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback
    }
    return INITIAL_HOST_NOTE;
  });

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_LIKED) ?? '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_WISHES, JSON.stringify(wishes));
    } catch {
      // The guest can still use the form when browser storage is disabled.
    }
  }, [wishes]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LIKED, JSON.stringify(likedIds));
    } catch {
      // The guest can still use the form when browser storage is disabled.
    }
  }, [likedIds]);

  const groupCfg = GUEST_GROUPS[activeGroup];

  const handleSaveCalendar = () => {
    downloadPartyIcs();
    setSavedIcs(true);
    setTimeout(() => setSavedIcs(false), 3000);
  };

  const toggleActivity = (id: string) => {
    setActivities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildZaloMessage = (rec: SampleWish) => {
    const attText =
      ATTENDANCE_OPTIONS.find((a) => a.value === rec.attendance)?.label ?? rec.attendance;
    const actLabels = rec.activities
      .map((id) => ACTIVITY_OPTIONS.find((o) => o.id === id)?.label ?? id)
      .join(', ');
    return `Chào Vinh, mình là ${rec.name} (${GUEST_GROUPS[rec.group].shortLabel}). Xác nhận sinh nhật 19/12: ${attText}. Tham gia: ${actLabels || 'Chung vui'}. Lời chúc: "${rec.message}"`;
  };

  const handleSubmitRsvp = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setNameError(true);
      nameInput.current?.focus();
      return;
    }

    setNameError(false);
    const entry: SampleWish = {
      id: `wish-${Date.now()}`,
      name: trimmed,
      group: activeGroup,
      attendance,
      activities,
      message:
        message.trim() ||
        (attendance === 'remote'
          ? 'Chúc mừng sinh nhật Vinh!'
          : 'Chúc mừng sinh nhật Vinh! Hẹn gặp ngày 19/12 thật vui tại nhà nhé!'),
      likes: 1,
      createdAt: new Date().toISOString(),
    };

    setWishes((prev) => [entry, ...prev]);
    setSubmittedRecord(entry);
    setMessage('');
    setShowWishesList(true);
    setManualCopy(false);
    setCopiedZalo(false);
    if (!reducedMotion) triggerCelebrationConfetti('rsvp');
  };

  const handleCopyZalo = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(buildZaloMessage(submittedRecord));
      setCopiedZalo(true);
      setManualCopy(false);
      setTimeout(() => setCopiedZalo(false), 2600);
    } catch {
      setManualCopy(true);
    }
  };

  const toggleLikeWish = (wishId: string) => {
    const alreadyLiked = likedIds.includes(wishId);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== wishId) : [...prev, wishId]
    );
    setWishes((prev) =>
      prev.map((w) =>
        w.id === wishId ? { ...w, likes: Math.max(0, w.likes + (alreadyLiked ? -1 : 1)) } : w
      )
    );
  };

  if (stage !== 'opened') {
    return <Cover stage={stage} guestName={guestName} onOpenEnvelope={onOpenEnvelope} />;
  }

  const refold = () => {
    setShowRsvpDrawer(false);
    onRefoldEnvelope();
    window.scrollTo(0, 0);
  };

  return (
    <article className="paper letter" tabIndex={-1} ref={letter}>
      <div className="letter-tools">
        <button type="button" className="text-action" onClick={refold}>
          <ArrowLeft size={16} /> Gấp thư
        </button>
        <div className="postage">
          {DECOR_STAMPS.map(({ title, img }) => (
            <img key={title} className="stamp" src={img} alt={title} title={title} />
          ))}
        </div>
      </div>

      <div className="letter-heading">
        <BirthdayTitle />
        <div className="party-details">
          <time dateTime={PARTY_CONFIG.partyDateISO}>{PARTY_CONFIG.partyDateDisplay} · 18:00</time>
          <span><MapPin size={15} /> {PARTY_CONFIG.venueTitle}</span>
        </div>
      </div>

      <div className="audience" role="group" aria-label="Lời mời dành cho">
        {(Object.keys(GUEST_GROUPS) as GuestGroupId[]).map((id) => (
          <button type="button" key={id} aria-pressed={activeGroup === id} onClick={() => onChangeGroup(id)}>
            {id === 'squad' ? 'Anh em' : GUEST_GROUPS[id].shortLabel}
          </button>
        ))}
      </div>

      <div className="letter-body" aria-live="polite">
        <h2>
          {guestName
            ? `${activeGroup === 'family' ? 'Kính mời' : 'Thân gửi'} ${guestName},`
            : groupCfg.greeting}
        </h2>
        <p>{groupCfg.message}</p>
        <p>
          Ăn xong, ai thích chơi game thì ở lại chơi Genshin Impact,
          Honkai: Star Rail hay Escape from Tarkov. Anh em IT nhớ mang chuyện code
          qua kể Vinh nghe nha!
        </p>
      </div>

      <div className="signoff">
        <div className="signature">
          <em>{PARTY_CONFIG.hostName}</em>
          <TactileLikeButton
            count={letterHeartLiked ? 27 : 26}
            liked={letterHeartLiked}
            onToggle={() => setLetterHeartLiked((v) => !v)}
          />
        </div>
        <button
          type="button"
          className="ink-button"
          aria-controls="reply"
          aria-expanded={showRsvpDrawer}
          onClick={() => setShowRsvpDrawer((v) => !v)}
        >
          {showRsvpDrawer ? 'Thu gọn' : 'Xác nhận & gửi lời chúc'}
          {showRsvpDrawer ? <ChevronUp size={17} /> : <ArrowRight size={17} />}
        </button>
      </div>

      <div id="reply" className="reply" hidden={!showRsvpDrawer} ref={reply}>
        <form onSubmit={handleSubmitRsvp}>
          <div className="reply-fields">
            <label className="field" htmlFor="rsvp-guest-name">
              Tên của bạn
              <input
                id="rsvp-guest-name"
                ref={nameInput}
                value={name}
                autoComplete="name"
                aria-required="true"
                aria-invalid={nameError}
                aria-describedby={nameError ? 'name-error' : undefined}
                maxLength={60}
                onChange={(e) => {
                  setName(e.target.value);
                  if (e.target.value.trim()) setNameError(false);
                }}
              />
              {nameError && <span role="alert" id="name-error">Bạn nhập tên vào đây nhé.</span>}
            </label>
            <label className="field">
              Bạn có đến dự được không?
              <select
                value={attendance}
                onChange={(e) => setAttendance(e.target.value as SampleWish['attendance'])}
              >
                {ATTENDANCE_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </label>
          </div>

          <fieldset>
            <legend>Bạn muốn tham gia gì?</legend>
            <div className="activities">
              {ACTIVITY_OPTIONS.map((opt) => (
                <label key={opt.id}>
                  <input
                    type="checkbox"
                    checked={activities.includes(opt.id)}
                    onChange={() => toggleActivity(opt.id)}
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field" htmlFor="rsvp-wish-msg">
            Lời chúc gửi Vinh (không bắt buộc)
            <textarea
              id="rsvp-wish-msg"
              rows={2}
              maxLength={240}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>

          <p className="helper">
            Lời chúc chỉ lưu trên thiết bị này. Sau khi xác nhận, bạn có thể sao chép
            tin nhắn để gửi cho Vinh qua Zalo hoặc Messenger.
          </p>
          <div className="reply-actions">
            <button type="submit" className="ink-button">Xác nhận <Check size={16} /></button>
            <button
              className="text-action"
              type="button"
              aria-controls="wishes"
              aria-expanded={showWishesList}
              onClick={() => setShowWishesList((v) => !v)}
            >
              <MessageSquareHeart size={15} />
              Lời chúc ({wishes.length})
              {showWishesList ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </form>

        {submittedRecord && (
          <div className="confirmation" ref={confirmation} role="status">
            <p>Gửi tin nhắn này cho Vinh qua Zalo hoặc Messenger nhé.</p>
            <button className="text-action" type="button" onClick={handleCopyZalo}>
              {copiedZalo ? <Check size={16} /> : <Copy size={16} />}
              {copiedZalo ? 'Đã sao chép' : 'Sao chép tin nhắn'}
            </button>
            {manualCopy && (
              <label className="field">
                Chọn tin nhắn bên dưới để sao chép
                <textarea readOnly rows={4} value={buildZaloMessage(submittedRecord)} onFocus={(e) => e.target.select()} />
              </label>
            )}
          </div>
        )}

        <ul id="wishes" hidden={!showWishesList} className="wishes">
          {showWishesList && wishes.map((wish) => (
            <li key={wish.id}>
              <div>
                <strong>{wish.name}</strong>
                {!wish.isHostNote && <span> · {GUEST_GROUPS[wish.group].shortLabel}</span>}
                <p>{wish.message}</p>
              </div>
              <TactileLikeButton
                count={wish.likes}
                liked={likedIds.includes(wish.id)}
                onToggle={() => toggleLikeWish(wish.id)}
              />
            </li>
          ))}
        </ul>
      </div>

      <footer className="letter-footer">
        <Countdown />
        <button type="button" onClick={handleSaveCalendar} className="text-action">
          {savedIcs ? <Check size={16} /> : <CalendarPlus size={16} />}
          {savedIcs ? 'Đã tải lịch' : 'Lưu lịch'}
        </button>
      </footer>
    </article>
  );
}
