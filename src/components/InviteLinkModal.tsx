import { useEffect, useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { GUEST_GROUPS, GuestGroupId } from '../config/partyConfig';

interface InviteLinkModalProps {
  open: boolean;
  onClose: () => void;
}

export function InviteLinkModal({ open, onClose }: InviteLinkModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const urlField = useRef<HTMLInputElement>(null);
  const [guest, setGuest] = useState('');
  const [group, setGroup] = useState<GuestGroupId>('family');
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'manual'>('idle');

  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  if (guest.trim()) url.searchParams.set('guest', guest.trim());
  url.searchParams.set('group', group);
  const inviteUrl = url.toString();

  useEffect(() => {
    const el = dialog.current;
    if (open) el?.showModal();
    else el?.close();
  }, [open]);

  useEffect(() => setCopyState('idle'), [inviteUrl, open]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopyState('done');
    } catch {
      setCopyState('manual');
      urlField.current?.select();
    }
  };

  return (
    <dialog
      ref={dialog}
      className="share-dialog"
      aria-labelledby="share-heading"
      onCancel={onClose}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="paper share-content">
        <button type="button" className="close-dialog" onClick={onClose} aria-label="Đóng hộp thoại">
          <X size={20} />
        </button>
        <h2 id="share-heading">Tạo link mời</h2>
        <p className="helper">Tên người nhận sẽ hiện trên thiệp. Chọn nhóm để đổi lời mời bên trong.</p>
        <label className="field">
          Tên khách mời
          <input
            autoFocus
            placeholder="Cô Út, Hội bạn cấp 3…"
            value={guest}
            onChange={(e) => setGuest(e.target.value)}
            maxLength={50}
          />
        </label>
        <label className="field">
          Nhóm khách mời
          <select value={group} onChange={(e) => setGroup(e.target.value as GuestGroupId)}>
            {Object.values(GUEST_GROUPS).map(({ id, label }) => (
              <option key={id} value={id}>{label}</option>
            ))}
          </select>
        </label>
        <div className="link-row">
          <input
            ref={urlField}
            readOnly
            value={inviteUrl}
            onFocus={(e) => e.target.select()}
            aria-label="Link mời cá nhân hóa"
          />
          <button type="button" className="ink-button" onClick={copyLink} aria-live="polite">
            {copyState === 'done' ? <Check size={16} /> : <Copy size={16} />}
            {copyState === 'done' ? 'Đã sao chép' : 'Sao chép link'}
          </button>
        </div>
        {copyState === 'manual' && (
          <p role="status" className="helper">Sao chép đường dẫn đã chọn để gửi thiệp nhé.</p>
        )}
      </div>
    </dialog>
  );
}
