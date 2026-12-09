import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import styles from './Dropdown.module.css';

type DropdownProps = {
  /** Trigger content; rendered inside the toggle button. */
  trigger: ReactNode;
  triggerClassName?: string;
  /** Accessible name for the trigger when its content is not descriptive enough. */
  label?: string;
  align?: 'start' | 'end';
  children: ReactNode;
};

/**
 * Disclosure popover used for nav sub-menus and the clinic picker.
 * Opens on hover (pointer devices) and on click / Enter / Space; closes on Escape,
 * outside click and focus leaving the widget.
 */
export function Dropdown({ trigger, triggerClassName = '', label, align = 'start', children }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={styles.root}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={triggerClassName}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={label}
        onClick={() => setOpen((v) => !v)}
      >
        {trigger}
      </button>
      <div id={panelId} className={`${styles.panel} ${align === 'end' ? styles.end : ''}`} data-open={open} hidden={!open}>
        {children}
      </div>
    </div>
  );
}
