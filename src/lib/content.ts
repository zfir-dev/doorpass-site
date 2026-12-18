// Text and links shared by the landing page sections. Made-up names only in examples.

export const siteUrl = 'https://doorpass.zfir.dev';
export const supportEmail = 'izafirsk@gmail.com';

export const repoUrl = 'https://github.com/zfir-dev/doorpass';

export const liteUrl19 = 'https://apps.odoo.com/apps/modules/19.0/doorpass';
export const liteUrl18 = 'https://apps.odoo.com/apps/modules/18.0/doorpass';

/** Lemon Squeezy checkout for the DoorPass Pro Monthly variant (2396746). */
export const proMonthlyCheckoutUrl = 'https://zfir.lemonsqueezy.com/checkout/buy/3a7f7c2a-3898-4a2a-84f5-b8f0d7a5b2d8';

/** Lemon Squeezy checkout for the DoorPass Pro Yearly variant (2396747). */
export const proYearlyCheckoutUrl = 'https://zfir.lemonsqueezy.com/checkout/buy/c452a1b4-3b0d-4d25-a608-353bc80a3bb2';

/** The hero button leads to the pricing section so visitors can choose Monthly or Yearly. */
export const proHref = '#pricing';

export const plans = [
	{ id: 'monthly', name: 'Monthly', price: '$15', period: 'per month', note: 'Cancel any time.', checkoutUrl: proMonthlyCheckoutUrl },
	{ id: 'yearly', name: 'Yearly', price: '$119', period: 'per year', note: 'Save 33%: four months free.', highlight: true, checkoutUrl: proYearlyCheckoutUrl }
] as const;

export const proIncludes = [
	'Both the Odoo 18.0 and the Odoo 19.0 DoorPass Pro zip',
	'Unlimited scanner devices and every Pro feature below',
	'Updates while your licence is active',
	'Licence key activated in Odoo, checked daily, fail-open if the licence server is down'
];

export const comparison: { feature: string; lite: boolean | string; pro: boolean | string }[] = [
	{ feature: 'HMAC-SHA256 signed QR tickets', lite: true, pro: true },
	{ feature: 'Offline-first PWA scanner (phone browser, no app store)', lite: true, pro: true },
	{ feature: 'Duplicate and forged ticket detection', lite: true, pro: true },
	{ feature: 'Attendee pass page with QR code', lite: true, pro: true },
	{ feature: 'Check-in log, live counters, manual check-in and undo', lite: true, pro: true },
	{ feature: 'Active scanner devices', lite: '1', pro: 'Unlimited' },
	{ feature: 'Per-gate device scoping, with revocation', lite: false, pro: true },
	{ feature: 'Re-entry (in / out) and multiple entries with a limit', lite: false, pro: true },
	{ feature: 'Once-per-day and time-window check-in policies', lite: false, pro: true },
	{ feature: 'Per ticket type policy overrides and entry windows', lite: false, pro: true },
	{ feature: 'Apple Wallet (.pkpass) and Google Wallet pass export', lite: false, pro: true },
	{ feature: 'Gate analytics (graph and pivot), per-device and hourly stats', lite: false, pro: true },
	{ feature: 'Audit log CSV export', lite: false, pro: true },
	{ feature: 'Licence', lite: 'LGPL-3, free', pro: 'Paid, OPL-1' }
];
