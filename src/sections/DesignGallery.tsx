import * as motion from 'motion/react-m'
import discover from '../assets/designs/event-hub-discover.webp'
import book from '../assets/designs/event-hub-book.webp'
import ticket from '../assets/designs/event-hub-ticket.webp'
import BackgroundTexture from '../components/BackgroundTexture'
import ProjectDialog from '../components/ProjectDialog'
import { useScrollReveal } from '../useScrollReveal'
import './DesignGallery.css'

const steps = [
  {
    label: 'Discover',
    image: discover, width: 407, height: 872,
    alt: 'Event Hub search and event listings',
    title: 'Discover',
    description: 'Search and category filters sit above the listings. Each event card shows the date and a Book button.',
  },
  {
    label: 'Book',
    image: book, width: 407, height: 878,
    alt: 'Seat map with selected seats and a checkout summary',
    title: 'Choose seats',
    description: 'The seat map shows the stage and highlights selected seats. The summary lists seat numbers and the total price before checkout.',
  },
  {
    label: 'Ticket',
    image: ticket, width: 406, height: 876,
    alt: 'My Tickets listing for Pop Star Live with the event date and time',
    title: 'Show the ticket',
    description: 'The confirmation screen puts the QR code, seat numbers and event time together for entry.',
  },
]

function BookingFlow() {
  const reveal = useScrollReveal()

  return (
    <div className="booking-flow relative isolate grid overflow-clip bg-walnut text-ivory">
      <BackgroundTexture />
      {steps.map((step, index) => (
        <figure key={step.label}>
          <motion.div className="gallery-phone" {...reveal(0.8, { opacity: 0, y: 30 }, index * 0.15)}>
            <img src={step.image} width={step.width} height={step.height} alt={step.alt} loading="lazy" decoding="async" />
          </motion.div>
          <motion.figcaption
            className="flex items-center justify-center font-display font-medium"
            {...reveal(0.6, { opacity: 0, y: 10 }, index * 0.1)}
          >
            <span className="font-sans font-bold tracking-[0.14em] text-gold">0{index + 1}</span>
            {step.label}
          </motion.figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function DesignGallery() {
  const reveal = useScrollReveal()
  const rise = { opacity: 0, y: 12 }

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative isolate bg-ivory text-walnut">
      <div className="gallery-shell mx-auto">
        <header className="gallery-header grid">
          <motion.p className="gallery-label" {...reveal(0.4, { opacity: 0 })}>
            {'03   /   UI/UX design'}
          </motion.p>
          <motion.h2 id="gallery-title" className="font-display font-medium tracking-[-0.02em]" {...reveal(0.75, { opacity: 0, y: 24 })}>
            Design <span className="text-copper italic">gallery.</span>
          </motion.h2>
          <motion.p className="gallery-label gallery-meta" {...reveal(0.6, rise, 0.08)}>
            {'Figma   /   Internship'}
          </motion.p>
        </header>
        <motion.div aria-hidden="true" className="h-px origin-left bg-copper" {...reveal(0.6, { scaleX: 0 })} />
        <article className="gallery-project grid items-center" aria-labelledby="event-title">
          <BookingFlow />
          <div className="gallery-info">
            <motion.p className="gallery-label" {...reveal(0.6, rise)}>{'01   /   Mobile app'}</motion.p>
            <motion.h3 id="event-title" className="font-display font-medium" {...reveal(0.6, rise, 0.05)}>
              Event Hub
            </motion.h3>
            <motion.p className="gallery-tagline font-display font-medium tracking-[-0.02em] text-copper italic" {...reveal(0.6, rise, 0.1)}>
              Your Event, One Tap Away.
            </motion.p>
            <motion.p className="gallery-description" {...reveal(0.6, rise, 0.15)}>
              Find an event, choose your seats and show your QR ticket at the door.
            </motion.p>
            <motion.ul className="gallery-tags flex flex-wrap gap-3.5" {...reveal(0.6, rise, 0.2)}>
              <li>UI design</li>
              <li>Prototyping</li>
            </motion.ul>
            <ProjectDialog
              trigger={{
                text: 'View case study',
                className: 'gallery-action',
                animation: reveal(0.6, { opacity: 0, y: 12 }, 0.24),
              }}
              label="Event Hub    /    Case study"
              title="From search to entry"
              source={{
                href: 'https://github.com/SUJAN-36/UI-UX-Internship-project/blob/main/Event%20Hub.fig',
                text: 'View original Figma file',
              }}
            >
              <ol className="grid gap-[22px]">
                {steps.map((step, index) => (
                  <li key={step.label}>
                    <h3 className="mb-1.5 text-base leading-[22px] font-semibold text-bronze">
                      <span aria-hidden="true" className="mr-3">0{index + 1}</span>{step.title}
                    </h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </ProjectDialog>
          </div>
        </article>
      </div>
    </section>
  )
}
