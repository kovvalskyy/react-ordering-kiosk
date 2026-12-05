import { useEffect, useId, useRef } from 'react';
import Button from '@/components/ui/Button';
import { useI18n } from '@/store/I18nContext';

export default function ModalDrawer({ open, title, children, onClose }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const { t } = useI18n();

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    const opener = document.activeElement;
    dialog.showModal();

    return () => {
      dialog.close();
      if (opener?.isConnected) opener.focus();
    };
  }, [open]);

  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="drawer-overlay"
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="drawer">
        <header className="drawer-header">
          <h3 id={titleId}>{title}</h3>
          <Button variant="ghost" aria-label={t('dialog.close')} onClick={onClose}>
            ×
          </Button>
        </header>
        <div className="drawer-content">{children}</div>
      </section>
    </dialog>
  );
}
