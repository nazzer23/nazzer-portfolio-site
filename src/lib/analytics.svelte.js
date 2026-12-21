const MEASUREMENT_ID = 'G-2T05V72N01';
const DISABLE_KEY = `ga-disable-${MEASUREMENT_ID}`;
const STORAGE_KEY = 'analytics-consent';

export const Consent = Object.freeze({
    GRANTED: 'granted',
    DENIED: 'denied'
});

export const analyticsConsent = $state({choice: null, isBannerOpen: false});

export function initialiseAnalytics() {
    const storedChoice = readStoredChoice();
    analyticsConsent.choice = Object.values(Consent).includes(storedChoice) ? storedChoice : null;
    analyticsConsent.isBannerOpen = analyticsConsent.choice === null;

    if (analyticsConsent.choice === Consent.GRANTED) {
        enableAnalytics();
    }
}

export function openConsentBanner() {
    analyticsConsent.isBannerOpen = true;
}

export function saveConsent(choice) {
    analyticsConsent.choice = choice;
    analyticsConsent.isBannerOpen = false;
    storeChoice(choice);

    if (choice === Consent.GRANTED) {
        enableAnalytics();
        return;
    }

    disableAnalytics();
}

function enableAnalytics() {
    window[DISABLE_KEY] = false;

    if (window.gtag) {
        return;
    }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
        window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID);

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    document.head.append(script);
}

function disableAnalytics() {
    window[DISABLE_KEY] = true;

    const hostParts = location.hostname.split('.');
    const domains = hostParts.map((_, index) => hostParts.slice(index).join('.'));
    const cookieNames = document.cookie
        .split('; ')
        .map((cookie) => cookie.split('=')[0])
        .filter((name) => name === '_ga' || name.startsWith('_ga_'));

    for (const name of cookieNames) {
        const expiredCookie = `${name}=; Max-Age=0; Path=/`;
        document.cookie = expiredCookie;
        domains.forEach((domain) => {
            document.cookie = `${expiredCookie}; Domain=${domain}`;
        });
    }
}

function readStoredChoice() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch (error) {
        if (error instanceof DOMException) {
            return null;
        }
        throw error;
    }
}

function storeChoice(choice) {
    try {
        localStorage.setItem(STORAGE_KEY, choice);
    } catch (error) {
        if (!(error instanceof DOMException)) {
            throw error;
        }
    }
}
