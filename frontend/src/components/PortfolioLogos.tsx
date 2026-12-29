import { portfolioLogoRows } from '../data/portfolioLogos';

type Props = {
  className?: string;
};

/**
 * Menampilkan 22 logo klien secara full-color di atas kanvas putih bersih,
 * tersusun dalam baris seimbang seperti referensi portofolio.
 */
export default function PortfolioLogos({ className = '' }: Props) {
  return (
    <div
      className={`bg-white px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 space-y-7 sm:space-y-9 lg:space-y-10 ${className}`}
    >
      {portfolioLogoRows.map((row, rowIndex) => (
        <ul
          key={rowIndex}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 sm:gap-x-9 sm:gap-y-6 lg:gap-x-11 lg:flex-nowrap"
        >
          {row.map((logo) => (
            <li
              key={logo.name}
              title={logo.name}
              className="flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105"
            >
              <img
                src={logo.image}
                alt={logo.alt}
                loading="lazy"
                decoding="async"
                className={`${logo.heightClass} w-auto max-w-[140px] sm:max-w-[170px] lg:max-w-[190px] object-contain mix-blend-multiply select-none`}
              />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
