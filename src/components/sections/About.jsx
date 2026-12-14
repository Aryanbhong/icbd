

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

import {
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Images,
  Landmark,
  Pause,
  Play,
  Quote,
  Sprout,
} from 'lucide-react';

import { SectionHeading } from '../ui/SectionHeading';



const campusImages = [
  '/images/image-1.jpg',
  '/images/image-2.jpg',
  '/images/image-3.jpg',
  '/images/image-4.jpg',
  '/images/image5.jpg',
  '/images/image-6.jpg',
  '/images/image-7.jpg',
  '/images/image-8.jpg',
  '/images/image--9.jpg',
  '/images/image-10.jpg',
  '/images/image-11.jpg',
];


const bullets = [
  '2nd & 3rd April 2027',
  'Six interdisciplinary conference tracks',
  'A global platform for research, innovation and collaboration',
];

const director = {
  name: "Dr. Madhavi Dhole",
  designation: 'Director, SIESCOMS',
  photo: '/committee/Dr. Madhavi Dhole.jpg',
  message: `It is my pleasure to welcome all participants to the International Research Conference 2027 at SIESCOMS.

The theme, "Beyond Digital: Building Adaptive, Intelligent and Sustainable Organizations," reflects the need to embrace innovation, adaptability and sustainability in today's evolving world.

I hope this conference encourages meaningful discussions, knowledge sharing and valuable collaborations between academia and industry.

I wish all participants a rewarding and enriching experience.`,
};


const storyCards = [
  {
    title: 'A Legacy of Excellence',
    icon: Landmark,
    text: 'Rooted in a rich legacy of academic excellence and social commitment, the South Indian Education Society (SIES), established in 1932, has consistently upheld the transformative power of education. Since its inception in 1995, SIES College of Management Studies (SIESCOMS), Navi Mumbai, has been committed to nurturing responsible leaders, advancing scholarly inquiry, and contributing meaningfully to society through high-quality research, innovation and knowledge dissemination.',
  },
  {
    title: 'Beyond Digital: Our Conference',
    icon: Globe2,
    text: 'SIESCOMS is organizing the International Research Conference on "Beyond Digital: Building Adaptive, Intelligent and Sustainable Organizations" on 2nd and 3rd April 2027. The conference will bring together researchers, academicians, policymakers and industry professionals to examine how organizations can move beyond digital adoption towards intelligent decision-making, organizational adaptability and sustainable value creation. It will provide a platform to present research, exchange ideas and build meaningful academic and industry collaborations.',
  },
  {
    title: 'Building Adaptive, Intelligent and Sustainable Organizations',
    icon: Sprout,
    text: 'Organizations today must respond to rapid technological change, evolving customer expectations, shifting financial and global conditions, and growing sustainability priorities. The conference will explore these challenges through five interdisciplinary tracks covering finance, marketing, strategic human capital transformation, strategic management, and information technology and computing. It aims to encourage practical insights and research-led approaches that strengthen organizational resilience, responsible innovation and long-term sustainability.',
  },
];


function CampusSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % campusImages.length);
  };

  const previousSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + campusImages.length) % campusImages.length
    );
  };

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(nextSlide, 5000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <div className="group relative w-full">

      {/* Outer Decorative Glow */}
      <div
        className="absolute -inset-3 rounded-[2rem]
          bg-gradient-to-br from-[#E5A82B]/30
          via-[#1F3589]/10 to-[#E5A82B]/20
          opacity-70 blur-xl transition-opacity
          duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* Main Slideshow Container */}
      <div
        className="relative isolate w-full
          h-[320px] sm:h-[400px] lg:h-[480px]
          overflow-hidden rounded-3xl
          border border-white/50
          bg-transparent
          shadow-[0_25px_70px_rgba(31,53,137,0.2)]"
      >

        {/* Full-size Image Layer */}
        <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={campusImages[activeIndex]}
              src={campusImages[activeIndex]}
              alt={`SIESCOMS campus view ${activeIndex + 1}`}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="absolute inset-0 block h-full w-full"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </AnimatePresence>
        </div>

        {/* Top Label */}
        <div className="absolute left-5 top-5 z-20">
          <div
            className="flex items-center gap-2
              rounded-full border border-white/20
              bg-white/15 px-4 py-2
              text-xs font-semibold text-white
              shadow-lg backdrop-blur-xl"
          >
            <Images size={14} className="text-[#F8D878]" />
            Past Conference
          </div>
        </div>

        {/* Slide Counter */}
        <div
          className="absolute right-5 top-5 z-20
            rounded-full border border-white/20
            bg-black/20 px-3 py-2
            text-xs font-semibold text-white
            backdrop-blur-xl"
        >
          {String(activeIndex + 1).padStart(2, '0')}
          <span className="mx-1 text-white/50">/</span>
          {String(campusImages.length).padStart(2, '0')}
        </div>

        {/* Previous Button */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous campus image"
          className="absolute left-4 top-1/2 z-30
            flex h-11 w-11 -translate-y-1/2
            items-center justify-center rounded-full
            border border-white/20 bg-white/15
            text-white backdrop-blur-xl
            transition-all duration-300
            hover:scale-110 hover:bg-white/30"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next campus image"
          className="absolute right-4 top-1/2 z-30
            flex h-11 w-11 -translate-y-1/2
            items-center justify-center rounded-full
            border border-white/20 bg-white/15
            text-white backdrop-blur-xl
            transition-all duration-300
            hover:scale-110 hover:bg-white/30"
        >
          <ChevronRight size={22} />
        </button>

        {/* Play / Pause */}
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
          className="absolute bottom-5 right-5 z-30
            flex h-10 w-10 items-center justify-center
            rounded-full border border-white/20
            bg-white/15 text-white backdrop-blur-xl
            transition-all duration-300
            hover:bg-white/30"
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  );
}


function AboutInstitution() {
  const patrons = [
    {
      name: 'Dr. V. Shankar',
      designation: 'President',
      photo: '/committee/drshankar.jpg',
    },
    {
      name: 'Shri N.S. Sundar Rajan',
      designation: 'Vice President',
      photo: '/committee/sunder.jpg',
    },
    {
      name: 'Dr. Ramnath Subramaniam',
      designation: 'Hon. Secretary',
      photo: '/committee/Dr.Ramnath Subramaniam2.jpg',
    },
    {
      name: 'Shri. L. Krishnan',
      designation: 'Hon. Treasurer',
      photo: '/committee/l_krishnan.jpg',
    },
  ];

  return (
    <section
      className="relative isolate overflow-hidden
        px-5 py-14 text-white
        sm:px-8 lg:px-10 lg:py-20"
    >

      {/* Full Background Image */}
      <img
        src="/images/SP1_8641.jpg"
        alt="SIES College of Management Studies campus"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 -z-10
          bg-gradient-to-r
          from-[#101B40]/95
          via-[#17285A]/85
          to-[#1F3589]/65"
      />

      <div className="mx-auto max-w-7xl">
        <div
          className="grid grid-cols-1 items-center
            gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16"
        >

          {/* College Introduction - Left Side */}
          <div>
            <p
              className="mb-4 text-xs font-bold
                uppercase tracking-[0.22em] text-[#F5C64D]"
            >
              About the College
            </p>

            <h2
              className="max-w-2xl font-serif
                text-3xl font-bold leading-tight
                sm:text-4xl lg:text-5xl"
            >
              SIES College of Management Studies
            </h2>

            <div
              className="mb-6 mt-5 h-1 w-20
                rounded-full bg-[#E5A82B]"
            />

            <p className="max-w-2xl text-sm leading-7 text-white/95 sm:text-base">
              Established in 1995, SIES College of Management Studies
              (SIESCOMS) envisages providing quality management education
              to aspiring professionals and nurturing dynamic future
              managers for the 21st century.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              Rooted in the rich tradition of the South Indian Education
              Society (SIES), one of the oldest and value-based educational
              trusts with institutions across Mumbai and Navi Mumbai,
              SIESCOMS carries forward a legacy of educational excellence.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              Located on a sprawling campus at Nerul, the academic hub of
              Navi Mumbai, SIESCOMS offers excellent physical infrastructure
              and an academic ambience befitting a modern business school.
            </p>
          </div>

          {/* Patrons - Right Side */}
          <div
            className="border-t border-white/25 pt-7
              lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
          >

            {/* Single Heading */}
            <div className="mb-7 text-center">
              <h3
                className="font-serif text-2xl font-bold
                  tracking-wide text-[#F5C64D] sm:text-3xl"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                Patrons
              </h3>

              <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#E5A82B]" />
            </div>

            {/* Patron Profiles */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 sm:gap-y-9">
              {patrons.map((patron) => (
                <div
                  key={patron.name}
                  className="group flex flex-col items-center text-center"
                >
                  {/* Patron Image */}
                  <div
                    className="mb-3 h-24 w-24 overflow-hidden
                      rounded-full border-[3px] border-[#E5A82B]
                      bg-white/10 shadow-lg
                      transition-transform duration-300
                      group-hover:scale-105
                      sm:h-28 sm:w-28"
                  >
                    <img
                      src={patron.photo}
                      alt={patron.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.visibility = 'hidden';
                      }}
                    />
                  </div>

                  {/* Name */}
                  <h4
                    className="max-w-[180px] text-sm font-bold
                      leading-snug text-white sm:text-base"
                  >
                    {patron.name}
                  </h4>

                  {/* Designation */}
                  <p
                    className="mt-1 text-xs font-medium
                      leading-relaxed text-[#F5C64D] sm:text-sm"
                  >
                    {patron.designation}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}


function DirectorMessage() {
  return (
    <section
      id="directors-message"
      className="bg-white px-5 py-10 sm:px-8 lg:py-12"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">

        <p
          className="mb-4 text-xs font-bold
            uppercase tracking-[0.2em] text-[#A47720]"
        >
          Director's Message
        </p>

        <img
          src={director.photo}
          alt={director.name}
          className="mb-4 h-24 w-24 rounded-full
            border-[3px] border-[#E5A82B]
            bg-[#1F3589] object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />

        <Quote size={23} className="mb-2 text-[#E5A82B]" />

        <div className="max-w-2xl space-y-3 font-serif text-sm italic leading-relaxed text-[#1F3589] sm:text-base">
          {director.message
            .trim()
            .split('\n\n')
            .map((paragraph, index) => (
              <p key={index}>{paragraph.trim()}</p>
            ))}
        </div>

        <div className="mt-4">
          <h3 className="font-bold text-[#1F3589]">
            {director.name}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {director.designation}
          </p>
        </div>

      </div>
    </section>
  );
}



function StoryCard({ card, index }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = card.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex flex-col
        overflow-hidden rounded-2xl
        border border-[#1F3589]/[0.08]
        bg-[#F2F3F8]
        shadow-[0_12px_45px_rgba(31,53,137,0.06)]
        transition-all duration-500
        hover:-translate-y-1
        hover:border-[#E5A82B]/40
        hover:shadow-[0_25px_55px_rgba(31,53,137,0.10)]"
    >

      {/* Top Gradient Hairline */}
      <div
        className="absolute inset-x-0 top-0 h-1.5
          bg-gradient-to-r from-[#1F3589]
          via-[#E5A82B] to-[#1F3589]
          opacity-0 transition-opacity duration-500
          group-hover:opacity-100"
        aria-hidden="true"
      />

      <div
        className="relative z-10 flex h-full
          flex-col gap-5 p-6 sm:p-7
          md:flex-row md:items-start md:gap-8 lg:p-8"
      >

        {/* Icon */}
        <div className="flex shrink-0 items-center justify-center">
          <div
            className="flex h-14 w-14 items-center
              justify-center rounded-2xl
              bg-gradient-to-br from-[#1F3589] to-[#344F9B]
              text-[#F8D878] shadow-lg
              transition-all duration-500
              group-hover:rotate-6 group-hover:scale-110"
          >
            <Icon size={25} strokeWidth={1.7} />
          </div>
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <h3
            className="font-serif text-xl font-bold
              tracking-tight text-[#1F3589] sm:text-2xl"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {card.title}
          </h3>

          {/* Gold Accent */}
          <div
            className="mb-4 mt-3 h-1 w-14
              rounded-full bg-gradient-to-r
              from-[#E5A82B] to-[#F4D58A]
              transition-all duration-500
              group-hover:w-20"
            aria-hidden="true"
          />

          {/* Description */}
          <div className="relative flex-1">
            <div
              className="overflow-hidden
                transition-[max-height] duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ maxHeight: expanded ? 800 : 110 }}
            >
              <p
                className="text-sm leading-7
                  text-[#646B7A] sm:text-[15px] sm:leading-8"
              >
                {card.text}
              </p>
            </div>

            {/* Fade-out */}
            {!expanded && (
              <div
                className="pointer-events-none absolute
                  inset-x-0 bottom-0 h-16
                  bg-gradient-to-t
                  from-[#F2F3F8] to-transparent"
                aria-hidden="true"
              />
            )}

            {/* Read More */}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="relative mt-3 inline-flex
                items-center gap-1.5 text-sm
                font-semibold text-[#1F3589]
                transition-colors duration-300
                hover:text-[#C18B18]"
            >
              {expanded ? 'Show less' : 'Read more'}

              <ChevronDown
                size={16}
                className={`transition-transform duration-300
                  ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}


export function About() {
  return (
    <section id="about" className="bg-white">

      {/* 1. ABOUT THE COLLEGE */}
      <AboutInstitution />

      {/* 2. DIRECTOR'S MESSAGE */}
      <DirectorMessage />

      {/* 3. CONFERENCE AT A GLANCE */}
      <section
        id="conference-at-a-glance"
        className="bg-[#F2F3F8]
          px-5 py-12 sm:px-8
          lg:px-10 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">

          {/* Main Heading */}
          <div className="mb-9">
            <SectionHeading title="Conference at a Glance" />
          </div>

          <div
            className="grid grid-cols-1
              items-start gap-10
              lg:grid-cols-2 lg:gap-12"
          >

            {/* Gallery Left */}
            <div className="w-full">
              <CampusSlideshow />
            </div>

            {/* Conference Details Right */}
            <div className="flex flex-col justify-center gap-5">

              <p
                className="text-xs font-bold
                  uppercase tracking-[0.2em] text-[#A47720]"
              >
                International Research Conference 2027
              </p>

              <h2
                className="font-serif text-3xl
                  font-bold leading-tight
                  text-[#1F3589] sm:text-4xl"
              >
                Beyond Digital: Building Adaptive, Intelligent and
                Sustainable Organizations
              </h2>

              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                SIES College of Management Studies, Navi Mumbai,
                brings together researchers, academicians, policymakers
                and industry professionals to explore how organizations
                can move beyond digital adoption through intelligent
                technologies, adaptive strategies and sustainable
                practices.
              </p>

              {/* Conference Highlights */}
              <div className="mt-2 flex flex-col gap-4">
                {bullets.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#C18B18]"
                    />

                    <span className="text-sm leading-6 text-slate-600 sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 4. STORY CARDS */}
      <section
        id="conference-stories"
        className="bg-[#F2F3F8]
          px-5 pb-12 pt-2
          sm:px-8 lg:px-10 lg:pb-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5">
            {storyCards.map((card, index) => (
              <StoryCard
                key={card.title}
                card={card}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

    </section>
  );
}

export default About;
