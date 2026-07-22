import coolxImg from './assets/coolx-image.png';
import praxisImg from './assets/praxis-image.png';
import travelImg from './assets/travel.png';
import kreddoImg from './assets/kredo-image.png';

export const services = [
    { icon: '💻', title: 'Frontend Development', desc: 'Pixel-perfect, responsive interfaces built with HTML, CSS, JavaScript, React and Tailwind CSS.' },
    { icon: '📝', title: 'WordPress Development', desc: 'Complete WordPress builds — custom Elementor design and full site setup for real businesses.' },
    { icon: '🛒', title: 'WooCommerce Stores', desc: 'Full online stores with product catalogs, cart, checkout and payment setup on WordPress.' },
    { icon: '🚀', title: 'Landing Pages', desc: 'High-converting landing pages optimized for speed, clarity and conversions.' },
    { icon: '🏢', title: 'Business Websites', desc: 'Full company websites that establish credibility and generate leads.' },
    { icon: '♻️', title: 'Website Redesign', desc: 'Modernizing outdated sites with a fresh UI and improved performance.' },
    { icon: '🐞', title: 'Bug Fixing', desc: 'Fast, reliable debugging to keep your website stable and running smoothly.' },
    { icon: '⚡', title: 'Performance Optimization', desc: 'Speed audits and fixes for faster load times and better Core Web Vitals.' },
    { icon: '📱', title: 'Responsive Design', desc: 'Interfaces that look and work great on every device and screen size.' },
];

export const projects = [
    { name: 'Coolx', cat: 'HVAC & Appliances Store · Pakistan', desc: 'A WooCommerce online store for a home appliances and HVAC company, with product categories for air conditioners, refrigerators, washing machines and more.', tech: ['WordPress', 'Elementor', 'WooCommerce', 'PHP'], url: 'https://coolx.com.pk/', img: coolxImg },
    { name: 'Praxis Construction', cat: 'Construction Company · Islamabad', desc: 'A corporate website for a construction company showcasing residential and commercial projects, services, and a client portfolio gallery.', tech: ['WordPress', 'Elementor', 'PHP', 'JavaScript'], url: 'https://praxisconstructionpk.com/', img: praxisImg },
    { name: 'Flight Orbit', cat: 'Flight Booking & Travel Agency · UK', desc: 'A UK-based flight booking and travel agency website with destination browsing, airline listings and quote request forms.', tech: ['WordPress', 'Elementor', 'PHP', 'JavaScript'], url: 'https://flightorbit.co.uk/', img: travelImg },
    { name: 'Kreddo Global', cat: 'Financial Consulting Website · Bulgaria', desc: 'A multilingual credit consulting website with service pages and lead-generation forms for mortgage, business and consumer lending.', tech: ['WordPress', 'Elementor', 'PHP', 'JavaScript'], url: 'https://kreddo.bg/', img: kreddoImg },
];

export const why = [
    { icon: '⚡', title: 'Fast Delivery', desc: 'Efficient workflows that keep projects on schedule.' },
    { icon: '🧹', title: 'Clean Code', desc: 'Readable, maintainable code that scales with your business.' },
    { icon: '📐', title: 'Responsive Design', desc: 'Flawless on desktop, tablet and mobile, every time.' },
    { icon: '🔍', title: 'SEO Friendly', desc: 'Built with search visibility and best practices in mind.' },
    { icon: '🚀', title: 'Performance Optimized', desc: 'Fast load times and strong Core Web Vitals.' },
    { icon: '🤝', title: 'Long-Term Support', desc: 'Ongoing help after launch, not a one-and-done handoff.' },
    { icon: '🎨', title: 'Modern UI/UX', desc: 'Interfaces designed to convert and delight users.' },
    { icon: '🌐', title: 'Global Clients', desc: 'Experienced working across US, UK, CA and AU time zones.' },
];

export const process = [{
        n: '01',
        title: 'Planning',
        desc: "Every project starts with a conversation, not a code editor. I take time to understand your goals, target audience, and the exact scope of what needs to be built. We map out requirements, define priorities, and agree on a realistic timeline before anything else moves forward. This groundwork means fewer surprises later and a much smoother build.",
    },
    {
        n: '02',
        title: 'UI Design',
        desc: "Once the scope is clear, I translate it into wireframes that lay out structure and user flow before any visual polish is applied. From there, I design a clean, modern interface that reflects your brand's identity and speaks to your audience. Every layout decision is made with usability in mind, not just aesthetics. You'll review and approve the design direction before development begins.",
    },
    {
        n: '03',
        title: 'Development',
        desc: "This is where the design comes to life through clean, scalable, well-structured code. I build with performance and maintainability as core priorities, following best practices so the codebase stays easy to extend later on. Whether it's a custom WordPress build or a React frontend, I keep components organized and well documented. Progress is shared regularly so you always know where things stand.",
    },
    {
        n: '04',
        title: 'Testing',
        desc: "Before anything ships, it goes through thorough cross-browser and cross-device testing to catch issues early. I check responsiveness, functionality, and performance across common screen sizes and browsers to make sure the experience holds up everywhere. Edge cases and interactive elements get special attention, since these are usually where bugs hide. Only once everything checks out does a project move toward launch.",
    },
    {
        n: '05',
        title: 'Deployment',
        desc: "Launch day is handled carefully to avoid any disruption to your existing traffic or operations. I manage the technical side of moving the site to production, from server configuration to final checks, so the rollout goes smoothly. Performance and SEO fundamentals are verified one more time post-launch. You get a live, fully functioning site with none of the usual launch-day stress.",
    },
    {
        n: '06',
        title: 'Maintenance',
        desc: "The relationship doesn't end at launch. I offer ongoing support to keep your site running smoothly, whether that's plugin updates, security patches, or small feature additions down the line. As your business evolves, your site can evolve with it, and I'm available to make those changes without disrupting what's already working. Clear, async communication keeps this process simple no matter your time zone.",
    },
];

export const testimonials = [
    { name: 'Ahsan Raza', role: 'Marketing Lead, Coolx (Pakistan)', text: 'Faizan built our WooCommerce store from scratch. Product browsing feels smooth and the site finally feels premium. Communication was excellent throughout.' },
    { name: 'James Whitfield', role: 'Director, Flight Orbit (UK)', text: 'Delivered exactly on spec and ahead of schedule. The WordPress build is clean and our team has had zero issues maintaining it since launch.' },
    { name: 'Elena Petrova', role: 'Operations Manager, Kreddo Global (Bulgaria)', text: 'Our lead forms and site structure improved noticeably after the rebuild. Faizan clearly understands both WordPress and good design.' },
];

export const faqs = [
    { q: 'Do you work with clients outside your own country / time zone?', a: 'Yes — I regularly work with clients across the USA, UK, Canada and Australia, using overlapping hours and async tools like email and messaging to keep communication smooth.' },
    { q: 'How do we communicate during the project?', a: 'Typically via email or your preferred tool (Slack, WhatsApp, etc.), with regular progress updates and milestone check-ins so you always know where things stand.' },
    { q: 'What is your pricing structure?', a: "Pricing depends on project scope — I offer both fixed-price quotes for well-defined projects and hourly rates for ongoing or evolving work. You'll always get a clear estimate before starting." },
    { q: 'Can you work with my existing website?', a: 'Absolutely. I can audit, fix, extend or redesign an existing WordPress site, or work with an existing React/frontend codebase.' },
    { q: 'Do you provide support after the website is launched?', a: 'Yes, I offer post-launch support and maintenance packages to handle updates, fixes and improvements as your business grows.' },
    { q: 'How do payments work?', a: 'Most projects use a deposit to begin work, with the remaining balance due on milestones or completion. I accept common international payment methods.' },
];