/* Stitch reference fidelity: route-level compositions preserve the supplied cinematic noir-and-cream hierarchy, copy, imagery, and page order. */

import { useState, type FormEvent } from "react";
import { Link } from "wouter";
import { assets } from "@/lib/assets";
import {
  ArrowLink,
  MaterialIcon,
  SectionDivider,
  SectionKicker,
  SitePage,
} from "@/components/SiteChrome";

function HeroImage({ src, className = "", alt = "" }: { src: string; className?: string; alt?: string }) {
  if (src === assets.homeHero) {
    return <HeroVideo src={assets.homeHeroVideo} poster={src} alt={alt} />;
  }
  if (src === assets.contactHero) {
    return <HeroVideo src={assets.contactHeroVideo} poster={src} alt={alt} />;
  }
  return <img src={src} alt={alt} className={`hero-image ${className}`} />;
}

function HeroVideo({ src, poster, alt = "" }: { src: string; poster: string; alt?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="hero-media" aria-label={alt || undefined}>
      <img src={poster} alt="" className={`hero-image hero-video-poster ${failed ? "hero-video-poster--visible" : ""}`} />
      {!failed && (
        <video
          className="hero-image hero-video"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={poster}
          onError={() => setFailed(true)}
          aria-hidden="true"
        >
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}

function GoldButton({ href, children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  const content = <span className={`button button--gold ${className}`}>{children}</span>;
  return href ? <Link href={href}>{content}</Link> : <button type="button" className={`button button--gold ${className}`}>{children}</button>;
}

function OutlineButton({ href, children, className = "" }: { href?: string; children: React.ReactNode; className?: string }) {
  const content = <span className={`button button--outline ${className}`}>{children}</span>;
  return href ? <Link href={href}>{content}</Link> : <button type="button" className={`button button--outline ${className}`}>{children}</button>;
}

function HomeBookingWidget() {
  return (
    <section className="booking-widget-wrap" id="book">
      <form className="booking-widget" onSubmit={(event) => event.preventDefault()}>
        <label className="booking-field">
          <span>Check In</span>
          <span className="booking-field__input"><MaterialIcon name="calendar_today" /><input type="text" placeholder="Select Date" aria-label="Check in" /></span>
        </label>
        <label className="booking-field">
          <span>Check Out</span>
          <span className="booking-field__input"><MaterialIcon name="calendar_today" /><input type="text" placeholder="Select Date" aria-label="Check out" /></span>
        </label>
        <label className="booking-field">
          <span>Guests</span>
          <span className="booking-field__input"><MaterialIcon name="person" /><select defaultValue="1" aria-label="Guests"><option value="1">1 Guest</option><option value="2">2 Guests</option><option value="3">3 Guests</option><option value="4+">4+ Guests</option></select></span>
        </label>
        <button className="button button--gold booking-widget__submit" type="submit">Check Availability</button>
      </form>
    </section>
  );
}

function AmenityRow() {
  const amenities = [
    ["wifi", "High-Speed Wi-Fi"],
    ["ac_unit", "Climate Control"],
    ["local_parking", "Secure Parking"],
    ["tv", "Smart TV"],
    ["deck", "Private Terrace"],
    ["kitchen", "Kitchenette"],
  ];
  return (
    <div className="amenity-row">
      {amenities.map(([icon, label]) => (
        <div className="amenity-row__item" key={label}>
          <span className="amenity-row__icon"><MaterialIcon name={icon} /></span>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function GuestExperiencePlaceholder() {
  return (
    <section className="section section--guest-experiences">
      <div className="content-container section-heading section-heading--centered">
        <SectionKicker centered>Guest Experiences</SectionKicker>
        <h2>Echoes of Excellence</h2>
      </div>
      <div className="content-container guest-placeholder-grid">
        <div className="guest-placeholder-card">
          <MaterialIcon name="rate_review" />
          <h3>Verified guest stories</h3>
          <p>Approved guest experiences will appear here.</p>
        </div>
        <div className="guest-placeholder-card">
          <MaterialIcon name="rate_review" />
          <h3>Guest experiences</h3>
          <p>Review content is pending verified approval.</p>
        </div>
        <div className="guest-placeholder-card">
          <MaterialIcon name="rate_review" />
          <h3>Stay reflections</h3>
          <p>Published stories will be added without changing this layout.</p>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <SitePage active="home">
      <section className="home-hero hero hero--home">
        <HeroImage src={assets.homeHero} alt="B. Pipples Suites exterior at dusk" />
        <div className="hero__veil hero__veil--home" />
        <div className="hero__content hero__content--centered content-container">
          <div className="rule-label"><span /><SectionKicker centered>Welcome</SectionKicker><span /></div>
          <h1>Your Serene Stay at B.Pipples Suites</h1>
          <p>Comfortable rooms, dining, and warm hospitality in Mowe, Ogun State—close to Abeokuta and Olumo Rock.</p>
          <div className="hero__actions">
            <GoldButton href="/contact">Book Now</GoldButton>
            <OutlineButton href="#rooms">Explore Rooms</OutlineButton>
          </div>
        </div>
      </section>

      <HomeBookingWidget />

      <SectionDivider className="section-divider--home" />

      <section className="section section--home-about" id="story">
        <div className="content-container split split--home-about">
          <div className="split__copy">
            <h2>A quieter way to stay near Lagos</h2>
            <div className="short-rule" />
            <p className="lead">Discover an urban sanctuary designed for those who seek solace without sacrificing proximity. B.Pipples Suites offers a refined escape, blending contemporary comfort with understated luxury.</p>
            <p>Whether you are visiting for business in the bustling metropolis or exploring the historic charm of Abeokuta, our doors open to a haven of tranquility and bespoke service.</p>
            <ArrowLink href="/about-location">Read Our Story</ArrowLink>
          </div>
          <div className="home-about-media">
            <img src={assets.homeAbout} alt="Luxurious lounge area at B. Pipples Suites" />
            <div className="home-about-media__inset"><img src={assets.homeAmenities} alt="Folded towels and local floral arrangement" /></div>
          </div>
        </div>
      </section>

      <section className="section section--amenities">
        <div className="content-container section-heading section-heading--centered">
          <SectionKicker centered>Essentials</SectionKicker>
          <h2>Curated Comforts</h2>
        </div>
        <div className="content-container"><AmenityRow /></div>
      </section>

      <section className="section section--pent-teaser" id="rooms">
        <div className="content-container split-card split-card--pent">
          <div className="split-card__media"><img src={assets.homePent} alt="The Pent Suite living area" /></div>
          <div className="split-card__copy">
            <SectionKicker>Signature Collection</SectionKicker>
            <h2>The Pent Suite</h2>
            <div className="fact-pair-row"><div><span>Size</span><strong>100 m²</strong></div><div><span>Capacity</span><strong>3 Bedrooms</strong></div></div>
            <p>The pinnacle of our offerings. An expansive, meticulously designed residence offering panoramic views, distinct living and dining areas, and uncompromising privacy for the discerning traveler or family.</p>
            <OutlineButton href="/rooms/pent-suite">View the Pent Suite</OutlineButton>
          </div>
        </div>
      </section>

      <section className="section dining-teaser">
        <HeroImage src={assets.homeRestaurant} alt="Atmospheric Restaurant & Bar setting" />
        <div className="dining-teaser__veil" />
        <div className="content-container dining-teaser__inner">
          <div className="dining-teaser__card">
            <h2>Culinary Mastery</h2>
            <div className="short-rule" />
            <p>Experience a symphony of flavors at our Restaurant &amp; Bar. We blend refined Continental techniques with rich, authentic African culinary traditions, crafted from the finest local ingredients.</p>
            <ArrowLink href="/restaurant-and-bar">Explore Dining</ArrowLink>
          </div>
        </div>
      </section>

      <SectionDivider className="section-divider--spaced" />
      <GuestExperiencePlaceholder />
    </SitePage>
  );
}

const roomCards = [
  {
    name: "Double Deluxe",
    image: assets.roomDoubleDeluxe,
    facts: [["group", "4 Guests"], ["straighten", "75m²"], ["location_city", "City View"], ["bed", "1 Full Bed"], ["balcony", "Terrace"], ["countertops", "Kitchenette"]],
  },
  {
    name: "Deluxe",
    image: assets.roomDeluxe,
    facts: [["group", "4 Guests"], ["straighten", "39m²"], ["location_city", "City View"], ["bed", "1 Full Bed"], ["chair", "Sofa Area"], ["balcony", "Balcony"]],
  },
  {
    name: "Standard",
    image: assets.roomStandard,
    facts: [["person", "2 Guests"], ["straighten", "75m²"], ["location_city", "City View"], ["bed", "1 Queen Bed"]],
  },
  {
    name: "Executive Deluxe",
    image: assets.roomExecutive,
    facts: [["person", "2 Guests"], ["straighten", "45m²"], ["water", "Lake View"], ["bed", "1 Twin Bed"], ["restaurant", "Breakfast Included"]],
  },
] as const;

function RoomFacts({ facts }: { facts: readonly (readonly [string, string])[] }) {
  return <div className="room-facts">{facts.map(([icon, value]) => <span key={value} className={value === "Breakfast Included" ? "room-facts__accent" : ""}><MaterialIcon name={icon} />{value}</span>)}</div>;
}

function RoomCard({ room }: { room: (typeof roomCards)[number] }) {
  return (
    <article className="room-card">
      <div className="room-card__media"><img src={room.image} alt={`${room.name} at B. Pipples Suites`} /></div>
      <div className="room-card__body">
        <h3>{room.name}</h3>
        <RoomFacts facts={room.facts} />
        <div className="room-card__actions"><Link href="/rooms/pent-suite" className="text-button">View Details</Link><Link href="/contact" className="pill-button">Book</Link></div>
      </div>
    </article>
  );
}

export function RoomsPage() {
  return (
    <SitePage active="rooms">
      <section className="rooms-intro hero section">
        <HeroVideo src={assets.roomsHeroVideo} poster={assets.roomsFeatured} alt="B. Pipples Suites room interior" />
        <div className="hero__veil hero__veil--rooms" />
        <div className="content-container section-heading section-heading--centered">
          <SectionKicker centered>The Breath of Luxury</SectionKicker>
          <h1>Curated Sanctuaries</h1>
          <p>Experience unparalleled serenity above the urban expanse. Each of our suites is meticulously designed to offer a cinematic blend of comfort, space, and understated elegance.</p>
        </div>
      </section>
      <section className="rooms-catalog section">
        <div className="content-container">
          <article className="featured-room-card">
            <div className="featured-room-card__media"><img src={assets.roomsFeatured} alt="Pent Suite living room and terrace" /></div>
            <div className="featured-room-card__body">
              <SectionKicker>Signature Collection</SectionKicker>
              <h2>Pent Suite</h2>
              <RoomFacts facts={[["group", "8 Guests"], ["straighten", "100m²"], ["location_city", "City View"], ["bed", "3 Queen Beds"], ["balcony", "Terrace"], ["kitchen", "Kitchen"]]} />
              <div className="featured-room-card__actions"><GoldButton href="/contact">Book Suite</GoldButton><Link href="/rooms/pent-suite" className="text-button text-button--arrow">View Details <MaterialIcon name="arrow_forward" /></Link></div>
            </div>
          </article>
          <SectionDivider />
          <div className="room-grid">{roomCards.map((room) => <RoomCard key={room.name} room={room} />)}</div>
        </div>
      </section>
    </SitePage>
  );
}

export function PentSuitePage() {
  const features = [
    ["balcony", "Private Terrace", "Expansive outdoor space for dining or relaxation."],
    ["kitchen", "Full Kitchen", "Fully equipped with premium appliances."],
    ["meeting_room", "3 Distinct Rooms", "Separate living, dining, and sleeping quarters."],
    ["wifi", "High-Speed Wi-Fi", "Complimentary, secure connection throughout."],
    ["directions_car", "Private Parking", "Reserved, secure parking for your party."],
    ["ac_unit", "Climate Control", "Precision air conditioning in every room."],
  ];
  return (
    <SitePage active="rooms">
      <section className="pent-hero hero">
        <HeroImage src={assets.pentHero} alt="Pent Suite living room with city view" />
        <div className="hero__veil hero__veil--pent" />
        <div className="content-container pent-hero__content">
          <div className="rule-label"><span /><SectionKicker>Signature Collection</SectionKicker></div>
          <h1>The Pent Suite</h1>
          <p>The pinnacle of our offerings. An expansive, meticulously designed residence offering panoramic views, distinct living and dining areas, and uncompromising privacy for the discerning traveler or family.</p>
        </div>
      </section>

      <section className="pent-facts">
        <div className="content-container pent-facts__inner">
          <div className="pent-facts__list">
            {[["group", "Capacity", "Up to 8 Guests"], ["straighten", "Space", "100m²"], ["bed", "Beds", "3 Queen Beds"], ["location_city", "View", "City Skyline"]].map(([icon, label, value]) => <div className="pent-fact" key={label}><MaterialIcon name={icon} /><div><span>{label}</span><strong>{value}</strong></div></div>)}
          </div>
          <GoldButton href="/contact">Check Availability <MaterialIcon name="arrow_forward" /></GoldButton>
        </div>
      </section>

      <SectionDivider />
      <section className="section pent-features">
        <div className="content-container pent-features__layout">
          <div className="pent-features__intro"><h2>Suite Features</h2><p>Every detail has been curated to ensure an unparalleled stay, blending modern convenience with timeless elegance.</p><div className="pent-features__intro-image"><img src={assets.pentBathroom} alt="Luxury bathroom detail" /></div></div>
          <div className="feature-grid">{features.map(([icon, title, body]) => <article className="feature-card" key={title}><MaterialIcon name={icon} /><h3>{title}</h3><p>{body}</p></article>)}</div>
        </div>
      </section>

      <section className="section pent-gallery">
        <div className="content-container pent-gallery__grid">
          <div className="gallery-image gallery-image--wide"><img src={assets.pentMaster} alt="Pent Suite master bedroom" /><span>Master Bedroom</span></div>
          <div className="pent-gallery__side"><div className="gallery-image gallery-image--square"><img src={assets.pentDining} alt="Pent Suite dining area" /><span>Dining Area</span></div><div className="gallery-promo"><MaterialIcon name="diamond" /><h3>Uncompromising Luxury</h3><p>Experience a sanctuary designed to elevate your stay above the city’s pulse.</p><button type="button" className="text-button text-button--underlined">View Gallery</button></div></div>
        </div>
      </section>
    </SitePage>
  );
}

export function DiningPage() {
  return (
    <SitePage active="dining">
      <section className="dining-hero hero">
        <HeroImage src={assets.diningHero} alt="Terrace dining at sunset" />
        <div className="hero__veil hero__veil--dining" />
        <div className="content-container dining-hero__inner">
          <div><div className="rule-label"><span /><SectionKicker>Culinary Excellence</SectionKicker></div><h1>Restaurant &amp; Bar</h1><p>A symphony of Continental refinement and authentic African heritage, curated for the discerning palate.</p></div>
          <div className="dining-hero__actions"><GoldButton href="/contact">Enquire for Reservations</GoldButton><OutlineButton href="#menu">View Full Menu</OutlineButton></div>
        </div>
      </section>

      <section className="section dining-story">
        <div className="content-container split split--dining-story">
          <div className="split__copy"><SectionKicker>The Experience</SectionKicker><h2>Terrace Dining &amp; Sunset Moments</h2><div className="short-rule" /><p>As the African sun dips below the horizon, our terrace transforms into a sanctuary of warmth and elegance. Here, every meal is an event, crafted with passion and precision.</p><p>From the comforting richness of our local classics to the delicate balance of our continental offerings, we invite you to savor the artistry of our chefs amidst a breathtaking backdrop.</p><div className="opening-hours"><div><MaterialIcon name="schedule" /><span>Opening Hours</span></div><strong>08:00 <small>AM</small></strong><span>to</span><strong>07:00 <small>PM</small></strong><em>Daily</em></div></div>
          <div className="dining-story__media"><img src={assets.diningChef} alt="Chef finishing a gourmet dish" /><span>A Symphony of Flavors</span></div>
        </div>
      </section>

      <section className="section culinary-offerings" id="menu">
        <div className="content-container section-heading section-heading--centered"><MaterialIcon name="restaurant_menu" /><h2>Culinary Offerings</h2><div className="short-rule" /></div>
        <div className="content-container culinary-grid">
          <MenuCard image={assets.diningLocal} title="Local Classics" description="A celebration of Nigerian culinary heritage, elevated with contemporary flair." items={[["Amala & Ewedu", "Signature"]]} />
          <MenuCard image={assets.diningPasta} title="Continental" description="Sophisticated international flavors crafted with the finest ingredients." items={[["Tagliatelle Bolognese", "Classic"], ["Chicken Curry Don", "Spicy"]]} elevated />
          <MenuCard image={assets.diningDessert} title="Desserts" description="Sweet masterpieces to complete your dining experience." items={[["Crème Brûlée", "Decadent"]]} />
        </div>
        <div className="centered-cta"><OutlineButton href="#menu">View Full Menu</OutlineButton></div>
      </section>
    </SitePage>
  );
}

function MenuCard({ image, title, description, items, elevated = false }: { image: string; title: string; description: string; items: string[][]; elevated?: boolean }) {
  return <article className={`menu-card ${elevated ? "menu-card--elevated" : ""}`}><div className="menu-card__image"><img src={image} alt={title} /></div><div className="menu-card__body"><h3>{title}</h3><p>{description}</p>{items.map(([name, tag]) => <div className="menu-card__item" key={name}><span>{name}</span><em>{tag}</em></div>)}</div></article>;
}

export function EventsPage() {
  return (
    <SitePage active="events">
      <section className="events-hero hero"><HeroImage src={assets.weddingsHero} alt="Elegant wedding reception setting" /><div className="hero__veil hero__veil--events" /><div className="hero__content hero__content--centered content-container"><SectionKicker centered>Weddings &amp; Events</SectionKicker><h1>Plan Your Celebration</h1><div className="hero__rule" /></div></section>
      <section className="section events-proposition"><div className="content-container events-proposition__grid"><div className="events-proposition__copy"><h2>Bespoke Moments, Tailored for You.</h2><p>From intimate ceremonies to grand receptions, our versatile spaces are designed to host life’s most significant milestones. We believe every event should be as unique as the stories they celebrate, crafted with quiet luxury and meticulous attention to detail.</p><div className="rule-label"><span /><SectionKicker>Curated Experiences</SectionKicker></div></div><div className="events-proposition__media"><img src={assets.weddingsTable} alt="Beautifully set dining table at a luxury event" /></div></div></section>
      <section className="events-note"><div className="events-note__glow" /><div className="content-container"><MaterialIcon name="auto_awesome" /><p>“We are currently curating our specific wedding packages. Please contact us for a personalized quote tailored to your exact vision.”</p></div></section>
      <section className="section proposal-section"><div className="content-container proposal-section__intro section-heading section-heading--centered"><h2>Request a Proposal</h2><p>Share the preliminary details of your event, and our dedicated team will be in touch.</p></div><form className="proposal-form"><div className="form-grid form-grid--two"><Field label="First Name" placeholder="Jane" /><Field label="Last Name" placeholder="Doe" /><Field label="Email Address" placeholder="jane@example.com" type="email" /><Field label="Phone Number" placeholder="+1 (555) 000-0000" type="tel" /></div><div className="form-rule" /><div className="form-grid form-grid--three"><Field label="Event Type" select options={["Select Type", "Wedding Reception", "Corporate Event", "Private Party", "Other Milestone"]} /><Field label="Estimated Date" type="date" /><Field label="Guest Count" placeholder="e.g. 150" type="number" /></div><Field label="Additional Details" placeholder="Tell us briefly about your vision..." textarea /><div className="form-submit-row"><button className="button button--gold button--pill" type="button">Submit Enquiry <MaterialIcon name="arrow_forward" /></button></div></form></section>
    </SitePage>
  );
}

function Field({ label, placeholder, type = "text", textarea = false, select = false, options = [] }: { label: string; placeholder?: string; type?: string; textarea?: boolean; select?: boolean; options?: string[] }) {
  return <label className="form-field"><span>{label}</span>{textarea ? <textarea rows={4} placeholder={placeholder} /> : select ? <select defaultValue={options[0]}>{options.map((option, index) => <option key={option} value={index === 0 ? "" : option}>{option}</option>)}</select> : <input type={type} placeholder={placeholder} />}</label>;
}

export function ServicesPage() {
  const serviceCards = [
    ["01", "Luxury Accommodation", "Experience unparalleled comfort in our masterfully designed suites. Spanning five distinct categories, each room is a haven of tranquility featuring premium bedding, bespoke furnishings, and cutting-edge amenities.", "Explore Suites", assets.serviceAccommodation, "/rooms"],
    ["02", "Restaurant & Bar", "A culinary journey awaits. Our terrace dining offers an exquisite blend of authentic African flavors and refined continental cuisine, perfectly paired with a curated selection of fine wines and spirits from our stylish bar.", "View Menus", assets.servicesRestaurant, "/restaurant-and-bar"],
    ["03", "Event Hosting", "From intimate board meetings to grand wedding celebrations, our versatile event spaces provide a sophisticated backdrop. Our dedicated events team ensures every detail is executed flawlessly.", "Plan Your Event", assets.serviceEvents, "/weddings-and-events"],
  ] as const;
  return <SitePage active="services"><section className="services-hero hero"><HeroImage src={assets.servicesHero} alt="Luxurious hotel lobby at night" /><div className="hero__veil hero__veil--services" /><div className="hero__content hero__content--centered content-container"><h1>Exceptional Hospitality,<br />Every Day</h1><div className="hero__rule" /></div></section><section className="section services-intro"><div className="content-container split split--services-intro"><div className="split__copy"><h2>A Sanctuary of Sophistication</h2><p className="lead">At B.Pipples Suites, we orchestrate experiences that transcend the ordinary. Our services are meticulously crafted to cater to the discerning traveler, blending the warmth of African hospitality with uncompromising global standards. Every detail is a testament to our pursuit of excellence.</p></div><div className="services-intro__media"><img src={assets.servicesDish} alt="Chef serving a plated dish" /><div className="services-intro__badge"><strong>24/7</strong><span>Excellence</span></div></div></div></section><SectionDivider /><section className="section service-grid-section"><div className="content-container service-grid">{serviceCards.map(([number, title, body, cta, image, href]) => <article className="service-card" key={title}><div className="service-card__image"><img src={image} alt={title} /></div><div className="service-card__heading"><span>{number}</span><i /><h2>{title}</h2></div><p>{body}</p><ArrowLink href={href}>{cta}</ArrowLink></article>)}<article className="amenity-mosaic"><div className="service-card__heading"><span>04</span><i /><h2>Essential Amenities</h2></div><div className="amenity-mosaic__list"><div><MaterialIcon name="restaurant_menu" /><span><strong>Complimentary Breakfast</strong>Start your day right. A gourmet breakfast is included for all our esteemed guests, served fresh daily.</span></div><div><MaterialIcon name="wifi" /><span><strong>High-Speed Wi-Fi</strong>Stay seamlessly connected. Property-wide, reliable high-speed internet ensures you never miss a beat, whether for business or leisure.</span></div><div><MaterialIcon name="local_parking" /><span><strong>Secure Parking</strong>Peace of mind is paramount. We offer ample on-site parking monitored by 24/7 security personnel and surveillance.</span></div></div></article></div></section><section className="services-cta"><div className="services-cta__pattern" /><div className="content-container"><h2>Experience the Sanctuary</h2><p>Reserve your stay today and step into a world where luxury, comfort, and impeccable service converge.</p><GoldButton href="/contact">Book Your Suite Now</GoldButton></div></section></SitePage>;
}

export function AboutLocationPage() {
  return <SitePage active="contact"><section className="about-hero hero"><HeroImage src={assets.aboutHero} alt="B. Pipples Suites exterior at twilight" /><div className="hero__veil hero__veil--about" /><div className="hero__content hero__content--centered content-container"><h1>A Sanctuary of Serenity</h1><p>An urban retreat crafted for those seeking quiet elegance and high-end hospitality in the heart of Mowe.</p></div></section><section className="section story-section"><div className="content-container split split--story"><div className="story-section__media"><img src={assets.aboutStory} alt="Hotel interior detail" /></div><div className="split__copy"><div className="rule-label"><span /><SectionKicker>Our Story</SectionKicker></div><h2>Redefining Urban Respite</h2><p>B. Pipples Suites was conceived with a singular vision: to create an enclave of tranquility amidst the vibrant energy of Ogun State. We saw a need for a space that prioritizes absolute comfort, meticulous design, and an intuitive approach to service.</p><p>Every element of our property, from the carefully selected textures to the expansive, breathable layouts, is designed to distance you from the urban bustle. We believe true luxury lies in the quiet moments, the unspoken anticipation of your needs, and an atmosphere that allows you to genuinely unwind.</p></div></div></section><section className="section locale-section"><div className="content-container section-heading section-heading--centered"><div className="rule-label rule-label--centered"><span /><SectionKicker>The Locale</SectionKicker><span /></div><h2>Positioned for Peace</h2><p>Strategically located in Mowe, offering a serene alternative to the intensity of Lagos while remaining perfectly connected to the region’s cultural landmarks.</p></div><div className="content-container locale-grid"><LocaleCard icon="landscape" title="A Quiet Alternative">Escape the congestion. Our location provides the perfect balance—accessible enough for business, yet secluded enough to guarantee an uninterrupted night's rest.</LocaleCard><LocaleCard icon="account_balance" title="Proximity to Abeokuta">Just a brief journey from the historic city of Abeokuta, making us an ideal base for exploring the rich heritage and vibrant culture of Ogun State.</LocaleCard><LocaleCard icon="terrain" title="Olumo Rock">Ideally situated for day trips to the iconic Olumo Rock. Return from a day of historical exploration to the uncompromising comfort of your suite.</LocaleCard></div></section><section className="section getting-here"><div className="content-container getting-here__grid"><div className="map-panel"><div>Loading sophisticated map view...</div></div><div className="travel-details"><h2>Getting Here</h2><div className="travel-timeline"><TravelStop title="From Lagos">Accessible via the Lagos-Ibadan Expressway. The journey provides a steady transition from the city's pace to our serene environment.</TravelStop><TravelStop title="From Abeokuta">A straightforward drive southwards, perfectly positioning us for guests traveling between the two major urban centers.</TravelStop><TravelStop title="Transportation Services">We offer premium, chauffeured transfer services upon request to ensure your arrival and departure are as seamless as your stay.</TravelStop></div><OutlineButton>Download Directions</OutlineButton></div></div></section></SitePage>;
}

function LocaleCard({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) { return <article className="locale-card"><MaterialIcon name={icon} /><h3>{title}</h3><p>{children}</p></article>; }
function TravelStop({ title, children }: { title: string; children: React.ReactNode }) { return <div className="travel-stop"><span /><SectionKicker>{title}</SectionKicker><p>{children}</p></div>; }

export function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setStatus("sending"); window.setTimeout(() => { setStatus("sent"); window.setTimeout(() => setStatus("idle"), 3200); }, 900); };
  return <SitePage active="contact"><section className="contact-hero hero"><HeroImage src={assets.contactHero} alt="B. Pipples Suites exterior at dusk" /><div className="hero__veil hero__veil--contact" /><div className="hero__content hero__content--centered content-container"><div className="hero__rule" /><h1>Get in Touch</h1><p>We are at your service to ensure your stay is flawless. Reach out with any inquiries, reservations, or special requests.</p></div></section><section className="section contact-section"><div className="content-container contact-grid"><div className="contact-column"><div className="contact-info-card"><h2>Contact Information</h2><ContactItem icon="location_on" label="Address">KM 4, Mowe Ofada Road, opposite the Assembly Hall of Jehovah’s Witnesses, Mowe, Ogun State, Nigeria</ContactItem><ContactItem icon="call" label="Phone"><a href="tel:+2347025004874">+234 702 500 4874</a></ContactItem><ContactItem icon="chat" label="WhatsApp"><a href="https://wa.me/2347025004875">+234 702 500 4875</a></ContactItem><ContactItem icon="mail" label="Email"><a href="mailto:reservations@bpipplessuites.com">reservations@bpipplessuites.com</a></ContactItem></div><div className="contact-map"><img src={assets.contactMap} alt="Map showing the Mowe and Ofada area" /></div></div><form className="contact-form" onSubmit={submit}><div className="contact-form__glow" /><h2>Send us a Message</h2><div className="form-grid form-grid--two"><Field label="Full Name" /><Field label="Email Address" type="email" /></div><Field label="Subject" /><Field label="Message" textarea /><div className="contact-form__submit"><button className={`button button--gold ${status === "sent" ? "button--sent" : ""}`} type="submit" disabled={status === "sending"}>{status === "sending" ? <><MaterialIcon name="sync" className="spin" /> Sending...</> : status === "sent" ? <>Sent <MaterialIcon name="check" /></> : <>Send Message <MaterialIcon name="arrow_forward" /></>}</button>{status === "sent" && <span className="form-success" role="status">Message sent successfully. We will be in touch shortly.</span>}</div></form></div></section></SitePage>;
}

function ContactItem({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) { return <div className="contact-item"><span className="contact-item__icon"><MaterialIcon name={icon} /></span><div><SectionKicker>{label}</SectionKicker><span className="contact-item__value">{children}</span></div></div>; }
