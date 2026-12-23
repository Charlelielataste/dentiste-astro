import type { CSSProperties } from 'react';
import { Card, Stack, Text } from '@sanity/ui';
import type { ObjectInputProps } from 'sanity';
import { NOTICE_BUTTON_PRESETS, NOTICE_ICONS, type NoticeButtonAction, type NoticeIconName } from '../shared/notices';

/**
 * Live preview of a notice under its form, close to the site rendering
 * (src/components/NoticeBanner.astro and NoticePopup.astro): same colours, icons and texts.
 * The banner is always copper, the pop-up always blue.
 */

type NoticeValue = {
  enabled?: boolean;
  icon?: NoticeIconName;
  title?: string;
  message?: string;
  button?: { action?: NoticeButtonAction; label?: string; url?: string };
};

const NAVY = '#0a2358';
const BANNER_BACKGROUND = 'linear-gradient(90deg, #8e5b47, #7a4c39)';
const POPUP_BADGE = 'linear-gradient(135deg, #54a2d9, #2759a5)';

function Icon({ name, size }: { name?: NoticeIconName; size: number }) {
  const markup = (NOTICE_ICONS[name ?? 'info'] ?? NOTICE_ICONS.info).markup;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden dangerouslySetInnerHTML={{ __html: markup }} />;
}

const buttonLabel = (button: NoticeValue['button']) => {
  const action = button?.action;
  if (!action || action === 'none') return null;
  if (action === 'custom') return button?.label || (button?.url ? 'Bouton' : null);
  return button?.label || NOTICE_BUTTON_PRESETS[action].label;
};

const font: CSSProperties = { fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif' };

function Banner({ value, label }: { value: NoticeValue; label: string | null }) {
  return (
    <div style={{ ...font, background: BANNER_BACKGROUND, color: '#fff', borderRadius: 8, padding: '10px 14px', display: 'flex', gap: 10, alignItems: 'center', fontSize: 13, lineHeight: 1.4 }}>
      <span style={{ display: 'grid', placeItems: 'center', width: 26, height: 26, flexShrink: 0, borderRadius: 99, background: 'rgb(255 255 255 / 0.15)' }}>
        <Icon name={value.icon} size={15} />
      </span>
      <span style={{ flex: 1 }}>
        <strong>{value.title || 'Titre'}</strong>
        <span style={{ opacity: 0.5, margin: '0 6px' }}>·</span>
        <span style={{ opacity: 0.85 }}>{(value.message || 'Message').replace(/\s*\n+\s*/g, ' ')}</span>
      </span>
      {label && <span style={{ flexShrink: 0, borderRadius: 99, background: 'rgb(255 255 255 / 0.15)', padding: '3px 10px', fontSize: 11, fontWeight: 600 }}>{label} →</span>}
    </div>
  );
}

function Popup({ value, label }: { value: NoticeValue; label: string | null }) {
  const primary: CSSProperties = { borderRadius: 99, padding: '8px 16px', fontSize: 13, fontWeight: 600, color: '#fff', background: `linear-gradient(180deg, #2759a5, ${NAVY})` };
  const secondary: CSSProperties = { borderRadius: 99, padding: '8px 16px', fontSize: 13, fontWeight: 600, color: 'rgb(10 35 88 / 0.75)', boxShadow: 'inset 0 0 0 1px rgb(10 35 88 / 0.1)' };
  return (
    <div style={{ background: 'rgb(10 35 88 / 0.35)', borderRadius: 8, padding: 20 }}>
      <div style={{ ...font, maxWidth: 400, margin: '0 auto', background: '#fff', color: NAVY, borderRadius: 24, padding: 24, boxShadow: '0 30px 60px -30px rgb(10 35 88 / 0.6)' }}>
        <span style={{ display: 'grid', placeItems: 'center', width: 44, height: 44, borderRadius: 14, color: '#fff', background: POPUP_BADGE }}>
          <Icon name={value.icon} size={22} />
        </span>
        <p style={{ margin: '16px 0 0', fontSize: 10, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#2759a5' }}>Information du cabinet</p>
        <p style={{ margin: '6px 0 0', fontSize: 20, fontWeight: 600, lineHeight: 1.2 }}>{value.title || 'Titre'}</p>
        {(value.message || 'Message').split(/\n\s*\n/).map((paragraph, i) => (
          <p key={i} style={{ margin: '10px 0 0', fontSize: 13, lineHeight: 1.6, color: 'rgb(10 35 88 / 0.7)' }}>{paragraph.trim()}</p>
        ))}
        <div style={{ marginTop: 20, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <span style={label ? secondary : primary}>J’ai compris</span>
          {label && <span style={primary}>{label} →</span>}
        </div>
      </div>
    </div>
  );
}

/** Default form of the notice, followed by its preview while it is switched on. */
export function NoticeInput(props: ObjectInputProps) {
  const value = (props.value ?? {}) as NoticeValue;
  const label = buttonLabel(value.button);
  const isPopup = props.schemaType.name === 'noticePopup';
  if (!value.enabled) return props.renderDefault(props);
  return (
    <Stack gap={5}>
      {props.renderDefault(props)}
      <Card tone="transparent" border radius={2} padding={3}>
        <Stack gap={3}>
          <Text size={1} weight="semibold">
            Aperçu {isPopup ? 'de la pop-up' : 'du bandeau'}
          </Text>
          {isPopup ? <Popup value={value} label={label} /> : <Banner value={value} label={label} />}
        </Stack>
      </Card>
    </Stack>
  );
}
