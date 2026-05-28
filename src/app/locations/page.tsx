import Image from "next/image";
import Link from "next/link";

export default function LocationsPage() {
  return (
    <main className="flex-grow w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-lg md:py-xl flex flex-col gap-lg">
      {/* Header Section */}
      <section className="text-center max-w-[672px] mx-auto flex flex-col gap-sm">
        <h1 className="font-headline-xl text-headline-xl md:text-headline-xl text-on-background">
          Where to Find Us
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Expert repairs and professional service located conveniently in
          Loveland, Ohio. We serve the surrounding communities with
          factory-standard precision.
        </p>
      </section>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-md">
        {/* Map Card (Large) */}
        <div className="md:col-span-8 bg-surface-container-lowest rounded-xl border border-surface-variant overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-shadow">
          <div className="h-64 md:h-full bg-surface-container relative w-full overflow-hidden">
            <Image
              alt="Map of Loveland location"
              className="object-cover opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkF-P_j2DE9HZynsz6v-Lt_ACcTPHd4Y9ogfV7hPFoDzAhDFtVGFUP1-8YU4E9OBm06oLaehQ1kOpR4M25JcWbUBc_qbgrBic1suSEo2zryCCZ8p9QWPoLyh5VvbToLvVU1qiPCmhsjFX2oFtpTAnZ5stITlJ8nOy_6eI5Jo4lxEDpZoHKrlONGJoqjG-dfaUp1BbBzz6LHC2ah4SpdW0eIxNpeMi295P6DTTh1eKxP7-klJRkXSpnMLoxcNWhDWxcLTbDJ7CsgO5s"
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            <div className="absolute bottom-md left-md bg-surface-container-lowest/90 backdrop-blur-sm p-sm rounded-lg border border-surface-variant flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary icon-fill text-[20px]">
                location_on
              </span>
              <span className="font-label-sm text-label-sm text-on-surface">
                Loveland HQ
              </span>
            </div>
          </div>
        </div>

        {/* Address & Hours Card */}
        <div className="md:col-span-4 bg-surface-container-lowest rounded-xl border border-surface-variant p-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col gap-md">
          <div className="flex items-center gap-sm pb-sm border-b border-surface-variant">
            <span className="material-symbols-outlined text-primary text-[24px]">
              storefront
            </span>
            <h2 className="font-headline-md text-headline-md text-on-background">
              Headquarters
            </h2>
          </div>
          <div className="flex flex-col gap-xs">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-widest">
              Physical Address
            </span>
            <p className="font-body-md text-body-md text-on-surface max-w-[512px]">
              3253 W State Route 22-3,<br />
              Loveland, OHIO 45140,<br />
              USA
            </p>
          </div>
          <div className="mt-auto pt-md">
            <button className="w-full bg-surface-container text-on-surface px-md py-sm rounded border border-surface-variant font-label-md text-label-md hover:bg-surface-variant transition-colors flex items-center justify-center gap-xs">
              <span className="material-symbols-outlined text-[18px]">
                directions
              </span>
              Get Directions
            </button>
          </div>
        </div>

        {/* Service Areas Card */}
        <div className="md:col-span-7 bg-surface-container-lowest rounded-xl border border-surface-variant p-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col gap-md">
          <div className="flex items-center gap-sm pb-sm border-b border-surface-variant">
            <span className="material-symbols-outlined text-primary text-[24px]">
              map
            </span>
            <h2 className="font-headline-md text-headline-md text-on-background">
              Service Areas
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant mb-xs">
            We proudly provide dedicated technical support to the following regions:
          </p>
          <div className="flex flex-wrap gap-sm">
            <span className="bg-surface-container px-sm py-xs rounded-full font-label-md text-label-md text-on-surface border border-surface-variant">
              Mason
            </span>
            <span className="bg-surface-container px-sm py-xs rounded-full font-label-md text-label-md text-on-surface border border-surface-variant">
              Loveland
            </span>
            <span className="bg-surface-container px-sm py-xs rounded-full font-label-md text-label-md text-on-surface border border-surface-variant">
              Blue Ash
            </span>
            <span className="bg-surface-container px-sm py-xs rounded-full font-label-md text-label-md text-on-surface border border-surface-variant">
              Maineville
            </span>
            <span className="bg-surface-container px-sm py-xs rounded-full font-label-md text-label-md text-on-surface border border-surface-variant">
              Hamilton
            </span>
            <span className="bg-surface-container px-sm py-xs rounded-full font-label-md text-label-md text-on-surface border border-surface-variant">
              Warren
            </span>
          </div>
        </div>

        {/* Accepted Payments Card */}
        <div className="md:col-span-5 bg-surface-container-lowest rounded-xl border border-surface-variant p-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col gap-md">
          <div className="flex items-center gap-sm pb-sm border-b border-surface-variant">
            <span className="material-symbols-outlined text-primary text-[24px]">
              payments
            </span>
            <h2 className="font-headline-md text-headline-md text-on-background">
              Accepted Payments
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-sm">
            <div className="flex items-center gap-xs text-on-surface">
              <span className="material-symbols-outlined text-[16px] text-outline">
                credit_card
              </span>
              <span className="font-label-md text-label-md">Visa</span>
            </div>
            <div className="flex items-center gap-xs text-on-surface">
              <span className="material-symbols-outlined text-[16px] text-outline">
                credit_card
              </span>
              <span className="font-label-md text-label-md">Mastercard</span>
            </div>
            <div className="flex items-center gap-xs text-on-surface">
              <span className="material-symbols-outlined text-[16px] text-outline">
                credit_card
              </span>
              <span className="font-label-md text-label-md">Amex</span>
            </div>
            <div className="flex items-center gap-xs text-on-surface">
              <span className="material-symbols-outlined text-[16px] text-outline">
                credit_card
              </span>
              <span className="font-label-md text-label-md">Discover</span>
            </div>
            <div className="flex items-center gap-xs text-on-surface">
              <span className="material-symbols-outlined text-[16px] text-outline">
                contactless
              </span>
              <span className="font-label-md text-label-md">Apple Pay</span>
            </div>
            <div className="flex items-center gap-xs text-on-surface">
              <span className="material-symbols-outlined text-[16px] text-outline">
                payments
              </span>
              <span className="font-label-md text-label-md">Cash</span>
            </div>
            <div className="flex items-center gap-xs text-on-surface col-span-2 border-t border-surface-variant pt-xs mt-xs">
              <span className="material-symbols-outlined text-[16px] text-outline">
                account_balance_wallet
              </span>
              <span className="font-label-md text-label-md">Check</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA Section */}
      <section className="mt-lg bg-surface-container-low rounded-xl border border-surface-variant p-lg text-center flex flex-col items-center gap-md shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
        <span className="material-symbols-outlined text-[48px] text-primary icon-fill">
          support_agent
        </span>
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background">
          Need Immediate Technical Assistance?
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-[512px]">
          Our certified technicians are ready to diagnose and repair your devices.
          Contact us to schedule an appointment or request a quote.
        </p>
        <Link
          href="/contact"
          className="bg-tertiary-container text-on-primary px-lg py-sm rounded font-label-md text-label-md font-medium hover:bg-tertiary transition-colors mt-sm inline-block"
        >
          Contact Support
        </Link>
      </section>
    </main>
  );
}
