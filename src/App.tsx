import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { Link2 } from 'lucide-react';
import { GUEST_GROUPS, GuestGroupId, PARTY_CONFIG } from './config/partyConfig';
import { InvitationExperience } from './components/InvitationExperience';
import { ToastProvider, triggerCelebrationConfetti, useToast } from './components/HighCraftPrimitives';
import soundtrack from '../public/assets/i-lied-i-love-you.mp3';

const InviteLinkModal = lazy(() => import('./components/InviteLinkModal'));

function parseUrlParams(): { guestName: string | null; group: GuestGroupId | null } {
  const params = new URLSearchParams(typeof window === 'undefined' ? '' : window.location.search);
  const guestName = params.get('guest')?.trim() || null;
  const rawGroup = params.get('group');
  if (!guestName && rawGroup === null) return { guestName: null, group: null };

  // Previously shared links had the friends and cousins groups reversed.
  const groups = Object.values(GUEST_GROUPS);
  const preset = guestName && !params.has('custom')
    ? groups.find(({ guests }) => guests.includes(guestName))
    : undefined;
  const selected = groups.find(({ id }) => id === rawGroup);
  return { guestName, group: preset?.id ?? selected?.id ?? 'family' };
}

function Monogram({ onClick }: { onClick: () => void }) {
  return (
    <button className="monogram" onClick={onClick} aria-label="Chúc mừng sinh nhật Vinh" title="Chúc mừng sinh nhật Vinh!">
      <svg viewBox="0 0 68 60" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth=".9">
          <path d="M34 5 54 29 34 53 14 29Z" />
          <path d="m27 10-16 19 16 19m14 0 16-19-16-19" />
          <path d="M1 29h9m48 0h9" />
        </g>
        <path fill="currentColor" d="m34 0 1.3 4.7L40 6l-4.7 1.3L34 12l-1.3-4.7L28 6l4.7-1.3zM34 49l3 4-3 4-3-4zM8 26l2 3-2 3-2-3zm52 0 2 3-2 3-2-3z" />
        <text x="34" y="38" fontSize="29" textAnchor="middle" fontStyle="italic" fill="currentColor">V</text>
      </svg>
    </button>
  );
}

function SilverPalaceInvitationApp() {
  const [{ guestName, group }] = useState(parseUrlParams);
  const isInvite = group !== null;
  const canCreateInvites = !isInvite && Object.values(GUEST_GROUPS).some(({ guests }) => guests.length > 0);
  const [stage, setStage] = useState<'sealed' | 'opening' | 'opened'>('sealed');
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const music = useRef<HTMLAudioElement>(null);
  const musicEnabled = useRef(true);
  const [playing, setPlaying] = useState(false);
  const reducedMotion = useReducedMotion();
  const { pushToast } = useToast();

  useEffect(() => {
    if (stage !== 'opening') return;
    const timer = window.setTimeout(() => {
      setStage('opened');
      if (!reducedMotion) triggerCelebrationConfetti('seal');
    }, reducedMotion ? 0 : 300);
    return () => window.clearTimeout(timer);
  }, [stage, reducedMotion]);

  const playMusic = () => {
    // The MP3 is already attenuated by 13 dB, including on phones with fixed media volume.
    music.current?.play().catch((error) => {
      if (error.name === 'AbortError') return;
      setPlaying(false);
      if (error.name !== 'NotAllowedError') pushToast('Chưa phát được nhạc. Bạn thử lại nhé!');
    });
  };

  const openEnvelope = () => {
    if (stage !== 'sealed') return;
    // Request playback in the opening tap, before the paper animation runs.
    if (musicEnabled.current) playMusic();
    setStage('opening');
  };

  const toggleMusic = () => {
    if (!music.current) return;
    musicEnabled.current = music.current.paused;
    if (musicEnabled.current) playMusic();
    else music.current.pause();
  };

  const refoldEnvelope = () => {
    music.current?.pause();
    setStage('sealed');
  };

  const celebrate = () => {
    if (!reducedMotion) triggerCelebrationConfetti('cheer');
    pushToast('Chúc mừng sinh nhật Vinh!', `Hẹn gặp mọi người tại ${PARTY_CONFIG.venue} ngày 19/12 nhé!`);
  };

  return (
    <div className={isInvite ? 'invitation-site recipient' : 'invitation-site'} data-stage={stage}>
      <audio
        ref={music}
        preload="none"
        loop
        src={soundtrack}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!isInvite && (
        <header className="masthead">
          <Monogram onClick={celebrate} />
          {canCreateInvites && (
            <button type="button" className="create-invites" aria-haspopup="dialog" onClick={() => setInviteModalOpen(true)}>
              <Link2 size={17} strokeWidth={1.6} />
              Tạo link mời
            </button>
          )}
        </header>
      )}
      <main>
        <InvitationExperience
          stage={stage}
          guestName={guestName}
          group={group}
          onOpenEnvelope={openEnvelope}
          onRefoldEnvelope={refoldEnvelope}
          playing={playing}
          onToggleMusic={toggleMusic}
        />
      </main>
      {canCreateInvites && inviteModalOpen && (
        <Suspense fallback={null}>
          <InviteLinkModal onClose={() => setInviteModalOpen(false)} />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <SilverPalaceInvitationApp />
      </ToastProvider>
    </MotionConfig>
  );
}
