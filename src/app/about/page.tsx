import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="flex-grow w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-xl">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-lg items-center mb-xl">
        <div className="flex flex-col gap-md">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-xl md:text-headline-xl text-on-surface">
            About AppleRx LLC
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Providing top-tier, medical-grade tech repair services to the
            Loveland and Mason areas since 2013. We diagnose, we treat, we cure
            your device issues.
          </p>
          <div className="w-16 h-1 bg-primary rounded-full mt-2"></div>
        </div>
        <div className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-outline-variant bg-surface-container-lowest">
          <Image
            alt="Technician repairing"
            className="object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_yjYWzzCECzSAgPqFhUJGXuNo1w8AbMknM33Z7yr1EaGYHGwW1gIUbiyEhiyo1I87er701exZ2ias-fJ6PeF42RcF4vZKISKcJE5ZjJxcrMn9FWa7w2EkyLPw4eiPbb5WMDDA0gy-nWO7MOtjJd0WSby6vutaThRDWG5bjrkPUVZpKmX3jM47VK7EpZIOepnDOTZsMvD3Rqui0V2wXiIxIRfZ5X5dqOzLkdxGSfGfUmHJLx3o0ePMk9rcbFhRJmEqP5JBxTSMbIN4"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* Bento Grid for Story, Mission, Team */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-md">
        {/* Story Card */}
        <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-md border border-outline-variant shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col gap-sm">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined" data-icon="history">
              history
            </span>
            <h2 className="font-headline-md text-headline-md">Our Story</h2>
          </div>
          <hr className="border-t border-surface-container w-full my-1" />
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Established in 2013, AppleRx LLC emerged from a deep passion for
            restoring high-value electronics to factory-standard condition.
            Recognizing a need for reliable, transparent repair services in the
            Loveland and Mason areas, we built a facility that prioritizes
            precision and technical excellence. Over the past decade, we have
            repaired thousands of devices, establishing ourselves as a trusted
            authority in the local tech community.
          </p>
        </div>

        {/* Team Card */}
        <div className="md:col-span-4 bg-surface-container-low rounded-xl p-md border border-outline-variant shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center justify-center text-center gap-sm">
          <div className="w-20 h-20 rounded-full bg-primary-container text-primary flex items-center justify-center mb-2">
            <span
              className="material-symbols-outlined"
              data-icon="person"
              style={{ fontSize: "40px", fontVariationSettings: "'FILL' 1" }}
            >
              person
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Bek Ismoilov
          </h3>
          <span className="font-label-md text-label-md text-primary bg-primary-fixed px-3 py-1 rounded-full">
            Manager &amp; Lead Technician
          </span>
        </div>

        {/* Mission Card */}
        <div className="md:col-span-12 bg-surface-container-lowest rounded-xl p-lg border border-outline-variant shadow-[0_4px_20px_rgba(0,0,0,0.05)] mt-md flex flex-col md:flex-row items-center gap-lg">
          <div className="flex-shrink-0 w-24 h-24 rounded-full bg-surface-container-high text-primary flex items-center justify-center border-2 border-primary-fixed-dim">
            <span
              className="material-symbols-outlined"
              data-icon="verified"
              style={{ fontSize: "48px" }}
            >
              verified
            </span>
          </div>
          <div className="flex flex-col gap-xs text-center md:text-left">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Our Mission
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              To provide professional, medical-grade reliability for all your tech
              repair needs. We approach every repair with the precision of a
              surgeon and the clarity of a dedicated consultant.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
