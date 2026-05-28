import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <section className="bg-primary text-on-primary py-sm px-margin-mobile md:px-gutter flex justify-center items-center gap-sm">
        <span className="material-symbols-outlined icon-fill text-label-md">
          call
        </span>
        <span className="font-label-md text-label-md font-semibold">
          Call us today: +15139009099
        </span>
      </section>
      <section className="w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
          <div className="flex flex-col gap-lg">
            <div className="flex flex-col gap-sm">
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-xl md:text-headline-xl text-on-surface">
                Expert Apple &amp; PC Repair Services in Loveland.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[512px]">
                Professional tech solutions since 2013. We specialize in iPhone,
                Mac, and PC repairs.
              </p>
            </div>
            <div className="flex gap-md">
              <Link href="/contact" className="bg-tertiary-container text-on-tertiary px-lg py-sm rounded-full font-label-md text-label-md hover:opacity-90 transition-opacity">
                Book Repair
              </Link>
              <Link href="/services" className="border border-primary text-primary px-lg py-sm rounded-full font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors">
                View Services
              </Link>
            </div>
          </div>
          <div className="w-full h-[400px] lg:h-[500px] rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant bg-surface-container relative">
            <Image
              alt="Technician working on a logic board"
              className="object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_yjYWzzCECzSAgPqFhUJGXuNo1w8AbMknM33Z7yr1EaGYHGwW1gIUbiyEhiyo1I87er701exZ2ias-fJ6PeF42RcF4vZKISKcJE5ZjJxcrMn9FWa7w2EkyLPw4eiPbb5WMDDA0gy-nWO7MOtjJd0WSby6vutaThRDWG5bjrkPUVZpKmX3jM47VK7EpZIOepnDOTZsMvD3Rqui0V2wXiIxIRfZ5X5dqOzLkdxGSfGfUmHJLx3o0ePMk9rcbFhRJmEqP5JBxTSMbIN4"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
      <section className="bg-surface-container-low py-xl border-y border-outline-variant">
        <div className="w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter flex flex-col gap-lg">
          <div className="flex flex-col gap-xs items-center text-center">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Our Expertise
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Comprehensive repair and sales solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-surface-container-lowest rounded-xl p-md border border-outline-variant shadow-sm hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-shadow duration-300 flex flex-col gap-md">
              <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined icon-fill">
                  laptop_mac
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-label-md text-label-md font-bold text-on-surface">
                  Apple Mac&apos;s Sales
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Premium refurbished MacBooks and iMacs, thoroughly tested and
                  certified.
                </p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-md border border-outline-variant shadow-sm hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-shadow duration-300 flex flex-col gap-md">
              <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined icon-fill">
                  smartphone
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-label-md text-label-md font-bold text-on-surface">
                  iPhone Repair
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Screen replacements, battery swaps, and logic board diagnostics.
                </p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-xl p-md border border-outline-variant shadow-sm hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-shadow duration-300 flex flex-col gap-md">
              <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined icon-fill">
                  computer
                </span>
              </div>
              <div className="flex flex-col gap-xs">
                <h3 className="font-label-md text-label-md font-bold text-on-surface">
                  PC Repair
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Hardware upgrades, virus removal, and custom PC builds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-xl">
        <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-lg flex flex-col md:flex-row gap-xl items-center justify-between overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container opacity-20 blur-3xl rounded-full -mr-32 -mt-32 pointer-events-none"></div>
          <div className="flex flex-col gap-md z-10 w-full md:w-1/2">
            <h2 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-md md:text-headline-md text-on-surface">
              Why Choose AppleRx?
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              We combine technical precision with transparent service to get your
              devices back to perfect working order.
            </p>
          </div>
          <div className="w-full md:w-1/2 flex flex-col gap-0 z-10">
            <div className="flex items-center gap-md py-sm border-b border-surface-container-highest">
              <span className="material-symbols-outlined text-primary">
                verified
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                Experienced Technicians
              </span>
            </div>
            <div className="flex items-center gap-md py-sm border-b border-surface-container-highest">
              <span className="material-symbols-outlined text-primary">
                location_on
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                Serving Mason, Blue Ash, and surrounding areas
              </span>
            </div>
            <div className="flex items-center gap-md py-sm">
              <span className="material-symbols-outlined text-primary">
                history
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                Established 2013
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
