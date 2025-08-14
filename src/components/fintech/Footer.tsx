import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="relative">
      <div className="absolute inset-0 bg-slate-800 -z-10" aria-hidden="true" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none -z-10" aria-hidden="true">
        <Image className="max-w-none" src={'/images/footer-illustration.svg'} alt="Footer illustration" />
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-12 lg:grid-cols-10 gap-8 py-8 border-t border-slate-700">
          <div className="sm:col-span-12 lg:col-span-2 lg:max-w-xs">
            <Link className="block" href="/" aria-label="Cruip">
              <svg width="30" height="30" xmlns="http://www.w3.org/2000/svg">
                <g fillRule="nonzero" fill="none">
                  <g className="fill-blue-500" transform="translate(3 3)">
                    <circle cx="5" cy="5" r="5" />
                    <circle cx="19" cy="5" r="5" />
                    <circle cx="5" cy="19" r="5" />
                    <circle cx="19" cy="19" r="5" />
                  </g>
                  <g className="fill-sky-300">
                    <circle cx="15" cy="5" r="5" />
                    <circle cx="25" cy="15" r="5" />
                    <circle cx="15" cy="25" r="5" />
                    <circle cx="5" cy="15" r="5" />
                  </g>
                </g>
              </svg>
            </Link>
          </div>
          {/* ... keep footer columns minimal for migration */}
        </div>
        <div className="pb-4 md:pb-8">
          <div className="text-xs text-slate-500">
            NexBank is a financial services provider established in the Republic of Ireland.
          </div>
        </div>
      </div>
    </footer>
  );
}
