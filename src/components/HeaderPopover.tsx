import { useLayoutEffect, useId, useRef, useState, type ReactNode } from 'react';

interface HeaderPopoverProps {
  label: string;
  icon: ReactNode;
  children: (close: () => void) => ReactNode;
  className?: string;
}

/** A disclosure with ordinary links/buttons and native Tab navigation. */
export function HeaderPopover({ label, icon, children, className = '' }: HeaderPopoverProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    function dismissOutside(event: Event) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener('pointerdown', dismissOutside);
    document.addEventListener('focusin', dismissOutside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside);
      document.removeEventListener('focusin', dismissOutside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div className={`relative ${className}`} ref={container}>
      <button
        type="button"
        ref={trigger}
        aria-label={label}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((previous) => !previous)}
        className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full ink-soft"
        style={{ border: '1px solid var(--hairline)' }}>
        {icon}
      </button>
      {open && (
        <div
          id={panelId}
          className="absolute right-0 top-full mt-2 rounded-xl z-50 min-w-[144px] max-h-[65vh] overflow-auto whitespace-nowrap py-1"
          style={{
            background: 'var(--paper)',
            border: '1px solid var(--hairline)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          }}>
          {children(() => {
            setOpen(false);
            trigger.current?.focus({ preventScroll: true });
          })}
        </div>
      )}
    </div>
  );
}
