

export default function ContactPage() {
  return (
    <main className="flex-grow w-full max-w-[1200px] mx-auto px-margin-mobile md:px-gutter py-xl">
      {/* Header Section */}
      <div className="mb-lg">
        <h1 className="font-headline-xl text-headline-xl hidden md:block text-on-surface mb-sm">
          Contact AppleRx LLC
        </h1>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:hidden text-on-surface mb-sm">
          Contact AppleRx LLC
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[672px]">
          Experience factory-standard quality service. Reach out to our technical
          experts for diagnostics, support, and professional hardware solutions.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-md">
        {/* Contact Details Card */}
        <div className="md:col-span-8 bg-surface-container-low border border-outline-variant rounded-xl p-md transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:-translate-y-[2px]">
          <h2 className="font-headline-md text-headline-md text-on-surface mb-md">
            Direct Lines
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-primary mt-1">
                call
              </span>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">
                  Phone
                </p>
                <p className="font-body-md text-body-md text-on-surface font-medium">
                  +1 513 900 9099
                </p>
              </div>
            </div>
            <div className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-primary mt-1">
                smartphone
              </span>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">
                  Mobile
                </p>
                <p className="font-body-md text-body-md text-on-surface font-medium">
                  513 739 6688
                </p>
              </div>
            </div>
            <div className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-primary mt-1">
                mail
              </span>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">
                  Email
                </p>
                <p className="font-body-md text-body-md text-on-surface font-medium">
                  apple_rx@yahoo.com
                </p>
              </div>
            </div>
            <div className="flex items-start gap-sm">
              <span className="material-symbols-outlined text-primary mt-1">
                language
              </span>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider mb-xs">
                  Website
                </p>
                <a
                  className="font-body-md text-body-md text-primary hover:text-surface-tint transition-colors"
                  href="https://applerx.us"
                >
                  https://applerx.us
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Operating Hours Card */}
        <div className="md:col-span-4 bg-surface-container-low border border-outline-variant rounded-xl p-md transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:-translate-y-[2px]">
          <div className="flex items-center gap-xs mb-md">
            <span className="material-symbols-outlined text-on-surface">
              schedule
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Hours
            </h2>
          </div>
          <div className="flex flex-col gap-sm">
            <div className="flex justify-between items-center border-b border-surface-variant pb-sm">
              <span className="font-body-md text-body-md text-on-surface-variant">
                Mon - Fri
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                10:00 AM - 6:00 PM
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-surface-variant pb-sm">
              <span className="font-body-md text-body-md text-on-surface-variant">
                Saturday
              </span>
              <span className="font-label-md text-label-md text-on-surface">
                11:00 AM - 6:00 PM
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-body-md text-body-md text-on-surface-variant">
                Sunday
              </span>
              <span className="font-label-md text-label-md text-error font-medium">
                Closed
              </span>
            </div>
          </div>
        </div>

        {/* Social Media / Connect Card */}
        <div className="md:col-span-12 bg-primary rounded-xl p-md flex flex-col md:flex-row items-center justify-between shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="mb-sm md:mb-0">
            <h3 className="font-headline-md text-headline-md text-on-primary">
              Connect with us on Facebook
            </h3>
            <p className="font-body-md text-body-md text-on-primary-container mt-xs">
              Stay updated with our latest repairs, tips, and service announcements.
            </p>
          </div>
          <a
            className="font-label-md text-label-md bg-surface text-primary px-lg py-sm rounded-full flex items-center gap-xs hover:bg-surface-variant transition-colors"
            href="https://www.facebook.com/applerxservices/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              thumb_up
            </span>
            Follow AppleRx
          </a>
        </div>
      </div>
    </main>
  );
}
