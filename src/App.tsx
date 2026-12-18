import { useEffect, useRef, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { AudioLines, Image, Link2, Music2 } from 'lucide-react';
import { ASSETS, GuestGroupId } from './config/partyConfig';
import { SilverPalaceCanvas, SCENES } from './components/SilverPalaceCanvas';
import { InvitationExperience } from './components/InvitationExperience';
import { InviteLinkModal } from './components/InviteLinkModal';
import { ToastProvider, triggerCelebrationConfetti, useToast } from './components/HighCraftPrimitives';

function parseUrlParams(): { guestName: string | null; group: GuestGroupId } {
  if (typeof window === 'undefined') {
    return { guestName: null, group: 'family' };
  }
  const params = new URLSearchParams(window.location.search);
  const rawGuest = params.get('guest')?.trim() ?? '';
  const rawGroup = params.get('group');
  const group: GuestGroupId =
    rawGroup === 'family' || rawGroup === 'friends' || rawGroup === 'squad'
      ? rawGroup
      : 'family';
  return {
    guestName: rawGuest.length > 0 ? rawGuest : null,
    group,
  };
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
  const [{ guestName, group: initialGroup }] = useState(parseUrlParams);
  const [stage, setStage] = useState<'sealed' | 'opening' | 'opened'>('sealed');
  const [sceneIndex, setSceneIndex] = useState(0);
  const [activeGroup, setActiveGroup] = useState<GuestGroupId>(initialGroup);
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const reducedMotion = useReducedMotion();
  const { pushToast } = useToast();
  const scene = SCENES[sceneIndex];

  useEffect(() => {
    if (stage !== 'opening') return;
    const timer = window.setTimeout(() => setStage('opened'), reducedMotion ? 0 : 760);
    return () => window.clearTimeout(timer);
  }, [stage, reducedMotion]);

  const setMusic = async (play: boolean) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!play) {
      audio.pause();
      return;
    }
    audio.volume = 0.32;
    try {
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      pushToast('Chưa phát được nhạc', 'Bạn có thể bật lại nhạc ở đầu trang.');
    }
  };

  const openEnvelope = (withMusic: boolean) => {
    if (stage !== 'sealed') return;
    setStage('opening');
    void setMusic(withMusic);
  };

  const celebrate = () => {
    if (!reducedMotion) triggerCelebrationConfetti('cheer');
    pushToast('Chúc mừng sinh nhật Vinh!', 'Hẹn gặp mọi người ở nhà Vinh ngày 19/12 nhé!');
  };

  return (
    <div className="invitation-site" data-scene={scene} data-stage={stage}>
      <SilverPalaceCanvas scene={scene} />
      <audio
        ref={audioRef}
        src={ASSETS.silverPalace.bgm}
        loop
        preload="none"
        onPlay={() => setBgmPlaying(true)}
        onPause={() => setBgmPlaying(false)}
      />
      <header className="masthead">
        <Monogram onClick={celebrate} />
        <div className="controls" role="group" aria-label="Tùy chọn thiệp mời">
          <button
            type="button"
            onClick={() => setSceneIndex((i) => (i + 1) % SCENES.length)}
            aria-label="Đổi nền"
            title="Đổi nền"
          >
            <Image />
            <span>Đổi nền</span>
          </button>
          <button
            type="button"
            onClick={() => void setMusic(!bgmPlaying)}
            aria-pressed={bgmPlaying}
            aria-label="Nhạc nền"
            title={bgmPlaying ? 'Tạm dừng nhạc' : 'Bật nhạc nền'}
          >
            {bgmPlaying ? <AudioLines /> : <Music2 />}
            <span>{bgmPlaying ? 'Tắt nhạc' : 'Nhạc nền'}</span>
          </button>
          <button type="button" aria-haspopup="dialog" onClick={() => setInviteModalOpen(true)}>
            <Link2 />
            <span>Tạo link mời</span>
          </button>
        </div>
      </header>
      <main>
        <InvitationExperience
          stage={stage}
          guestName={guestName}
          activeGroup={activeGroup}
          onChangeGroup={setActiveGroup}
          onOpenEnvelope={openEnvelope}
          onRefoldEnvelope={() => setStage('sealed')}
        />
      </main>
      <InviteLinkModal open={inviteModalOpen} onClose={() => setInviteModalOpen(false)} />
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
