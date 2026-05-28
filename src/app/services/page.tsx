import Image from "next/image";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="flex-grow w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-lg md:py-xl flex flex-col gap-xl">
      {/* Hero Section */}
      <section className="flex flex-col gap-md text-center max-w-[768px] mx-auto">
        <h1 className="font-headline-xl text-headline-xl text-primary">
          Our Expert Tech Services
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Precision diagnostics and repair for your most valuable devices.
          Factory-standard quality, guaranteed.
        </p>
      </section>

      {/* Services Bento Grid */}
      <section className="grid grid-cols-12 gap-md">
        {/* Apple Mac's Sales (Large Hero Card) */}
        <div className="col-span-12 md:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col md:flex-row group">
          <div className="w-full md:w-1/2 h-64 md:h-auto bg-surface-variant relative overflow-hidden">
            <Image
              alt="Apple Showcase"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkpClMjzFBJPSedOWp76O4R7SgkgtNci7Bl6sqJqbUY8Fv_IQY8GvnJLRFs_hS6CtKPj5GBiXjdFEIk-ekw3sOtvIvvIT_Hf2exYIWpvtGbpKgM1rJWaicRFvjWzeriY3mq1NOj1JktNJLLhkSjdqEiEmw1tcyKCwbOrNCQdUAElYh10VRFOd3bmKv5ERtk4-hOOzycthc-T7UxqZhroiXLsPsO3KEAX6BD4xxktg_ef7PtsiCRcQCwfSdMMNupVom25ZA9FYl4qK3"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="w-full md:w-1/2 p-md md:p-lg flex flex-col justify-center gap-sm">
            <div className="bg-primary/10 text-primary w-fit px-sm py-xs rounded-full font-label-sm text-label-sm mb-xs">
              Sales &amp; Support
            </div>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Apple Mac&apos;s Sales
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Explore our curated selection of premium Apple Mac computers. We
              offer expert guidance to find the perfect machine for your technical
              needs, backed by our comprehensive warranty and support network.
            </p>
            <Link
              className="mt-sm text-primary font-label-md text-label-md flex items-center gap-xs hover:underline"
              href="#"
            >
              View Inventory{" "}
              <span
                className="material-symbols-outlined text-[18px]"
                data-icon="arrow_forward"
              >
                arrow_forward
              </span>
            </Link>
          </div>
        </div>

        {/* iPhone Repair (Medium Card) */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col group">
          <div className="w-full h-48 bg-surface-variant relative overflow-hidden">
            <Image
              alt="iPhone Repair Technician"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhtBLCuwNa2-sXh12H4a0As5xWBiw7SF2Y1ususOAqYLIsjp09ZXt20YTVflgPonJsjqbpv6Uvc9-OiDCfMPtYzeA8WTG-NU18Z_SIv4c6aOiLYbvH3o9znTLqRyaWI3dYLKWDxB-S9Vl_0NdvRz6COGiBv_Pf3ASTezOu_AgNfmiLbE_oMA6lBEiOvckdgjcrQDADMuEABjxF-YAS-OhHSsN-2soFDFegGG6VGXpc8XvCND1Mw_-hfW4KoxZsTyq56KoYd9PiEbu-"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
          <div className="p-md flex flex-col gap-sm flex-grow">
            <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-xs">
              <span className="material-symbols-outlined text-primary" data-icon="smartphone">
                smartphone
              </span>{" "}
              iPhone Repair
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
              Micro-soldering, screen replacements, and battery diagnostics performed
              with surgical precision using OEM-grade components.
            </p>
          </div>
        </div>

        {/* PC Repair (Small Card) */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col gap-sm">
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-xs">
            <span className="material-symbols-outlined" data-icon="desktop_windows">
              desktop_windows
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface">PC Repair</h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Hardware diagnostics, component upgrades, and system optimization for
            desktop environments.
          </p>
          <div className="mt-auto pt-sm border-t border-surface-variant text-label-sm font-label-sm text-secondary">
            Diagnostic Fee Waived w/ Repair
          </div>
        </div>

        {/* Computer Repair (Small Card) */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col gap-sm">
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-xs">
            <span className="material-symbols-outlined" data-icon="memory">
              memory
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Computer Repair
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Comprehensive hardware and software troubleshooting for all major brands
            and operating systems.
          </p>
        </div>

        {/* Laptop Repair (Small Card) */}
        <div className="col-span-12 md:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col gap-sm">
          <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-xs">
            <span className="material-symbols-outlined" data-icon="laptop_mac">
              laptop_mac
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Laptop Repair
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Screen replacements, keyboard repairs, logic board micro-soldering, and
            thermal paste reapplication.
          </p>
        </div>

        {/* Apple Products Repair (Medium Card) */}
        <div className="col-span-12 md:col-span-6 bg-surface-container-lowest rounded-xl border border-outline-variant p-md shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col gap-sm relative overflow-hidden">
          <div className="absolute -right-8 -top-8 text-surface-container h-48 w-48 opacity-50 pointer-events-none">
            <span className="material-symbols-outlined text-[200px]" data-icon="devices_apple">
              devices
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface relative z-10">
            Apple Products Repair
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant relative z-10 max-w-[384px]">
            Specialized service for the entire Apple ecosystem including iPads, Apple
            Watches, and accessories. We maintain factory standards for every repair.
          </p>
          <ul className="mt-sm flex flex-col gap-xs relative z-10">
            <li className="flex items-center gap-xs font-label-sm text-label-sm text-secondary">
              <span className="material-symbols-outlined text-[16px] text-primary" data-icon="check_circle">
                check_circle
              </span>{" "}
              OEM Parts Used
            </li>
            <li className="flex items-center gap-xs font-label-sm text-label-sm text-secondary">
              <span className="material-symbols-outlined text-[16px] text-primary" data-icon="check_circle">
                check_circle
              </span>{" "}
              Certified Technicians
            </li>
          </ul>
        </div>

        {/* In-home Service (Medium Card) */}
        <div className="col-span-12 md:col-span-6 bg-primary text-on-primary rounded-xl p-md shadow-[0_4px_20px_rgba(0,78,159,0.3)] hover:shadow-[0_8px_30px_rgba(0,78,159,0.4)] transition-shadow duration-300 flex flex-col gap-sm justify-between">
          <div>
            <div className="flex items-center justify-between mb-sm">
              <h3 className="font-headline-md text-headline-md">
                In-home Computer &amp; Cellphone Repair Service
              </h3>
              <span className="material-symbols-outlined text-4xl opacity-80" data-icon="home_repair_service">
                home_repair_service
              </span>
            </div>
            <p className="font-body-md text-body-md opacity-90">
              Can&apos;t make it to the shop? Our technicians bring the repair lab to
              your doorstep for supreme convenience without compromising quality.
            </p>
          </div>
          <button className="mt-md bg-surface text-primary px-md py-sm rounded-DEFAULT font-label-md text-label-md w-fit hover:bg-surface-container transition-colors">
            Schedule Visit
          </button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-surface-container-low rounded-xl p-lg text-center flex flex-col items-center gap-md border border-outline-variant mt-lg">
        <h2 className="font-headline-lg text-headline-lg text-on-surface">
          Need a repair?
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[672px]">
          Visit us in Loveland for a professional diagnostic, or give our technical
          team a call to discuss your device issues.
        </p>
        <div className="flex flex-col sm:flex-row gap-sm mt-sm">
          <button className="bg-tertiary-container text-on-tertiary-container px-lg py-sm rounded-DEFAULT font-label-md text-label-md shadow-sm hover:opacity-90 transition-opacity">
            Visit Loveland Store
          </button>
          <button className="bg-transparent border border-primary text-primary px-lg py-sm rounded-DEFAULT font-label-md text-label-md hover:bg-primary/5 transition-colors flex items-center justify-center gap-xs">
            <span className="material-symbols-outlined" data-icon="call">
              call
            </span>{" "}
            +15139009099
          </button>
        </div>
      </section>
    </main>
  );
}
