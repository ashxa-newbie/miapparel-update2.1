import { ArrowUpRight } from 'lucide-react';
import { useAppConfig } from '../contexts/ConfigContext';

function GoogleMapsPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-8 h-8"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 2.02.86 3.84 2.23 5.12L12 19l4.77-4.88A6.97 6.97 0 0 0 19 9c0-3.87-3.13-7-7-7Z"
        fill="#34A853"
      />
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 1.44.43 2.77 1.18 3.88L12 9V2Z"
        fill="#EA4335"
      />
      <path
        d="M12 2v7l5.82 3.88A6.95 6.95 0 0 0 19 9c0-3.87-3.13-7-7-7Z"
        fill="#4285F4"
      />
      <path
        d="M6.18 12.88A6.98 6.98 0 0 0 7.23 14.12L12 19l4.77-4.88c.39-.38.74-.8 1.05-1.24L12 9l-5.82 3.88Z"
        fill="#FBBC04"
      />
      <path
        d="M12 19l2.63-6.64L12 9l-2.63 3.36L12 19Z"
        fill="#34A853"
      />
      <path
        d="M12 19l-4.77-4.88C8.92 16.38 11.16 19.6 12 22c.84-2.4 3.08-5.62 4.77-7.88L12 19Z"
        fill="#34A853"
      />
      <circle cx="12" cy="9" r="3" fill="#FFFFFF" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true" fill="none">
      <path
        fill="#25D366"
        d="M16 3C8.82 3 3 8.82 3 16c0 2.31.61 4.55 1.76 6.54L3 29l6.65-1.74A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3Z"
      />
      <path
        fill="#FFFFFF"
        d="M16 5.5c-5.79 0-10.5 4.71-10.5 10.5 0 2.02.57 3.98 1.66 5.68l.26.4-1.08 3.95 4.05-1.06.39.23A10.45 10.45 0 0 0 16 26.5c5.79 0 10.5-4.71 10.5-10.5S21.79 5.5 16 5.5Z"
        opacity="0.16"
      />
      <path
        fill="#FFFFFF"
        d="M22.27 19.44c-.34-.17-2.01-.99-2.32-1.1-.31-.11-.54-.17-.77.17-.23.34-.88 1.1-1.08 1.33-.2.23-.4.26-.74.09-.34-.17-1.44-.53-2.74-1.69-1.01-.9-1.7-2.02-1.9-2.36-.2-.34-.02-.52.15-.69.15-.15.34-.4.51-.6.17-.2.23-.34.34-.57.11-.23.06-.43-.03-.6-.09-.17-.77-1.85-1.05-2.53-.28-.66-.56-.57-.77-.58h-.66c-.23 0-.6.09-.91.43-.31.34-1.2 1.17-1.2 2.85s1.23 3.31 1.4 3.54c.17.23 2.42 3.69 5.86 5.18.82.35 1.46.56 1.96.72.82.26 1.57.22 2.16.14.66-.1 2.01-.82 2.29-1.62.28-.8.28-1.48.2-1.62-.09-.14-.31-.23-.66-.4Z"
      />
    </svg>
  );
}

function ShopeeIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true" fill="none">
      <path
        d="M11.5 10.5C11.5 7.46 13.51 5 16 5s4.5 2.46 4.5 5.5"
        stroke="#EE4D2D"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M6.4 10.5h19.2l1.2 15.8a2.2 2.2 0 0 1-2.2 2.4H7.4a2.2 2.2 0 0 1-2.2-2.4l1.2-15.8Z"
        fill="#EE4D2D"
      />
      <path
        d="M19.3 15.6c-.45-.92-1.66-1.52-3.22-1.52-1.88 0-3.25.92-3.25 2.26 0 1.47 1.35 1.94 3.16 2.38 1.9.45 2.6.82 2.6 1.72 0 .92-.96 1.56-2.48 1.56-1.44 0-2.44-.58-3.04-1.5"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="temukan-ig-grad" x1="4" y1="28" x2="28" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F58529" />
          <stop offset="0.35" stopColor="#DD2A7B" />
          <stop offset="0.7" stopColor="#8134AF" />
          <stop offset="1" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="26" height="26" rx="7.5" fill="url(#temukan-ig-grad)" />
      <rect x="7.5" y="7.5" width="17" height="17" rx="5" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="16" cy="16" r="4.1" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="21.3" cy="10.7" r="1.25" fill="#FFFFFF" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true" fill="none">
      <circle cx="16" cy="16" r="13" fill="#1877F2" />
      <path
        d="M17.85 29V17.42h3.88l.58-4.51h-4.46v-2.88c0-1.3.36-2.19 2.24-2.19h2.39V3.81c-.41-.06-1.83-.18-3.48-.18-3.44 0-5.8 2.1-5.8 5.96v3.32H9.32v4.51h3.88V29h4.65Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8" aria-hidden="true" fill="none">
      <path
        d="M21.4 11.4c-1.56-1.12-2.55-2.9-2.71-4.9h-3.65v15.14a3.13 3.13 0 1 1-2.18-2.98v-3.77a6.88 6.88 0 1 0 5.9 6.81v-7.55a10.42 10.42 0 0 0 6.1 1.96v-3.68a6.77 6.77 0 0 1-3.46-1.03Z"
        fill="#25F4EE"
        transform="translate(-1 -0.8)"
      />
      <path
        d="M21.4 11.4c-1.56-1.12-2.55-2.9-2.71-4.9h-3.65v15.14a3.13 3.13 0 1 1-2.18-2.98v-3.77a6.88 6.88 0 1 0 5.9 6.81v-7.55a10.42 10.42 0 0 0 6.1 1.96v-3.68a6.77 6.77 0 0 1-3.46-1.03Z"
        fill="#FE2C55"
        transform="translate(1 0.8)"
      />
      <path
        d="M21.4 11.4c-1.56-1.12-2.55-2.9-2.71-4.9h-3.65v15.14a3.13 3.13 0 1 1-2.18-2.98v-3.77a6.88 6.88 0 1 0 5.9 6.81v-7.55a10.42 10.42 0 0 0 6.1 1.96v-3.68a6.77 6.77 0 0 1-3.46-1.03Z"
        fill="#0F172A"
      />
    </svg>
  );
}

export default function LocationSection() {
  const { config: siteConfig } = useAppConfig();
  if (!siteConfig) return null;

  const mapsUrl =
    siteConfig.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'MI Apparel ' + siteConfig.address
    )}`;

  const tiktokUrl = siteConfig.tiktok
    ? `https://www.tiktok.com/${
        siteConfig.tiktok.startsWith('@') ? siteConfig.tiktok : '@' + siteConfig.tiktok
      }`
    : '#';

  const channels = [
    {
      name: 'WhatsApp',
      handle: siteConfig.whatsapp.display,
      href: `https://wa.me/${siteConfig.whatsapp.number}`,
      icon: <WhatsAppIcon />,
    },
    {
      name: 'Shopee',
      handle: siteConfig.shopee || 'MI Apparel Official',
      href: siteConfig.shopeeUrl || 'https://shopee.co.id/miapparel',
      icon: <ShopeeIcon />,
    },
    {
      name: 'Instagram',
      handle: siteConfig.instagram.main || '@mayapadaindustri',
      href: siteConfig.instagram.mainLink || 'https://www.instagram.com/mayapadaindustri/',
      icon: <InstagramIcon />,
    },
    {
      name: 'Facebook',
      handle: siteConfig.facebook,
      href: 'https://www.facebook.com/search/top?q=MI%20Apparel',
      icon: <FacebookIcon />,
    },
    {
      name: 'TikTok',
      handle: siteConfig.tiktok,
      href: tiktokUrl,
      icon: <TikTokIcon />,
    },
  ];

  return (
    <section id="lokasi" className="py-14 md:py-20 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2.5">
            Temukan Kami
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Mampir ke workshop, atau sapa kami lewat kanal yang paling nyaman buat kamu.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Featured Navy Workshop Card */}
          <div className="lg:col-span-5 bg-[#162768] rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-sm">
            <div>
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-8">
                <GoogleMapsPinIcon />
              </div>

              <h3 className="text-2xl sm:text-[26px] font-bold text-white leading-snug mb-4">
                Cetak DTF, Sablon, Sublim &amp; Konveksi
              </h3>

              <p className="text-sm sm:text-[15px] text-blue-100/90 leading-relaxed mb-8">
                {siteConfig.address}
              </p>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#162768] font-bold text-sm px-6 py-3 rounded-xl shadow-xs transition-colors self-start group"
            >
              <span>Buka Google Maps</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Right Social & Contact Channel List */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="border-t border-b border-gray-200 divide-y divide-gray-200">
              {channels.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-4 sm:py-5 px-2 hover:bg-slate-50/80 transition-colors group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-9 h-9 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                      {channel.icon}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm sm:text-[15px] leading-tight">
                        {channel.name}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5 truncate">
                        {channel.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-slate-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
