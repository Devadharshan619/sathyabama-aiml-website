/**
 * Connect bar, footer, footer bottom, floating widgets (official, class A).
 */
import { OFFICIAL_SITE } from '../config/site';
import { mainNav } from './navigation';

const o = (path) => (path.startsWith('http') ? path : `${OFFICIAL_SITE}${path}`);

export const socialConnect = [
  { id: 'fb', label: 'Facebook', href: 'https://www.facebook.com/SathyabamaOfficial/' },
  { id: 'twit', label: 'Twitter / X', href: 'https://twitter.com/sathyabamaSIST' },
  { id: 'insta', label: 'Instagram', href: 'https://www.instagram.com/sathyabama.official/' },
  { id: 'linked', label: 'LinkedIn', href: 'https://www.linkedin.com/school/sathyabama-institute-of-science-&-technology-chennai/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCkBMqT83pxjwPhh8mUpZ0hQ' },
];

export const appLinks = [
  { label: 'Download on the App Store', href: 'https://apps.apple.com/in/app/sathyabama-erp/id6467915279', img: '/assets/icons/app-store-badge.png', width: 98, height: 34 },
  { label: 'Get it on Google Play', href: 'https://play.google.com/store/apps/details?id=app.sathyabama.edu&hl=en_US', img: '/assets/icons/google-play-badge.png', width: 109, height: 33 },
];

/** The official footer shows the first four main-menu columns with their first-level links. */
export const footerColumns = mainNav.slice(0, 4).map((col) => ({
  label: col.label,
  href: col.href,
  links: col.children
    .filter((c) => !c.href.startsWith('#'))
    .map((c) => ({ label: c.label, href: c.href })),
}));

/** Kept verbatim from the official footer (the year 2023 is as published — flagged for review). */
export const copyright = 'Copyright 2023 © Sathyabama Institute of Science and Technology All rights reserved.';

export const footerBottom = {
  lastUpdated: 'Last Updated: December,2026',
  whatsappChannel: { label: 'JOIN SATHYABAMA WHATSAPP CHANNEL', href: 'https://whatsapp.com/channel/0029VaLK6a1GufIqtuMpI43r' },
  links: [
    { label: 'Disclaimer', href: o('/disclaimer') },
    { label: 'IQAC', href: o('/academics/iqac') },
    { label: 'Sustainability Report', href: o('/IQAC/SR') },
    { label: 'Gender Policy', href: o('/sites/default/files/2020-12/Gender%20Policy%20%282%29.pdf') },
    { label: 'Feedback', href: o('/feedback') },
    { label: 'Privacy Policy', href: o('/privacy-policy') },
    { label: 'Terms of Use', href: o('/terms-of-use') },
    { label: 'IT Policy', href: o('/sites/default/files/2021-03/IT%20Policy%20of%20Sathyabama.pdf') },
    { label: 'Annual Report', href: o('/IQAC/ARR') },
    { label: 'Contact Us', href: o('/contactus') },
    { label: 'Sitemap', href: o('/SiteMap') },
    { label: 'Covid-19', href: 'https://sist.sathyabama.ac.in/website/CovidPolicy.pdf' },
    { label: 'RTI', href: o('/sites/default/files/2022-09/RTIStatutoryDeclaration.pdf') },
    { label: 'NIRF (E)', href: 'https://sist.sathyabama.ac.in/flipbook/pdfs/web_nirfengineering.html' },
    { label: 'NIRF (U)', href: 'https://sist.sathyabama.ac.in/flipbook/pdfs/web_nirfoverall.html' },
    { label: 'Public Self-Disclosure', href: 'https://sist.sathyabama.ac.in/website/md/UGC-Self-Disclosure.pdf' },
    { label: 'Ranking Data - GRUP', href: 'https://sist.sathyabama.ac.in/website/download/GRUP_data.pdf' },
  ],
};

/** Floating / sticky contact widgets — official university admission contacts. */
export const contactWidgets = {
  whatsapp: {
    label: 'Whatsapp',
    href: 'https://api.whatsapp.com/send/?phone=919600038122&text=Welcome%20to%20Sathyabama%20Institute%20of%20Science%20and%20Technology',
  },
  admission: { label: 'Admission', href: o('/form/admission-enquiry') },
  phone: { label: 'Phone', href: 'tel:9940058263' },
};
