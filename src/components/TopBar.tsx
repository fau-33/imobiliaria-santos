import { siteConfig } from "@/data/site-config";

/**
 * Top institutional bar displaying business hours, main phone number, and CRECI.
 */
export function TopBar() {
  const mainPhoneHref = `tel:+55${siteConfig.mainPhone.replace(/\D/g, "")}`;

  return (
    <div
      id="top"
      className="bg-brand-charcoal text-slate-200 text-xs sm:text-[13px] border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-slate-300">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-3.5 w-3.5 shrink-0 text-sky-400"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-13a.75.75 0 0 0-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 0 0 0-1.5h-3.25V5Z"
              clipRule="evenodd"
            />
          </svg>
          <span>{siteConfig.businessHours}</span>
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-200">
          <a
            href={mainPhoneHref}
            className="inline-flex items-center gap-1.5 font-medium hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 rounded-sm"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-3.5 w-3.5 shrink-0 text-sky-400"
            >
              <path
                fillRule="evenodd"
                d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z"
                clipRule="evenodd"
              />
            </svg>
            <span>{siteConfig.mainPhone}</span>
          </a>

          <span aria-hidden="true" className="hidden sm:inline text-white/25">
            |
          </span>

          <span className="text-slate-300 font-medium">{siteConfig.creci}</span>
        </div>
      </div>
    </div>
  );
}
