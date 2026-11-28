import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';

const pages = ['Home', 'About Us', 'Services', 'Why Wise Foxx', 'Locations', 'Inventory', 'Contact'];
const routePages: Record<string, string> = {
  '/': 'Home',
  '/about-us': 'About Us',
  '/services': 'Services',
  '/why-wise-foxx': 'Why Wise Foxx',
  '/locations': 'Locations',
  '/inventory': 'Inventory',
  '/contact': 'Contact',
};
const pagePath = (name: string) =>
  Object.entries(routePages).find(([, pageName]) => pageName === name)?.[0] || '/';
// const slug = (name: string) => name.toLowerCase().split(' ').join('-');
const services = [
  { title: 'Office Leasing & Sale', category: 'COMMERCIAL', text: 'Workspaces that align with business ambition. Strategic office acquisitions and leasing across key business districts.' },
  { title: 'Retail & Showrooms', category: 'RETAIL', text: 'High-visibility spaces. High-potential locations. Position your business where opportunity meets footfall.' },
  { title: 'Bank Leasing', category: 'INSTITUTIONAL', text: 'Connecting banking institutions with strategically located, business-ready properties.' },
  { title: 'Land JV & Outright', category: 'LAND', text: 'Unlock the potential of land through direct acquisitions and thoughtfully structured joint ventures.' },
  { title: 'Pre-Leased Assets', category: 'INVESTMENT', text: 'Income-generating assets with indicative 7–9% ROI. Carefully evaluated for long-term investment objectives.' },
  { title: 'Finance & Asset Management', category: 'ADVISORY', text: 'A strategic perspective on real estate and finance. Asset-led thinking focused on enduring value.' },
];
const principles = [
  ['01', 'The fox mindset.', 'Smart. Fast. Strategic. We see beyond the obvious to identify the right opportunities at the right time.'],
  ['02', 'Local intelligence. Global vision.', 'On-ground understanding across India, with an international perspective through our Dubai presence.'],
  ['03', 'Trusted by business.', 'A focused approach to the needs of banks, corporates and discerning real estate investors.'],
  ['04', 'Direct access. Real advantage.', 'Direct mandates bring clarity, efficient conversations and a closer connection to the opportunity.'],
];
const locations = [
  ['Pune', 'OUR HEADQUARTERS', 'Rooted in one of India’s most dynamic business and real estate markets.', '01'],
  ['Mumbai', 'INDIA’S FINANCIAL CAPITAL', 'Connecting capital, corporates and exceptional commercial opportunities.', '02'],
  ['Dubai', 'OUR GLOBAL PERSPECTIVE', 'A presence in a world-class destination for business and investment.', '03'],
];
const inventory = [
  { title: 'Mandate Land Bank', type: 'Land', price: 'Price on enquiry', location: 'Pan India', detail: 'Outright acquisition & joint venture opportunities', number: '01' },
  { title: 'Premium Showrooms', type: 'Retail', price: '₹10 Cr onwards', location: 'Select commercial locations', detail: 'Prominent frontage. Strategic business locations.', number: '02' },
  { title: 'Grade-A Offices', type: 'Office', price: '₹10 Cr onwards', location: 'Key business districts', detail: 'Commercial spaces built around business ambition.', number: '03' },
];
const servicePhotos = [
  { src: '/images/office.jpg', title: 'Office Leasing & Sale', detail: 'Light-filled workspaces', type: 'Office' },
  { src: '/images/retail.jpg', title: 'Retail & Showrooms', detail: 'Spaces designed to be seen', type: 'Retail' },
  { src: '/images/commercial.jpg', title: 'Bank Leasing', detail: 'A presence that means business', type: 'Bank' },
  { src: '/images/land.jpg', title: 'Land JV & Outright', detail: 'Room for a bigger vision', type: 'Land' },
  { src: '/images/workspace.jpg', title: 'Pre-Leased Assets', detail: 'A working perspective on value', type: 'Investment' },
  { src: '/images/advisory.jpg', title: 'Finance & Asset Management', detail: 'Where strategy takes shape', type: 'Advisory' },
];

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <Architecture className={className} /> : <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}

function ActionLink({ href, children, compact = false }: { href: string; children: React.ReactNode; compact?: boolean }) {
  return <Link to={href} className={`group inline-flex min-h-12 max-w-full items-center gap-3 rounded-full border border-[#b6a17c]/50 bg-[#c5b08d]/5 py-1.5 pl-5 pr-1.5 text-sm text-[#f5eee3] backdrop-blur-md transition-all duration-300 hover:border-[#dac39d] hover:bg-[#c5b08d]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d2bd98] ${compact ? '' : 'md:gap-8 md:pl-7'}`}>
    <span>{children}</span><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#c5b08d] text-black transition-transform duration-300 group-hover:-rotate-45"><Arrow /></span>
  </Link>;
}

function HeroPhotos() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(value => (value + 1) % servicePhotos.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused]);
  return <>
    <div className="absolute inset-0 -z-20">
      {servicePhotos.map((photo, i) => <div key={photo.src} aria-hidden={active !== i} className={`absolute inset-0 transition-opacity duration-[1800ms] motion-reduce:transition-none ${active === i ? 'opacity-100' : 'opacity-0'}`}>
        <Photo src={photo.src} alt={photo.title} className={`h-full w-full object-cover object-center brightness-[.65] motion-safe:transition-transform motion-safe:duration-[7000ms] ${active === i ? 'scale-105' : 'scale-100'}`} />
      </div>)}
    </div>
    <div className="absolute bottom-32 right-6 z-10 flex items-center gap-1 rounded-full border border-white/20 bg-black/50 px-2 backdrop-blur-md md:bottom-28 md:right-12 lg:right-20">
      {servicePhotos.map((photo, i) => <button key={photo.src} onClick={() => setActive(i)} aria-label={`Show ${photo.title} photo`} aria-pressed={active === i} className="flex h-11 w-7 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-[#c5b08d]"><span className={`h-1 rounded-full transition-all ${active === i ? 'w-6 bg-[#d2bd98]' : 'w-2 bg-white/70'}`} /></button>)}
      <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play background slideshow' : 'Pause background slideshow'} aria-pressed={paused} className="ml-1 flex h-11 w-11 items-center justify-center rounded-full text-sm focus-visible:ring-2 focus-visible:ring-[#c5b08d]">{paused ? '▶' : 'Ⅱ'}</button>
    </div>
  </>;
}

function PropertyShowcase() {
  const [selected, setSelected] = useState(0);
  const photo = servicePhotos[selected];
  return <section aria-label="Property photo showcase" className="my-16">
    <div className="mb-9 flex flex-wrap items-end justify-between gap-5"><div><Eyebrow>A closer look</Eyebrow><h2 className="mt-5 text-3xl font-light tracking-tight md:text-5xl">See the space.<br className="md:hidden" /> <span className="font-serif italic text-[#c5b08d]">Imagine the potential.</span></h2></div><p className="max-w-xs text-sm leading-6 text-[#aaa]">An illustrative look at our service categories. Actual mandate photography available once supplied.</p></div>
    <div className="grid gap-0 overflow-hidden border border-white/15 lg:grid-cols-[1.65fr_1fr]">
      <div className="relative min-w-0 overflow-hidden"><Photo key={photo.src} src={photo.src} alt={`${photo.title} — illustrative service photography`} className="h-[300px] w-full object-cover md:h-[480px] lg:h-[570px]" /><span className="absolute left-5 top-5 rounded-full bg-black/80 px-4 py-2 text-xs tracking-widest text-white">ILLUSTRATIVE PHOTOGRAPHY</span><div className="absolute bottom-5 right-5 flex gap-2">{[-1, 1].map(direction => <button key={direction} aria-label={direction === -1 ? 'Previous property photo' : 'Next property photo'} onClick={() => setSelected((selected + direction + servicePhotos.length) % servicePhotos.length)} className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/70 transition-colors hover:bg-[#c5b08d] hover:text-black focus-visible:ring-2 focus-visible:ring-[#c5b08d]"><Arrow className={direction === -1 ? 'rotate-180' : ''} /></button>)}</div></div>
      <div className="flex min-w-0 flex-col justify-between bg-[#0e0e0d] p-6 md:p-9">
        <div aria-live="polite"><p className="text-xs tracking-[.2em] text-[#c5b08d]">0{selected + 1} / 0{servicePhotos.length} — {photo.type.toUpperCase()}</p><h3 className="mt-5 text-3xl font-light md:text-4xl">{photo.title}</h3><p className="mt-3 text-base text-[#bbb]">{photo.detail}</p><div className="mb-8 mt-7"><ActionLink href={`/contact?interest=${encodeURIComponent(photo.title)}`}>Enquire about this category</ActionLink></div></div>
        <div><p className="mb-3 text-xs tracking-widest text-[#bbb]">EXPLORE THE COLLECTION</p><div className="grid grid-cols-3 gap-2">{servicePhotos.map((item, i) => <button key={item.src} aria-label={`View ${item.title}`} aria-pressed={selected === i} onClick={() => setSelected(i)} className={`group relative h-20 overflow-hidden border-2 transition-colors focus-visible:ring-2 focus-visible:ring-white md:h-24 ${selected === i ? 'border-[#c5b08d]' : 'border-transparent hover:border-white/60'}`}><Photo src={item.src} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" /><span className="absolute bottom-0 right-0 bg-black/85 px-2 py-1 text-xs">0{i + 1}</span></button>)}</div></div>
      </div>
    </div>
  </section>;
}

function Arrow({ diagonal = false, className = '' }: { diagonal?: boolean; className?: string }) {
  return <svg aria-hidden="true" className={`h-5 w-5 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">{diagonal ? <path d="M5 19 19 5M5 5h14v14" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}</svg>;
}
function Brand() {
  return <span className="flex items-center gap-3">
    <svg aria-hidden="true" className="h-11 w-10 shrink-0 text-[#b6a17c]" viewBox="0 0 46 48" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="m3 3 20 11L43 3l-5 25-15 17L8 28 3 3Z M3 3l20 31L43 3M8 28l15 6 15-6M14 20l9 14 9-14M23 34v11" /></svg>
    <span className="flex flex-col text-left"><span className="text-[19px] font-medium tracking-[.15em] leading-tight">WISE FOXX</span><span className="mt-1 text-xs tracking-[.4em] text-[#c6bba8]">R E A L T Y</span></span>
  </span>;
}
function Architecture({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <svg role="img" aria-label="Architectural tower illustration" className={className} viewBox="0 0 800 800"><rect width="800" height="800" fill="#101010" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${230 + i * 19} 800 ${400 + i * 5} 0`} stroke="#555" fill="none" />)}</svg> : <img src="/images/architecture.png" alt="Sculptural silver towers rising into a dramatic dark sky" className={className} onError={() => setFailed(true)} />;
}
const linkStyle = 'group inline-flex min-h-12 items-center justify-between gap-6 rounded-full border border-[#6b6251] px-5 py-3 text-sm transition-all duration-300 hover:border-[#d7c3a0] hover:bg-[#c5b08d]/10 hover:text-[#d7c3a0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b6a17c]';
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[.23em] text-[#c0aa85]"><span className="h-px w-7 bg-[#a18b68]" />{children}</p>;
}
function ServiceGrid({ limit = 6 }: { limit?: number }) {
  return <div className="mt-12 grid border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-3">
    {services.slice(0, limit).map((service, i) => <a href="/contact" key={service.title} className="group min-w-0 border-b border-r border-white/15 p-7 transition-colors hover:bg-[#111] focus-visible:ring-2 focus-visible:ring-[#b6a17c] lg:p-9">
      <div className="flex items-center justify-between text-xs tracking-widest text-[#b7a17d]"><span>0{i + 1} / {service.category}</span><Arrow diagonal className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
      <div className="mt-6 overflow-hidden rounded-tr-[48px]"><Photo src={servicePhotos[i].src} alt={`${service.title} illustrative photography`} className="h-44 w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
      <h3 className="mb-4 mt-7 text-2xl font-light">{service.title}</h3><p className="text-sm leading-7 text-[#aaa]">{service.text}</p>
    </a>)}
  </div>;
}
function Home() {
  return <>
    <section className="relative isolate min-h-[710px] overflow-hidden border-b border-white/15 lg:h-[calc(100svh-100px)] lg:min-h-[690px] lg:max-h-[940px]">
      <HeroPhotos />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/70 to-black/5" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-transparent to-transparent" />
      <div className="mx-auto max-w-[1600px] px-6 pb-40 pt-20 md:px-12 md:pt-24 lg:px-20 lg:pt-[8vh]">
        <div className="motion-safe:animate-[rise_1s_ease-out_both]"><Eyebrow>Intelligence meets opportunity</Eyebrow>
          <h1 className="mt-8 max-w-4xl text-[clamp(58px,6.7vw,104px)] font-light leading-[1.02] tracking-[-.055em]">Vision beyond<br />the <span className="font-serif italic text-[#c5b08d]">obvious.</span></h1>
          <div className="mt-8 border-l border-[#8d795a] pl-5"><p className="text-lg font-light tracking-wide md:text-xl">Real Estate Assets &<br className="md:hidden" /> Finance Investment.</p><p className="mt-3 text-sm tracking-wide text-[#b1b1b1]">Strategic assets. Intelligent investments. Enduring value.</p></div>
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-3"><ActionLink href="/inventory">Explore Opportunities</ActionLink><a href="/about-us" className={linkStyle}>Discover Wise Foxx <Arrow diagonal /></a></div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 mx-auto flex max-w-[1600px] flex-wrap items-end justify-between gap-6 px-6 pb-9 md:px-12 lg:px-20">
        <div><p className="mb-3 text-xs tracking-[.23em] text-[#aaa]">ROOTED IN INDIA. CONNECTED GLOBALLY.</p><p className="flex items-center gap-4 text-xs tracking-[.2em]">PUNE <span className="text-[#b6a17c]">·</span> MUMBAI <span className="text-[#b6a17c]">·</span> DUBAI</p></div>
        <a href="#perspective" className="flex min-h-11 items-center gap-4 text-xs tracking-widest text-[#bbb]">SCROLL TO DISCOVER <span className="flex h-10 w-7 justify-center rounded-full border border-white/30 pt-2"><span className="h-2 w-px bg-[#c5b08d]" /></span></a>
      </div>
      <span className="absolute right-5 top-1/2 hidden [writing-mode:vertical-rl] text-xs tracking-[.35em] text-[#aaa] lg:block">A WISE APPROACH TO WEALTH</span>
    </section>
    <section id="perspective" className="mx-auto grid max-w-[1600px] scroll-mt-28 gap-10 px-6 py-20 md:grid-cols-[1fr_1.7fr] md:px-12 lg:px-20 lg:py-24">
      <Eyebrow>The Wise Foxx perspective</Eyebrow><div><h2 className="max-w-3xl text-3xl font-light leading-snug tracking-tight md:text-[42px]">Not just real estate.<br />A sharper perspective on <span className="font-serif italic text-[#c5b08d]">possibility.</span></h2><div className="mt-8 grid gap-6 md:grid-cols-[1fr_auto]"><p className="max-w-lg text-sm leading-7 text-[#aaa]">We connect vision with value. Headquartered in Pune, with a presence in Mumbai and Dubai, Wise Foxx Realty brings a strategic edge to real estate assets and financial investment.</p><a className={`${linkStyle} self-end`} href="/about-us">Our story <Arrow diagonal /></a></div></div>
    </section>
    <section className="border-y border-white/15 bg-[#080808] px-6 py-20 md:px-12 lg:px-20"><div className="mx-auto max-w-[1440px]"><div className="flex flex-wrap items-end justify-between gap-6"><div><Eyebrow>Expertise with intent</Eyebrow><h2 className="mt-5 text-4xl font-light tracking-tight">The right asset. <span className="font-serif italic text-[#c5b08d]">The right strategy.</span></h2></div><a href="/services" className={linkStyle}>All services <Arrow diagonal /></a></div><ServiceGrid limit={3} /></div></section>
    <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20"><PropertyShowcase /></div>
    <section className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 lg:px-20"><Eyebrow>Built on a different instinct</Eyebrow><div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4">{principles.map(([n, title, text]) => <div key={n}><span className="text-xs text-[#b6a17c]">{n} —</span><h3 className="mb-4 mt-6 text-xl">{title}</h3><p className="text-sm leading-7 text-[#aaa]">{text}</p></div>)}</div></section>
  </>;
}
function PageHeading({ eyebrow, title, italic, description }: { eyebrow: string; title: string; italic: string; description: string }) {
  return <div className="border-b border-white/15 pb-14"><Eyebrow>{eyebrow}</Eyebrow><h1 className="mt-8 text-5xl font-light leading-[1.1] tracking-[-.04em] md:text-7xl">{title}<br /><span className="font-serif italic text-[#c5b08d]">{italic}</span></h1><p className="mt-7 max-w-xl text-base leading-8 text-[#aaa]">{description}</p></div>;
}
function Interior({ page }: { page: string }) {
  const [filter, setFilter] = useState('All opportunities');
  return <main key={page} className="mx-auto min-h-[70vh] max-w-[1600px] px-6 py-16 motion-safe:animate-[rise_.6s_ease-out_both] md:px-12 lg:px-20 lg:py-24">
    {page === 'About Us' && <>
      <PageHeading eyebrow="The company" title="Grounded in insight." italic="Driven by possibility." description="WISE FOXX REALTY is an Asset Management Company specializing in Real Estate Assets & Finance Investment. We bring clarity and strategic thinking to every opportunity." />
      <div className="mt-14 grid gap-12 md:grid-cols-2"><Architecture className="h-[440px] w-full object-cover" /><div className="self-center"><Eyebrow>Our story</Eyebrow><h2 className="mt-6 text-3xl font-light">A local foundation.<br />An expansive perspective.</h2><p className="mt-6 text-base leading-8 text-[#aaa]">Headquartered in Pune, with a presence in Mumbai and Dubai, we work at the intersection of property, business and investment. Our mandate land bank extends across India, connecting investors and enterprises with purposeful opportunities.</p><p className="mt-5 text-base leading-8 text-[#aaa]">From commercial leasing to land acquisitions and asset management, our approach is simple: understand the ambition, assess the opportunity and move strategically.</p><a href="/services" className={`${linkStyle} mt-6`}>Explore our expertise <Arrow diagonal /></a></div></div>
    </>}
    {page === 'Services' && <><PageHeading eyebrow="Our expertise" title="Every asset." italic="A considered strategy." description="Integrated real estate and investment expertise, built around your business priorities and long-term objectives." /><ServiceGrid /><p className="mt-7 text-sm leading-6 text-[#aaa]">Indicative 7–9% ROI is not guaranteed. Returns depend on the asset, lease terms, costs and market conditions. All opportunities require independent due diligence.</p></>}
    {page === 'Why Wise Foxx' && <><PageHeading eyebrow="The Wise Foxx advantage" title="A sharper instinct." italic="A smarter approach." description="Real opportunity is rarely obvious. Our fox mindset combines intelligence, agility and strategic intent to see what comes next." /><div className="mt-12 grid md:grid-cols-2">{principles.map(([n, title, text]) => <div key={n} className="border-b border-white/15 py-10 md:pr-14"><span className="text-sm tracking-widest text-[#b6a17c]">/ {n}</span><h2 className="mb-5 mt-6 text-3xl font-light">{title}</h2><p className="max-w-md text-base leading-8 text-[#aaa]">{text}</p></div>)}</div></>}
    {page === 'Locations' && <><PageHeading eyebrow="Our presence" title="Across markets." italic="Beyond boundaries." description="Three strategic cities. One connected perspective. Local intelligence meets a wider world of opportunity." /><div className="mt-12 grid gap-6 lg:grid-cols-3">{locations.map(([name, label, text, n]) => <div key={name} className="relative flex min-h-80 flex-col justify-end overflow-hidden border border-white/20 bg-linear-to-br from-[#1b1a17] to-black p-8"><span className="absolute right-6 top-5 text-7xl font-extralight text-[#59544b]">{n}</span><p className="text-xs tracking-widest text-[#c5b08d]">{label}</p><h2 className="mb-5 mt-3 text-4xl font-light">{name}</h2><p className="text-sm leading-7 text-[#bbb]">{text}</p></div>)}</div><div className="mt-16 border-l border-[#b6a17c] pl-7"><Eyebrow>Land bank coverage</Eyebrow><h2 className="mt-5 text-3xl font-light">A pan-India mandate.</h2><p className="mt-4 text-base leading-8 text-[#aaa]">Our land bank coverage includes Maharashtra, Gujarat, Karnataka and Goa.</p><div className="mt-6 flex flex-wrap gap-3">{['Maharashtra', 'Gujarat', 'Karnataka', 'Goa'].map(state => <span className="border border-white/20 px-5 py-3 text-sm" key={state}>{state}</span>)}</div></div></>}
    {page === 'Inventory' && <>
      <PageHeading eyebrow="Curated opportunities" title="Assets with purpose." italic="Potential with perspective." description="Explore our areas of mandate. Speak with our team for current availability, detailed specifications and opportunities aligned with your objectives." />
      <div role="tablist" aria-label="Inventory category" className="mt-10 flex flex-wrap gap-3">
        {['All opportunities', 'Land', 'Retail', 'Office'].map(type => <button role="tab" aria-selected={filter === type} key={type} onClick={() => setFilter(type)} className={`min-h-12 rounded-full border px-6 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-[#c5b08d] ${filter === type ? 'border-[#c5b08d] bg-[#c5b08d] text-black' : 'border-white/25 text-[#bbb] hover:border-[#c5b08d]'}`}>{type}</button>)}
      </div>
      <p aria-live="polite" className="mt-6 text-sm text-[#aaa]">{inventory.filter(item => filter === 'All opportunities' || item.type === filter).length} opportunity categories</p>
      <div className="mt-6 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {inventory.filter(item => filter === 'All opportunities' || item.type === filter).map((item, i) => <article key={item.title} className={`group min-w-0 overflow-hidden border border-white/20 ${i === 1 ? 'lg:translate-y-8' : ''}`}>
          <div className="relative h-72 overflow-hidden bg-[#141414]">
            <Photo src={servicePhotos.find(photo => photo.type === item.type)?.src || '/images/commercial.jpg'} alt={`${item.title} illustrative property photo`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute left-5 top-5 rounded-full bg-black/85 px-4 py-2 text-xs tracking-widest text-[#d2bd98]">{item.type.toUpperCase()}</span>
          </div>
          <div className="p-6"><p className="text-xs tracking-wide text-[#bbb]">{item.location}</p><h2 className="mt-4 text-2xl font-light">{item.title}</h2><p className="mt-4 text-sm leading-7 text-[#aaa]">{item.detail}</p><p className="mb-6 mt-6 text-xl text-[#c5b08d]">{item.price}</p><ActionLink href={`/contact?interest=${encodeURIComponent(item.title)}`} compact>Discuss opportunity</ActionLink></div>
        </article>)}
      </div>
      <p className="mt-16 text-sm leading-7 text-[#aaa]">Shown are inventory categories, not individual verified listings. Availability, pricing and terms are subject to confirmation. Photography is illustrative, not actual mandate imagery.</p>
    </>}
    {page === 'Inventory' && <PropertyShowcase />}
    {page === 'Contact' && <Contact />}
  </main>;
}
function Contact() {
  const [searchParams] = useSearchParams();
  const interest = searchParams.get('interest');
  return <>
  <PageHeading eyebrow="One person. Every opportunity." title="Your next move." italic="A wiser beginning." description="One dedicated point of contact for every location, property and investment conversation. Personal attention, from the first enquiry to the next step." />{interest && <p className="mt-8 border border-[#6b6251] p-5 text-sm text-[#d2bd98]">Your interest: {interest}</p>}<div className="mt-12 grid gap-12 md:grid-cols-2"><div><Eyebrow>Your direct connection</Eyebrow><h2 className="mt-6 text-3xl font-light">Many locations.<br /><span className="font-serif italic text-[#c5b08d]">One trusted contact.</span></h2><p className="mt-5 max-w-md text-base leading-8 text-[#aaa]">All leasing, sales, land and investment enquiries are personally managed by a single representative across Pune, Mumbai and Dubai. No separate city numbers. No being passed between teams.</p><div className="mt-8">{['Direct phone · All locations', 'Email · All enquiries'].map(label => <div key={label} className="flex flex-wrap justify-between gap-3 border-b border-white/15 py-5 text-sm"><span>{label}</span><span className="text-[#aaa]">+91 98500 11577<br></br>info.wisefoxx@gmail.com</span></div>)}</div><p className="mt-5 text-sm leading-7 text-[#aaa]">The direct phone number and email address will be published once supplied.</p></div><div className="rounded-t-[80px] border border-white/20 bg-linear-to-b from-[#1b1915] to-black p-8 pt-14 md:p-10 md:pt-16"><Eyebrow>One connected presence</Eyebrow>{locations.map(([name, label]) => <div key={name} className="border-b border-white/15 py-7 last:border-0"><p className="text-xs tracking-widest text-[#b6a17c]">{label}</p><h3 className="mt-3 text-3xl font-light">{name}</h3></div>)}</div></div></>;
}
export default function App() {
  const location = useLocation();
  const page = routePages[location.pathname] || 'Home';

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
  setMenuOpen(false);
  window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);
  useEffect(() => {
    document.title = `${page === 'Home' ? 'Real Estate Assets & Finance Investment' : page} | WISE FOXX REALTY`;
  }, [page]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return <div className="min-h-screen overflow-x-clip bg-black font-sans text-[#f5f3ef] selection:bg-[#b6a17c] selection:text-black">
    <a href="#main-content" className="fixed left-4 top-3 z-50 -translate-y-24 bg-[#c5b08d] p-3 text-black focus:translate-y-0">Skip to content</a>
    <header className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-300 ${scrolled ? 'border-[#b6a17c]/30 bg-black/90 shadow-[0_8px_40px_#0008]' : 'border-white/15 bg-black'}`}>
      <div className={`mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-5 transition-[height] duration-300 md:gap-7 md:px-12 lg:px-12 ${scrolled ? 'h-20' : 'h-[88px] md:h-[100px]'}`}>
        <a href="/home" aria-label="Wise Foxx Realty home" className="shrink-0 focus-visible:ring-2 focus-visible:ring-[#b6a17c]"><Brand /></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
  {pages.slice(0, -1).map(name => (
        <Link
         key={name}
         to={pagePath(name)}
          aria-current={page === name ? 'page' : undefined}
          className={`relative inline-flex min-h-11 items-center text-sm transition-colors hover:text-[#d2bd98] focus-visible:ring-2 focus-visible:ring-[#b6a17c] ${page === name ? 'text-[#d2bd98] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-[#b6a17c]' : 'text-[#c0c0c0]'}`}
        >
        {name}
        </Link>
          ))}
      </nav>
        <div className="ml-auto hidden shrink-0 md:block xl:ml-0"><ActionLink href="/contact" compact>Let’s Connect</ActionLink></div>
        <button aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)} className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#b6a17c] xl:hidden"><span className={`h-px w-6 bg-white transition-transform ${menuOpen ? 'translate-y-1 rotate-45' : ''}`} /><span className={`h-px w-6 bg-white transition-transform ${menuOpen ? '-translate-y-1 -rotate-45' : ''}`} /></button>
      </div>
      {menuOpen && (
  <nav
    id="mobile-navigation"
    aria-label="Mobile navigation"
    className="absolute left-0 right-0 top-full max-h-[calc(100dvh-100px)] overflow-y-auto border-b border-[#6b6251] bg-black px-6 py-5 shadow-2xl xl:hidden"
  >
    {pages.map((name, i) => (
      <Link
        key={name}
        to={pagePath(name)}
        onClick={() => setMenuOpen(false)}
        aria-current={page === name ? 'page' : undefined}
        className="flex min-h-12 items-center justify-between border-b border-white/10 py-3 text-lg focus-visible:ring-2 focus-visible:ring-[#b6a17c]"
      >
        <span>
          <span className="mr-5 text-xs text-[#b6a17c]">0{i + 1}</span>
          {name}
        </span>
        <Arrow diagonal />
      </Link>
    ))}
  </nav>
)}
    </header>
    <div id="main-content">{page === 'Home' ? <main><Home /></main> : <Interior page={page} />}</div>
    {page !== 'Contact' && <section className="border-y border-white/15 bg-[#0a0a09] px-6 py-16 md:px-12 lg:px-20"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-8"><div><Eyebrow>The next opportunity starts here</Eyebrow><h2 className="mt-5 text-3xl font-light md:text-4xl">Let’s make your next move <span className="font-serif italic text-[#c5b08d]">a wise one.</span></h2></div><ActionLink href="/contact">Start a conversation</ActionLink></div></section>}
    <footer className="mx-auto max-w-[1600px] px-6 pb-7 pt-14 md:px-12 lg:px-20"><div className="grid gap-10 pb-12 md:grid-cols-[1.5fr_1fr_1fr]"><div><a href="/home" className="inline-block min-h-11"><Brand /></a><p className="mt-5 max-w-xs text-sm leading-7 text-[#aaa]">Asset Management Company<br />Real Estate Assets & Finance Investment</p></div><div><p className="mb-5 text-xs tracking-[.2em] text-[#c5b08d]">EXPLORE</p><div className="grid grid-cols-2 gap-x-4">{pages.slice(1).map(name => <a href={`#${(name)}`} key={name} className="flex min-h-11 items-center text-sm text-[#bbb] transition-colors hover:text-white">{name}</a>)}</div></div><div><p className="mb-5 text-xs tracking-[.2em] text-[#c5b08d]">OUR PRESENCE</p><p className="text-sm leading-8 text-[#bbb]">Pune · Mumbai · Dubai</p><p className="mt-3 text-sm leading-7 text-[#aaa]">Local intelligence.<br />Pan-India reach. Global perspective.</p></div></div><div className="flex flex-wrap justify-between gap-4 border-t border-white/15 pt-7 text-xs leading-6 text-[#aaa]"><p>© {new Date().getFullYear()} Wise Foxx Realty. All rights reserved.</p><p>SMART. FAST. STRATEGIC.</p></div></footer>
  </div>;
}
