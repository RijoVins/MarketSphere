export const APP_NAME = 'MarketSphere';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api';

// Prices are stored as plain numbers in this currency.
export const CURRENCY = { code: 'USD', locale: 'en-US' };

export const ANNOUNCEMENT = {
  message: 'Development preview — checkout is simulated and no real payments are taken.',
  linkLabel: 'About the project',
  linkTo: '/about',
};
