import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import FAQSection from '@/components/FAQSection'
import ArticleSchema from '@/components/ArticleSchema'

export const metadata: Metadata = {
  title: 'How Aberdeen University Was Founded in 1495 | The Papal Bull, Bishop Elphinstone & the Pursuit of Divine Wisdom',
  description:
    'The founding of Aberdeen University was driven by a single vision: to create a dwelling place for the Divine Presence. The coat of arms reveals the mystery—the pot of lilies (Virgin Mary) and three interwoven fish (Trinity). The Mercat Cross, originally bearing Mary\'s image, stood as witness. Discover how every symbol points to the Shekinah.',
  keywords: [
    'Aberdeen University founding',
    'Divine Presence Shekinah',
    'Bishop William Elphinstone',
    'King James IV',
    'Pope Alexander VI papal bull',
    'coat of arms lilies fish trinity',
    'Mercat Cross Aberdeen',
    'virgin mary symbols',
    'initium sapientiae timor domini',
  ],
  openGraph: {
    title: 'How Aberdeen University Was Founded in 1495 | The Papal Bull & Divine Presence',
    description:
      'The entire founding vision centers on one truth: the Divine Presence. The coat of arms encodes Mary (pot of lilies) and the Trinity (three interwoven fish). The Mercat Cross bore Mary\'s image. Every symbol points to the Shekinah dwelling in Old Aberdeen.',
    images: [
      {
        url: '/og-image-founding.jpg',
        width: 1200,
        height: 630,
        alt: 'The Founding of Aberdeen University — Divine Presence',
      },
    ],
  },
}

const faqItems = [
  {
    question: 'Who was Bishop William Elphinstone?',
    answer:
      'William Elphinstone (1431-1514) was more than a clergyman—he was a visionary who understood that wisdom begins with reverence for God. Educated at the University of Paris, he traveled throughout Europe and grasped the transformative power of faith-centered learning. His entire life\'s work was devoted to one goal: creating a place where the Divine Presence could be honored through the pursuit of wisdom. He was Lord High Chancellor of Scotland, but his greatest achievement was founding the University of Aberdeen as a Temple to the Lord.',
  },
  {
    question: 'Why does the coat of arms contain the Virgin Mary and the Trinity?',
    answer:
      'The coat of arms reveals the central mystery of Old Aberdeen\'s founding vision. The pot of lilies represents the Virgin Mary—the woman through whom God the Son entered the world. This is not mere Marian devotion; it is a statement about how the Divine enters creation. The three interwoven fish symbolize the Holy Trinity—the three-in-one nature of God (Father, Son, Holy Spirit). Together, these symbols declare: the University exists to understand and worship the God who revealed Himself through Mary and who eternally subsists as Trinity. Every stone, every course of the university flows from this theological foundation.',
  },
  {
    question: 'What does "Initium Sapientiae timor Domini" mean and why is it the university motto?',
    answer:
      '"The beginning of wisdom is the fear of the Lord"—not fear of punishment, but awe before the Divine Presence. This motto encapsulates Old Aberdeen\'s entire philosophy. All learning—whether theology, philosophy, medicine, or law—flows from reverence before God. The university was not founded to pursue knowledge for its own sake, but to understand creation as God\'s work and to develop wisdom that serves both faith and the common good. This motto distinguishes Old Aberdeen from purely secular learning: every discipline leads back to the Divine.',
  },
  {
    question: 'Why did the Mercat Cross originally bear the image of the Virgin Mary?',
    answer:
      'The Mercat Cross of Old Aberdeen, dating to around 1540, bore the image of the Virgin Mary—the vessel through whom the Divine became incarnate. This was not merely civic decoration. It was a public declaration that Old Aberdeen, though a center of commerce and learning, placed itself under Mary\'s protection and intercessory care. The cross stood in the streets where scholars and merchants moved, declaring to all who saw it: in this place, worldly affairs are subsumed under the greater reality of God\'s presence and Mary\'s intercession.',
  },
  {
    question: 'What happened to the Mercat Cross—and what does its fate teach us?',
    answer:
      'The Mercat Cross stood until the Reformation (1560), when iconoclasm destroyed or defaced many religious symbols. It was further damaged in the Civil Wars (1640). Sold in 1789 during an era when historical monuments were less valued, it seemed lost. But in 1841, it was rediscovered; in 1993, it was restored. This cycle—destruction, loss, rediscovery, restoration—mirrors Old Aberdeen\'s own journey. Forces arose to destroy the evidence of faith and the Divine Presence. Yet through centuries, the sacred symbols endure. The Mercat Cross stands today as testimony that what is rooted in the Divine cannot be permanently erased.',
  },
]

export default function FoundingPage() {
  return (
    <>
      <ArticleSchema
        headline="How Aberdeen University Was Founded in 1495 | Bishop Elphinstone & King James IV"
        description="Explore the papal bull, King James IV's support, Bishop Elphinstone's vision, and the remarkable founding that created one of the oldest universities in the English-speaking world."
        image="/og-image-founding.jpg"
      />

      <HeroSection
        title="The Founding"
        subtitle="Divine Wisdom & The Pursuit of the Divine Presence"
      
        backgroundImage="/images/papal-bull-1495.jpg"
      />

      <section className="py-16 md:py-24 bg-cream-100">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xl md:text-2xl leading-relaxed text-stone-800 mb-6 font-serif">
            On the 10th of February 1495, Pope Alexander VI issued a papal bull that authorized something far greater than a university. He authorized the creation of a sacred space—a dwelling place for the Divine Presence in the far north of Scotland. Bishop William Elphinstone understood that true learning flows from reverence before God. His vision was to build a Temple where the pursuit of wisdom would always begin with the fear of the Lord.
          </p>

          <figure className="my-12 rounded-lg overflow-hidden shadow-lg">
            <Image src="/images/papal-bull-1495.jpg" alt="The Papal Bull issued by Pope Alexander VI on 10 February 1495, authorizing the founding of the University of Aberdeen" width={1600} height={1200} className="w-full h-auto" />
            <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The Papal Bull of Pope Alexander VI (10 February 1495) — the document that authorized the University of Aberdeen and set in motion the pursuit of Divine Wisdom in Scotland&apos;s north.</figcaption>
          </figure>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Papal Bull: God&apos;s Presence Authorized by Rome
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The papal bull issued by Pope Alexander VI was more than an administrative document. It was an act of the highest ecclesiastical authority, placing the University of Aberdeen under the protection and blessing of the Chair of Peter. Through this document, Old Aberdeen became connected to the great tradition of Christian learning stretching back through the medieval universities and the Church Fathers to Christ himself. The bull declared that in this northern outpost of Christendom, the pursuit of wisdom would be grounded in faith and reverence for the Divine.
          </p>

          <figure className="my-12 rounded-lg overflow-hidden shadow-lg">
            <Image src="/images/bishop-elphinstone-plaque.jpg" alt="Memorial plaque for Bishop William Elphinstone (1431-1514), Bishop of Aberdeen, Lord High Chancellor of Scotland, Founder of the University 1495" width={1600} height={1257} className="w-full h-auto" />
            <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">Bishop William Elphinstone (1431–1514) — Bishop of Aberdeen, Lord High Chancellor of Scotland, Founder of the University.</figcaption>
          </figure>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Vision of Bishop Elphinstone
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            William Elphinstone (1431-1514) was not merely a politician or churchman. He was a visionary whose entire life centered on a single conviction: that wisdom begins with the fear of the Lord. Having studied at the University of Paris and traveled throughout Europe, he understood that true learning is not secular knowledge divorced from faith but knowledge grounded in reverence before God. He envisioned a place where young men would come not merely to fill their minds with information but to be formed in virtue and piety.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            With the support of King James IV—a Renaissance king who grasped the spiritual as well as political significance of such an endeavor—Elphinstone petitioned Rome. The papal bull he secured was not merely permission to establish a university but a recognition that this place would be set apart for the glory of God. The University of Aberdeen would be built around a chapel deliberately designed to reflect Solomon's Temple—a structure for housing the Divine Presence in the heart of Scotland.</p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Royal Seal: King James IV's Recognition
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            King James IV (1473-1513), known as the Renaissance king of Scotland, understood something crucial: true power rests in the union of faith and learning. In supporting Elphinstone's vision, James IV was not merely funding an institution. He was declaring that Scotland would be a nation whose heart beat with reverence for the Divine. He recognized that a people centered on the fear of the Lord—wisdom's true beginning—would be stronger, more virtuous, more stable than one grounded in power alone.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The university would train the leaders of Church and State—men whose authority would rest not on force but on wisdom grounded in faith. It was an act of visionary governance: nation-building through the pursuit of Divine wisdom.
          </p>

          <div className="pull-quote">
            "Initium Sapientiae timor Domini" — The beginning of wisdom is the fear of the Lord
          </div>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            This motto, taken from the Book of Proverbs, reveals the entire philosophy underlying Old Aberdeen's founding. Learning is never divorced from reverence. Theology, philosophy, medicine, law—every discipline is ultimately a way of understanding God's creation and God's will. A student at Aberdeen would not merely acquire knowledge; he would be formed in a way of seeing the world as God's work, a manifestation of Divine wisdom and order. To study natural philosophy was to study God's handiwork. To study law was to understand justice as a reflection of Divine order. To study medicine was to participate in God's healing work among His people.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/coat-of-arms-closeup.jpg" alt="Close-up of the University of Aberdeen coat of arms showing the Non Confundar motto" width={1600} height={1200} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The coat of arms — &quot;Non Confundar&quot; (I shall not be confounded).</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/lilies-fish-trinity-crest.jpg" alt="The pot of lilies with three interwoven fish — the Virgin Mary and the Trinity — the university crest" width={1600} height={1429} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The pot of lilies (Virgin Mary), the open book, and the three interwoven fish (the Trinity) — the Divine Presence encoded in heraldry.</figcaption>
            </figure>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Coat of Arms: The Divine Presence Encoded
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The coat of arms granted to the University of Aberdeen is not decoration. It is theology carved in stone and blazoned on parchment. It reveals the profound mystery that lies at Old Aberdeen's heart. Within the shield: a pot of lilies and three interwoven fish. These are not arbitrary symbols but a theological declaration so profound it encompasses the entire mystery of God's existence and God's relation to humanity.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The pot of lilies represents the Virgin Mary. But why Mary? Because in Mary, the Divine Presence entered the world. She is the vessel through whom God became incarnate. By placing her symbol at the center of the university's coat of arms, Elphinstone declared: the University of Aberdeen exists under Mary's protection and in recognition of the supreme mystery—that the Infinite entered the finite through a young woman, that the God who "the heavens cannot contain" dwelt in Mary's womb. Every scholar and every student of Old Aberdeen places himself under this protection and acknowledges this mystery.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The three interwoven fish form the Ichthys Trinity—an ancient Christian symbol. In early Christian art and symbolism, the fish represented Christ (from the acrostic Ichthys: Iesous CHristos THeoU hYioS—Jesus Christ, Son of God). But three interwoven fish declare something still more profound: the Mystery of the Trinity itself. Father, Son, and Holy Spirit—three persons eternally distinct, yet eternally united as one God. This is the source and summit of all theological understanding. To study at Aberdeen is to place oneself in school before this infinite mystery: a God who is simultaneously three and one, justice and mercy, transcendent and intimate.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Together, the lilies and fish declare the complete revelation: the Virgin Mary through whom the Divine entered the world, and the Trinitarian nature of that Divine Being. The University of Aberdeen was founded in service to this truth and in reverence before this mystery. Every student who ever walked these ancient streets entered a community devoted to understanding and worshipping the God revealed through Mary and existing eternally as Trinity.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Mercat Cross: Mary&apos;s Image in the Streets
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/mercat-cross.jpg" alt="The Mercat Cross standing in the streets of Old Aberdeen" width={1600} height={1200} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The Mercat Cross of Old Aberdeen — once bearing the image of the Virgin Mary.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/old-aberdeen-townhouse.jpg" alt="The Old Townhouse of Old Aberdeen with cobblestone streets" width={1600} height={1368} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The Old Townhouse — civic heart of Old Aberdeen.</figcaption>
            </figure>
          </div>

          <h2 className="hidden">
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Dating to approximately 1540, the Mercat Cross of Old Aberdeen stood as far more than a symbol of civic authority. It bore the image of the Virgin Mary—a public declaration that in Old Aberdeen, all earthly commerce and learning were subordinate to a higher reality. The merchant conducting trade in the marketplace, the scholar passing through the streets—all saw Mary's image presiding over the square, reminding them that this place belonged to the Mother of God. The Mercat Cross declared to all who passed: in Old Aberdeen, faith precedes all other matters. Here, the Divine takes precedence over the commercial and the mundane.
          </p>

          <div className="timeline-item">
            <div className="timeline-item-date">~1540</div>
            <div className="timeline-item-description">
              The Mercat Cross of Old Aberdeen constructed, symbolizing civic authority and market rights.
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-item-date">1560</div>
            <div className="timeline-item-description">
              The Reformation reaches Scotland. Destruction and iconoclasm threaten the religious symbols of Old Aberdeen.
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-item-date">1640</div>
            <div className="timeline-item-description">
              The Civil Wars ravage Scotland. Further damage to the Mercat Cross and other monuments.
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-item-date">1789</div>
            <div className="timeline-item-description">
              The remnants of the Mercat Cross are sold, seemingly lost to history.
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-item-date">1841</div>
            <div className="timeline-item-description">
              The remains of the Mercat Cross are rediscovered, awakening interest in Old Aberdeen's heritage.
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-item-date">1993</div>
            <div className="timeline-item-description">
              The Mercat Cross is restored to its prominent position in Old Aberdeen, standing once again as a monument to resilience.
            </div>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            Destruction and Endurance
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The history of the Mercat Cross reveals the precarious nature of symbols and institutions built on faith. The Reformation of 1560 brought iconoclasm. The very image of Mary that had presided over Old Aberdeen's marketplace was defaced or destroyed. The Civil Wars of 1640 brought further destruction. Forces arose to erase the visual manifestation of Old Aberdeen's faith and devotion. By 1789, the Cross—or what remained of it—was sold, seemingly lost forever.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Yet this is not the end of the story. In 1841, the scattered remnants of the Mercat Cross were discovered. In 1993, it was restored to its place in Old Aberdeen's streets. This cycle—creation, destruction, loss, rediscovery, restoration—mirrors Old Aberdeen's own spiritual history. What is built on the Divine Presence cannot ultimately be destroyed. What the enemies of faith defaced, providence restores. The Mercat Cross, standing once again in Old Aberdeen, witnesses to the truth that faith and the symbols of faith are resilient. They may be attacked, may be lost, but cannot be permanently erased.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            A Vision That Endures
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Today, more than five centuries after Bishop Elphinstone petitioned Rome, the University of Aberdeen stands as testimony to a vision grounded in the Divine Presence. The University was not built on power or politics alone. It was built on the conviction that wisdom begins with the fear of the Lord, that the Virgin Mary intercedes for all who learn within its walls, that the Trinity—the very nature of God—is the source and summit of all understanding.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The founding of Aberdeen University was not a merely academic event. It was a spiritual act—a declaration that Scotland would place itself under the protection of Mary and in service to the Triune God. It was a statement that at the far edge of Christendom, in the northern reaches of Scotland, a people would arise who grounded their pursuit of knowledge in reverence before the Divine. Every scholar who enters the University of Aberdeen enters an institution whose coat of arms proclaims what its founders believed: that in Mary, the Divine Presence entered the world; that in the Trinity, the nature of that Divine is eternally revealed. And therefore, the beginning of all wisdom is the fear of the Lord.
          </p>

          <div className="mt-12 pt-8 border-t border-stone-200">
            <p className="text-stone-600 italic">
              Explore more about the physical and spiritual embodiment of this founding vision in{' '}
              <Link href="/kings-college-chapel" className="text-navy-800 underline decoration-cream-500">
                King's College Chapel
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <FAQSection items={faqItems} />
    </>
  )
}
