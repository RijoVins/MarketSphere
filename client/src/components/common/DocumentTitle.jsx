import { APP_NAME } from '@/constants/config';

// React 19 hoists <title> into <head> automatically.
export function DocumentTitle({ title }) {
  return <title>{title ? `${title} · ${APP_NAME}` : `${APP_NAME} — Independent stores, one marketplace`}</title>;
}
