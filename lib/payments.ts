/** Payment provider boundary. Never mark a payment paid from a browser redirect.
 * Configure a verified PayWay server-side integration and validate its webhook/status API
 * before enabling real subscriptions. See README for the required credentials and checklist.
 */
export function paymentConfiguration() {
 return { paywayReady: Boolean(process.env.PAYWAY_MERCHANT_ID && process.env.PAYWAY_API_KEY), cardReady: Boolean(process.env.PAYWAY_MERCHANT_ID && process.env.PAYWAY_API_KEY) };
}
