import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import HeroSection from '@/components/HeroSection'
import FAQSection from '@/components/FAQSection'

export const metadata: Metadata = {
  title: 'Old Aberdeen: The Pilgrimage of Wisdom — The Divine Presence in Scotland\'s Oldest University',
  description:
    'Old Aberdeen: where the Divine Presence dwells. Founded in 1495 by Bishop William Elphinstone, the University of Aberdeen centers on King\'s College Chapel, designed as Solomon\'s Temple. Discover how the Shekinah—God\'s presence—threads through the coat of arms, the motto, the chapel\'s architecture, and the treasures of this sacred place.',
  openGraph: {
    title: 'Old Aberdeen: The Pilgrimage of Wisdom — The Divine Presence in Scotland\'s Oldest University',
    description:
      'The entire story of Old Aberdeen points to one truth: the Divine Presence. From the coat of arms (pot of lilies + trinity fish) to King\'s College Chapel (modelled on Solomon\'s Temple) to the sacred treasures within, discover how the Shekinah is woven throughout this ancient university.',
    images: [
      {
        url: '/og-image-home.jpg',
        width: 1200,
        height: 630,
        alt: 'Old Aberdeen: The Pilgrimage of Wisdom — The Divine Presence',
      },
    ],
  },
}

const faqItems = [
  {
    question: 'What is the Divine Presence and why does it matter to Old Aberdeen?',
    answer:
      'The Divine Presence—known in Hebrew as the Shekinah—is God\'s dwelling place among His people. The entire founding vision of Old Aberdeen centers on housing and honoring this presence. The University of Aberdeen was built around King\'s College Chapel, deliberately designed to mirror Solomon\'s Temple, which held the Ark of the Covenant in its Holy of Holies—the dwelling place of the Shekinah. Every symbol, every architectural choice, every date, points to this one great truth: the University of Aberdeen was conceived as a sacred space where the Divine Presence could dwell and be worshipped.',
  },
  {
    question: 'What do the coat of arms symbols mean?',
    answer:
      'The coat of arms of the University of Aberdeen reveals the full mystery. The pot of lilies represents the Virgin Mary, the vessel through whom the Divine entered the world. The three interwoven fish symbolize the Holy Trinity—the very nature of the Godhead. Together, they declare a profound truth: the University exists under the protection of Mary and is dedicated to understanding and worshipping the Triune God. This is not decoration; it is theology. The motto itself, "Initium Sapientiae timor Domini" (The beginning of wisdom is the fear of the Lord), confirms that all learning flows from reverence for the Divine Presence.',
  },
  {
    question: 'How is King\'s College Chapel connected to Solomon\'s Temple?',
    answer:
      'King\'s College Chapel was deliberately designed to mirror the dimensions and proportions of Solomon\'s Temple, the holiest sanctuary of the Old Testament. Solomon\'s Temple housed the Ark of the Covenant in the Holy of Holies—the dwelling place of God\'s Shekinah. Construction of the chapel began on April 2, 1500, a date deliberately chosen to echo the biblical date when masons began building Solomon\'s Temple. The chapel was originally named "The Holy Virgin in Nativity," connecting Mary to the Divine Presence that dwells within the chapel. In this architectural choice lies the founders\' belief that the University of Aberdeen itself was a dwelling place of the Divine—a Temple for modern times.',
  },
  {
    question: 'What happened to the Mercat Cross and what does it symbolize?',
    answer:
      'The Mercat Cross of Old Aberdeen, dating to around 1540, originally bore the image of the Virgin Mary—the one through whom the Divine entered the world. During the Reformation (1560) and Civil Wars (1640), these sacred symbols were destroyed. The cross was sold in 1789, lost to history. But in 1841, it was rediscovered; in 1993, it was restored to its place in Old Aberdeen. The destruction and recovery of the Mercat Cross mirrors the story of Old Aberdeen itself: a place founded on deep faith in the Divine Presence, threatened by forces opposed to that faith, yet enduring through centuries.',
  },
  {
    question: 'Can I visit Old Aberdeen and encounter the Divine Presence?',
    answer:
      'Yes. King\'s College Chapel and the University of Aberdeen campus welcome visitors throughout the year. Walking through Old Aberdeen\'s ancient streets, you walk where Bishop Elphinstone walked—a man who believed that wisdom begins with reverence for God. The chapel, with its Douglas Strachan stained glass windows, creates an atmosphere charged with spiritual presence. The treasures within—the Aberdeen Bestiary, the Breviary, the pelican window—all point toward the truth that Old Aberdeen is a place where the sacred and the academic converge. Visit with the awareness that you are treading on ground set apart for the glory of God.',
  },
]

const contentCards = [
  {
    title: 'The Founding',
    subtitle: 'The Divine Presence & the Papal Bull of 1495',
    description:
      'Discover how the coat of arms encodes the Divine Presence—the pot of lilies (Virgin Mary) and three interwoven fish (Trinity). Learn how the Mercat Cross bore the image of Mary before being destroyed and recovered.',
    href: '/founding',
    icon: '📜',
  },
  {
    title: 'King\'s College Chapel',
    subtitle: 'Solomon\'s Temple Reborn—The Dwelling Place of God',
    description:
      'Explore how the chapel mirrors Solomon\'s Temple, housing the presence of God as the Ark housed the Shekinah. Discover the Eucharist theology connecting the Bread of the Presence to Christ\'s sacrifice.',
    href: '/kings-college-chapel',
    icon: '⛪',
  },
  {
    title: 'Sacred Treasures',
    subtitle: 'The Pelican, the Bestiary & the Shekinah\'s Symbols',
    description:
      'Uncover how Douglas Strachan\'s pelican window, the Aberdeen Bestiary, and Scotland\'s first printed Breviary all transmit the knowledge of the Divine Presence through art, symbol, and sacred text.',
    href: '/treasures',
    icon: '💎',
  },
  {
    title: 'The Wolf',
    subtitle: 'When Wisdom Meets Its Rivals',
    description:
      'Examine the darker philosophies that rival the Divine Presence narrative—from Machiavelli\'s amoral power to the Fabian Society\'s hidden strategies. A sobering contrast to Old Aberdeen\'s sacred vision.',
    href: '/wolf-in-sheeps-clothing',
    icon: '🐺',
  },
]

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Old Aberdeen: The Pilgrimage of Wisdom — The Divine Presence',
            url: 'https://old-aberdeen.com',
            description:
              'Old Aberdeen centers on a singular truth: the Divine Presence (Shekinah). The University of Aberdeen, founded in 1495, was built around King\'s College Chapel, deliberately modelled on Solomon\'s Temple. Discover how every symbol, every date, every treasure points to the dwelling place of God.',
            publisher: {
              '@type': 'Organization',
              name: 'Old Aberdeen: The Pilgrimage of Wisdom',
            },
          }),
        }}
      />

      <HeroSection
        title="Old Aberdeen"
        subtitle="The Pilgrimage of Wisdom — The Divine Presence"
        backgroundImage="/images/kings-college-gateway-arch.jpg"
      />

      <section className="py-16 md:py-24 bg-cream-100">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xl md:text-2xl leading-relaxed text-stone-800 mb-6 font-serif">
            There is one thread that weaves through every stone, every symbol, every moment in Old Aberdeen's history: the Divine Presence. The Shekinah—the dwelling place of God. In 1495, when Pope Alexander VI's papal bull authorized the University of Aberdeen, and when Bishop William Elphinstone laid out his vision, they were not building an ordinary university. They were building a Temple.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-stone-700 mb-6">
            King's College Chapel was deliberately designed to mirror Solomon's Temple—the holiest sanctuary where the Ark of the Covenant held the Shekinah. Construction began on April 2, 1500, deliberately chosen to echo the biblical date when masons began building Solomon's Temple. The coat of arms bears the pot of lilies (the Virgin Mary through whom the Divine entered the world) and three interwoven fish (the Trinity—the very nature of God). The university's motto declares it: "Initium Sapientiae timor Domini"—the beginning of wisdom is the fear of the Lord. Fear not of punishment, but of reverence before the Divine.
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-stone-700 mb-6">
            What unfolds across these pages is the story of how Old Aberdeen became, and remains, a pilgrimage into the mystery of the Divine Presence. Every treasure—the Douglas Strachan windows with their pelican symbol of Christ's sacrifice, the medieval Aberdeen Bestiary with its spiritual reading of creation, Scotland's first printed book (the Breviary)—all point toward one truth. This place was built to house the holy. Walk these ancient streets with the knowledge that you walk on sacred ground.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mb-8 text-center">
            The Divine Presence Revealed
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 text-center mb-8">
            The coat of arms of the University of Aberdeen reveals the central mystery. Every symbol encodes a truth about God's presence dwelling among His people.
          </p>
          <div className="flex justify-center mb-8">
            <div className="w-full max-w-md">
              <Image
                src="/images/lilies-fish-trinity-crest.jpg"
                alt="The coat of arms: pot of lilies, three interwoven fish, and symbols of the Divine Presence"
                width={400}
                height={400}
                className="w-full h-auto rounded-lg shadow-lg"
                priority
              />
            </div>
          </div>
          <div className="prose prose-stone max-w-none">
            <h3 className="text-2xl font-serif font-bold text-navy-800 mb-4">The Three Symbols:</h3>
            <ul className="space-y-4 text-lg text-stone-700">
              <li><strong>The Pot of Lilies:</strong> The Virgin Mary, the vessel through whom the Divine Presence entered the world. The lilies represent purity and her role as Mother of God. Old Aberdeen places itself under her protection and intercessory care.</li>
              <li><strong>The Three Interwoven Fish:</strong> The Holy Trinity and the ancient Christian symbol Ichthys (Jesus Christ, Son of God). These are not three separate entities but three interwoven as one—the mystery of the Trinity, the nature of the Godhead that can only be understood through faith and revelation.</li>
              <li><strong>The Divine Presence Within:</strong> These symbols declare that the University of Aberdeen exists for one purpose: to grow in the knowledge and worship of the Triune God, whose presence dwells in this place, protected by Mary, revealed through Christ, sanctified by the Spirit.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-800 mb-4 text-center">
            Follow the Thread
          </h2>
          <p className="text-lg text-stone-600 text-center mb-12 max-w-2xl mx-auto">
            Each page traces one thread of the Divine Presence through Old Aberdeen's history, architecture, art, and treasures. Follow them all to understand the complete vision.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {contentCards.map((card, index) => (
              <Link key={index} href={card.href}>
                <div className="heritage-card h-full">
                  <div className="text-4xl mb-4">{card.icon}</div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-navy-800 mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm md:text-base text-cream-600 font-serif font-semibold mb-4">
                    {card.subtitle}
                  </p>
                  <p className="text-stone-700 leading-relaxed mb-4">
                    {card.description}
                  </p>
                  <span className="inline-block text-navy-800 font-semibold underline decoration-cream-500 decoration-2 underline-offset-2 hover:text-cream-600 transition-colors">
                    Read More →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FAQSection items={faqItems} />
    </>
  )
}
