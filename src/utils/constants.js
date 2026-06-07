export const COLORS = {
  primary: '#FF6B35',
  secondary: '#004E89',
  success: '#4CAF50',
  danger: '#F44336',
  warning: '#FFC107',
  info: '#2196F3',
  light: '#F5F5F5',
  dark: '#212121',
  gray: '#CCCCCC',
  lightGray: '#EEEEEE',
  white: '#FFFFFF',
  black: '#000000',
};

export const BET_STATUS = {
  PENDING: 'pending',
  WON: 'won',
  LOST: 'lost',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
};

export const BET_TYPES = {
  SINGLE: 'single',
  PARLAY: 'parlay',
  SYSTEM: 'system',
};

export const TRANSACTION_TYPES = {
  DEPOSIT: 'deposit',
  WITHDRAWAL: 'withdrawal',
  BET: 'bet',
  WINNING: 'winning',
  BONUS: 'bonus',
  REFUND: 'refund',
};

export const REWARD_TYPES = {
  DAILY_BONUS: 'daily_bonus',
  REFERRAL: 'referral',
  LOYALTY_POINTS: 'loyalty_points',
  PROMOTIONAL: 'promotional',
  MILESTONE: 'milestone',
};

export const CURRENCIES = {
  EGP: 'EGP',
  USD: 'USD',
  EUR: 'EUR',
  AED: 'AED',
};

export const API_ENDPOINTS = {
  AUTH_REGISTER: '/auth/register',
  AUTH_LOGIN: '/auth/login',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_RESET_PASSWORD: '/auth/reset-password',
  USERS: '/users',
  WALLET: '/wallet',
  BETS: '/bets',
  REWARDS: '/rewards',
  EVENTS: '/events',
  MATCHES: '/matches',
  ODDS: '/odds',
};

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'خطأ في الاتصال بالإنترنت',
  SERVER_ERROR: 'حدث خطأ في الخادم',
  UNAUTHORIZED: 'غير مصرح',
  INVALID_CREDENTIALS: 'بيانات الدخول غير صحيحة',
  INSUFFICIENT_BALANCE: 'الرصيد غير كافي',
  BET_AMOUNT_TOO_LOW: 'مبلغ الرهان منخفض جداً',
  BET_AMOUNT_TOO_HIGH: 'مبلغ الرهان مرتفع جداً',
};

export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'تم تسجيل الدخول بنجاح',
  REGISTER_SUCCESS: 'تم إنشاء الحساب بنجاح',
  LOGOUT_SUCCESS: 'تم تسجيل الخروج بنجاح',
  DEPOSIT_SUCCESS: 'تم الإيداع بنجاح',
  WITHDRAWAL_SUCCESS: 'تم السحب بنجاح',
  BET_PLACED: 'تم وضع الرهان بنجاح',
  REWARD_CLAIMED: 'تم الحصول على المكافأة بنجاح',
};

export const AMOUNT_LIMITS = {
  MIN_BET: 10,
  MAX_BET: 10000,
  MIN_DEPOSIT: 50,
  MAX_DEPOSIT: 50000,
  MIN_WITHDRAWAL: 100,
  MAX_WITHDRAWAL: 100000,
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};

export const TIME_INTERVALS = {
  DAILY_BONUS_INTERVAL: 24 * 60 * 60 * 1000,
  SESSION_TIMEOUT: 30 * 60 * 1000,
  API_TIMEOUT: 30 * 1000,
};

export const SPORTS = {
  FOOTBALL: 'football',
  BASKETBALL: 'basketball',
  TENNIS: 'tennis',
  CRICKET: 'cricket',
  VOLLEYBALL: 'volleyball',
  HOCKEY: 'hockey',
};

export const ODDS_TYPES = {
  DECIMAL: 'decimal',
  FRACTIONAL: 'fractional',
  AMERICAN: 'american',
};

export const DEFAULT_ODDS_TYPE = ODDS_TYPES.DECIMAL;

export const RATING_SCALES = {
  MIN: 1,
  MAX: 5,
};
