import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, X } from 'lucide-react';
import { GUEST_GROUPS, GuestGroupId } from '../config/partyConfig';

function inviteLink(group: GuestGroupId, guest: string, custom: boolean) {
  const url = new URL(window.location.pathname, window.location.origin);
  url.searchParams.set('group', group);
  if (guest.trim()) {
    url.searchParams.set('guest', guest.trim());
    if (custom) url.searchParams.set('custom', '1');
  }
  return url.href;
}

export default function InviteLinkModal({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const urlField = useRef<HTMLInputElement>(null);
  const [guest, setGuest] = useState('');
  const [group, setGroup] = useState<GuestGroupId>('family');
  const [copied, setCopied] = useState<{ url: string; label: string } | null>(null);
  const [manual, setManual] = useState('');
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);

  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);

  useEffect(() => {
    if (manual) urlField.current?.select();
  }, [manual]);

  const copyLink = async (url: string, label: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied({ url, label });
      setManual('');
    } catch {
      setCopied(null);
      setManual(url);
      if (manual === url) urlField.current?.select();
    }
  };

  const linkRow = (groupId: GuestGroupId, name: string, custom = false) => {
    const url = inviteLink(groupId, name, custom);
    const label = name.trim() || GUEST_GROUPS[groupId].label;
    const done = copied?.url === url;
    return (
      <div className="link-row">
        <a href={url} target="_blank" rel="noreferrer" aria-label={`Xem thiệp của ${label}`}>
          {custom ? 'Xem thiệp' : label} <ArrowUpRight size={15} />
        </a>
        <button
          type="button"
          className="text-action"
          aria-label={`Sao chép link cho ${label}`}
          onClick={() => copyLink(url, label)}
        >
          {done ? <Check size={16} /> : <Copy size={16} />}
          {done ? 'Đã chép' : 'Sao chép'}
        </button>
      </div>
    );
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
        <header>
          <h2 id="share-heading">Tạo link mời</h2>
          <button type="button" className="close-dialog" onClick={onClose} aria-label="Đóng hộp thoại">
            <X size={20} />
          </button>
          <p className="helper">Bấm vào tên để xem thiệp.{local && ' Link chỉ mở được trên máy này.'}</p>
        </header>
        <div className="invite-list">
          {Object.values(GUEST_GROUPS).map(({ id, label, guests }) => (
            <section key={id}>
              <h3>{label}</h3>
              <ul>
                {guests.map((name) => <li key={name}>{linkRow(id, name)}</li>)}
              </ul>
            </section>
          ))}
          <details>
            <summary>Thiệp cho khách khác <ChevronDown size={16} /></summary>
            <label className="field">
              Tên khách mời
              <input
                value={guest}
                placeholder="Để trống nếu mời cả nhóm"
                maxLength={50}
                onChange={(e) => { setGuest(e.target.value); setManual(''); }}
              />
            </label>
            <label className="field">
              Nhóm khách mời
              <select
                value={group}
                onChange={(e) => { setGroup(e.target.value as GuestGroupId); setManual(''); }}
              >
                {Object.values(GUEST_GROUPS).map(({ id, label }) => (
                  <option key={id} value={id}>{label}</option>
                ))}
              </select>
            </label>
            {linkRow(group, guest, true)}
          </details>
        </div>
        <div role="status">
          {copied && <span className="sr-only">Đã sao chép link cho {copied.label}</span>}
          {manual && (
            <label className="field">
              Sao chép đường dẫn này để gửi thiệp
              <input ref={urlField} value={manual} readOnly onFocus={(e) => e.target.select()} />
            </label>
          )}
        </div>
      </div>
    </dialog>
  );
}
