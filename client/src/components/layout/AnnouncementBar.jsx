import { Link } from 'react-router';
import { ANNOUNCEMENT } from '@/constants/config';

export function AnnouncementBar() {
  return (
    <div className="bg-ink px-4 py-2 text-center text-xs text-canvas/85">
      {ANNOUNCEMENT.message}{' '}
      <Link to={ANNOUNCEMENT.linkTo} className="whitespace-nowrap text-canvas underline underline-offset-2 hover:no-underline">
        {ANNOUNCEMENT.linkLabel}
      </Link>
    </div>
  );
}
