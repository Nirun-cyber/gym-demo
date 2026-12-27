import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface TrialSectionProps {
  onSubmitTrial: (data: {
    name: string;
    goal: string;
    preferredTime: string;
  }) => void;
}

export const TrialSection: React.FC<TrialSectionProps> = ({ onSubmitTrial }) => {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState(siteConfig.trial.goals[0]);
  const [preferredTime, setPreferredTime] = useState(siteConfig.trial.trainingTimes[0]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 2) {
      setError('Please enter your name so the team can greet you.');
      return;
    }
    setError(null);
    onSubmitTrial({ name: trimmed, goal, preferredTime });
  };

  return (
    <section
      id="trial"
      aria-labelledby="trial-heading"
      className="relative overflow-hidden bg-[#090909] py-14 sm:py-20 lg:py-32"
    >
      {/* Full-width background photograph of athlete resting between sets */}
      <div className="pointer-events-none absolute inset-0">
        <picture className="block h-full w-full">
          <source
            srcSet={`${siteConfig.trial.imageBase}.avif`}
            type="image/avif"
          />
          <source
            srcSet={`${siteConfig.trial.imageBase}-1080.webp 1080w, ${siteConfig.trial.imageBase}.webp 1920w`}
            sizes="100vw"
            type="image/webp"
          />
          <img
            src={`${siteConfig.trial.imageBase}.webp`}
            alt={siteConfig.trial.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[42%_20%] md:object-[46%_20%]"
          />
        </picture>

        {/* Desktop directional overlay keeping athlete vivid between headline and form */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(9,9,9,0.88) 0%, rgba(9,9,9,0.68) 28%, rgba(9,9,9,0.38) 46%, rgba(9,9,9,0.82) 70%, rgba(9,9,9,0.95) 100%)',
          }}
        />
        {/* Mobile crisp uniform veil so headline + copy stay effortlessly legible */}
        <div
          aria-hidden="true"
          className="absolute inset-0 md:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,9,0.84) 0%, rgba(9,9,9,0.74) 42%, rgba(9,9,9,0.92) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 sm:gap-12 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left editorial callout */}
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-bold tracking-[0.22em] text-[#CAFF33] uppercase">
            <span className="h-[2px] w-6 bg-[#CAFF33]" aria-hidden="true" />
            <span>{siteConfig.trial.eyebrow}</span>
          </p>

          <h2
            id="trial-heading"
            className="mt-4 max-w-[580px] text-[clamp(2.45rem,11vw,3.6rem)] leading-[0.94] text-[#F5F5F5] lg:text-[clamp(3.15rem,6.4vw,5.75rem)] lg:leading-[0.92]"
          >
            {siteConfig.trial.heading}
          </h2>

          <p className="mt-5 max-w-[460px] text-[0.98rem] leading-[1.68] text-[#D4D4D4]">
            {siteConfig.trial.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold tracking-[0.1em] text-[#A1A1A1] uppercase">
            <span>{siteConfig.contact.hoursDetail}</span>
            <span className="hidden h-1 w-1 bg-[#CAFF33] sm:inline-block" aria-hidden="true" />
            <span>{siteConfig.brand.locationLabel}</span>
          </div>
        </div>

        {/* Right compact enquiry form */}
        <div className="lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="border border-[#2A2A2A] bg-[#0F0F0F]/94 p-5 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#222222] pb-4">
              <h3 className="text-[1.45rem] leading-none text-[#F5F5F5]">
                Free Trial Enquiry
              </h3>
              <MessageCircle className="h-4.5 w-4.5 text-[#CAFF33]" />
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="trial-name"
                  className="mb-1.5 block text-[0.72rem] font-bold tracking-[0.14em] text-[#C8C8C8] uppercase"
                >
                  Name
                </label>
                <input
                  id="trial-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Your full name"
                  className="min-h-[48px] w-full border border-[#2E2E2E] bg-[#090909] px-4 py-3 text-base text-[#F5F5F5] placeholder-[#6E6E6E] transition-colors focus:border-[#CAFF33] focus:outline-none xl:text-sm"
                />
                {error && (
                  <p role="alert" className="mt-1.5 text-xs text-[#CAFF33]">
                    {error}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="trial-goal"
                  className="mb-1.5 block text-[0.72rem] font-bold tracking-[0.14em] text-[#C8C8C8] uppercase"
                >
                  Fitness Goal
                </label>
                <select
                  id="trial-goal"
                  name="goal"
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="min-h-[48px] w-full border border-[#2E2E2E] bg-[#090909] px-4 py-3 text-base text-[#F5F5F5] transition-colors focus:border-[#CAFF33] focus:outline-none xl:text-sm"
                >
                  {siteConfig.trial.goals.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="trial-time"
                  className="mb-1.5 block text-[0.72rem] font-bold tracking-[0.14em] text-[#C8C8C8] uppercase"
                >
                  Preferred Training Time
                </label>
                <select
                  id="trial-time"
                  name="preferredTime"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="min-h-[48px] w-full border border-[#2E2E2E] bg-[#090909] px-4 py-3 text-base text-[#F5F5F5] transition-colors focus:border-[#CAFF33] focus:outline-none xl:text-sm"
                >
                  {siteConfig.trial.trainingTimes.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="group mt-6 flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#CAFF33] px-6 py-4 text-[0.8rem] font-extrabold tracking-[0.11em] text-[#090909] uppercase transition-colors duration-200 hover:bg-[#D8FF63]"
            >
              <span>{siteConfig.trial.buttonLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <p className="mt-3.5 text-[0.74rem] leading-relaxed text-[#9A9A9A]">
              {siteConfig.trial.helperNote}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
