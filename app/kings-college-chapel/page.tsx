import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import FAQSection from '@/components/FAQSection'
import ArticleSchema from '@/components/ArticleSchema'

export const metadata: Metadata = {
  title: "King's College Chapel Aberdeen: Built as Solomon's Temple to House the Divine Presence",
  description:
    "King's College Chapel was designed to mirror Solomon's Temple—which housed the Ark of the Covenant in the Holy of Holies, the dwelling place of God's Shekinah. Construction began April 2, 1500, deliberately chosen to echo the biblical date when masons began Solomon's Temple. Discover the Divine Presence thesis.",
  keywords: [
    "King's College Chapel",
    "Solomon's Temple architecture",
    "Holy of Holies Shekinah",
    'Divine Presence dwelling',
    'Aberdeen chapel',
    'Douglas Strachan windows',
    'Bishop Elphinstone',
    'St Bernard Clairvaux Eucharist',
    'Bread of Presence theology',
    'Bishop Hugh Gilbert sermon',
  ],
  openGraph: {
    title: "King's College Chapel: Built as Solomon's Temple to House the Divine Presence",
    description:
      'This chapel mirrors Solomon\'s Temple not as metaphor but in actual proportions. The Holy of Holies housed the Ark of the Covenant, the dwelling place of God\'s Shekinah. King\'s College Chapel—the spiritual engine of Old Aberdeen—continues that sacred function in modern times.',
    images: [
      {
        url: '/og-image-chapel.jpg',
        width: 1200,
        height: 630,
        alt: "King's College Chapel — The Dwelling Place of the Divine Presence",
      },
    ],
  },
}

const faqItems = [
  {
    question: "Why was King's College Chapel designed to mirror Solomon's Temple?",
    answer:
      "This was not an arbitrary architectural choice. Solomon's Temple was the holiest place in Old Testament Israel—not merely a place of worship, but the actual dwelling place of God's Shekinah, the Divine Presence. The Ark of the Covenant rested in its Holy of Holies. By deliberately designing King's College Chapel to mirror Solomon's Temple's dimensions and proportions, Elphinstone and his architects made an audacious theological claim: this chapel, too, is a Temple. In this place, the Divine Presence dwells. In this place, the veil between heaven and earth grows thin. The University of Aberdeen was not built as a secular institution that happens to have a chapel. It was built around a Temple, as the visible expression of reverence before God.",
  },
  {
    question: 'Why did construction begin on April 2, 1500?',
    answer:
      "This specific date was not chosen randomly. April 2, 1500, was deliberately selected to correspond with the biblical date when masons began building Solomon's Temple. This choice reveals the theological consciousness of Elphinstone and his colleagues. They understood that every detail mattered—that the date itself should connect Old Aberdeen to the biblical narrative of the Temple. By beginning on a date tied to Solomon's Temple, they declared: we are not merely erecting a building; we are participating in sacred history. We are recreating in Scotland what God ordained in ancient Israel. The date announces that this place is set apart, that the passage of time itself is sanctified by this undertaking.",
  },
  {
    question: 'What is the deep connection between the Eucharist and Solomon\'s Bread of the Presence?',
    answer:
      "Saint Bernard of Clairvaux taught that the Eucharist is the fulfillment of the Bread of the Presence. In Solomon's Temple, twelve loaves of bread rested before the Lord in the Holy of Holies—bread placed literally in the presence of God, symbolizing the eternal covenant between the Almighty and His people. In Christian theology, Christ is the true Bread of Life. The Eucharist—the consecrated bread—is not merely a memorial of Christ's sacrifice but an actual participation in His redemptive work. King's College Chapel's design embodies this theology: the chapel is Solomon's Temple reborn in Christian form. The altar is the new Holy of Holies. The Eucharist celebrated there is the continuation and fulfillment of the ancient Bread of the Presence. When a believer receives the Eucharist at the altar of King's College Chapel, he receives what all history points toward—the Body of Christ, the Bread of Life, the ultimate Presence of God.",
  },
  {
    question: 'What did Bishop Hugh Gilbert say about the chapel on Founders\' Day 2023?',
    answer:
      "Bishop Hugh Gilbert, the Bishop of Aberdeen and Orkney, delivered a sermon on Founders' Day 2023 that cut to the heart of the chapel's meaning. He affirmed that it cannot be a coincidence that Elphinstone built a chapel that mirrors Solomon's Temple in dimensions. This recognition—from a twentieth-century bishop speaking to a modern congregation—testifies that the theological vision embedded in the chapel's architecture continues to speak across the centuries. The chapel is not merely a historical curiosity but a living witness to truths about God's presence that transcend historical periods. In our modern, skeptical age, the chapel stands as a defiant proclamation: this place was built as a dwelling for the Divine, and that truth remains vital.",
  },
  {
    question: 'What does the Holy of Holies symbolism teach us?',
    answer:
      "The Holy of Holies was the innermost sanctum of Solomon's Temple, hidden behind a veil, accessible only to the high priest once yearly. It contained the Ark of the Covenant—not merely a box, but the physical sign of God's covenant with His people, the resting place of His Shekinah. The veil separating the Holy of Holies from the outer world represented the vast distance between God's holiness and human sinfulness. Yet Christ's sacrifice tore that veil (Matthew 27:51). In King's College Chapel, the chancel and altar represent the Holy of Holies. When believers approach the altar to receive the Eucharist, they approach the threshold of heaven. The Eucharist is the moment when the veil is parted, when fallen humanity is granted access to the Divine Presence through Christ's sacrifice. Every Eucharist celebrated at the altar of King's College Chapel recapitulates this truth: we are no longer separated from God; through Christ, we commune with the Divine.",
  },
]

export default function KingsCollegeChapelPage() {
  return (
    <>
      <ArticleSchema
        headline="King's College Chapel Aberdeen: Modelled on Solomon's Temple"
        description="Explore the theological symbolism of King's College Chapel, its architectural connection to Solomon's Temple, the Douglas Strachan windows, and the Eucharist theology that shaped this sacred space."
        image="/og-image-chapel.jpg"
      />

      <HeroSection
        title="King's College Chapel"
        subtitle="Solomon's Temple Reborn — The Dwelling Place of God"
      
        backgroundImage="/images/new-kings-1912-gateway.jpg"
      />

      <section className="py-16 md:py-24 bg-cream-100">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xl md:text-2xl leading-relaxed text-stone-800 mb-6 font-serif">
            Standing at the heart of Old Aberdeen is a truth carved in stone and mortar: the Divine Presence dwells here. King's College Chapel, originally named "The Holy Virgin in Nativity," was built as a Temple—not a building that happens to contain worship, but a sacred space deliberately designed to mirror the very proportions and sacred functions of Solomon's Temple in ancient Israel. Construction began on April 2, 1500, a date deliberately chosen to echo the biblical date when masons began Solomon's Temple. This is the spiritual engine of Old Aberdeen, the reason the university exists.
          </p>
          <figure className="my-12 rounded-lg overflow-hidden shadow-lg">
            <Image src="/images/chapel-foundation-inscription.jpg" alt="Latin foundation inscription carved into the wall of King's College Chapel, recording the construction date of 2 April 1500" width={1600} height={690} className="w-full h-auto" />
            <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The foundation inscription on King&apos;s College Chapel — recording that on 2 April 1500, by the grace of King James IV, the masons began to build this eminent college.</figcaption>
          </figure>


          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            Not a Church, But a Temple: The Shekinah Dwelling
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            There is a profound difference between a church and a Temple. A church is a building where people gather to worship God. A Temple, in Old Testament understanding, is more: it is the dwelling place of God Himself. The Shekinah—God's actual presence—rested in Solomon's Temple, particularly in the Holy of Holies, above the Ark of the Covenant. This was not metaphorical. The Jewish people believed God literally dwelt in that place.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            When Elphinstone and his architects designed King's College Chapel to mirror Solomon's Temple, they were making this same audacious claim: the Divine Presence dwells here. Not as metaphor, not as sentiment, but as reality. When a believer enters King's College Chapel, he enters a space set apart for the dwelling of God. The University of Aberdeen was not built around a chapel. It was built around a Temple, because all learning, all wisdom, flows from reverence before the Divine Presence.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The choice of April 2, 1500, for the foundation stone reinforces this vision. This date was not arbitrary. It corresponds to the biblical date when masons began Solomon's Temple. By choosing this date, Elphinstone and his colleagues declared: we are not merely erecting a building. We are participating in sacred history, continuing what God ordained centuries before in Jerusalem. Time itself, on this particular date, becomes hallowed. The Divine presence witnesses not only to what is being built but to when it is being built.
          </p>

          <div className="pull-quote">
            In the Eucharist celebrated at King's College Chapel, the veil between heaven and earth is rent. The Divine Presence, which dwelt above the Ark of the Covenant in Solomon's Temple, now touches the lips of every believer in the form of the Body of Christ.
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Theology of the Eucharist: From Solomon's Bread to Christ's Body
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            At the heart of King's College Chapel's theology lies a truth articulated by Saint Bernard of Clairvaux: the Eucharist is the fulfillment of the Bread of the Presence. In Solomon's Temple, twelve loaves of bread rested perpetually before the Lord in the Holy of Holies. These were not ordinary bread but sacred bread, placed literally in the presence of the Almighty. Only the high priest dared approach it.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            This Bread of the Presence represented the covenant between God and His people. It symbolized God's eternal commitment to sustain His people, to provide for them, to remain with them. Yet it also emphasized distance: only one man, once a year, could approach the Bread in God's Presence.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Then came Christ. The veil of the Temple was torn open at Christ's crucifixion (Matthew 27:51). The barrier between humanity and God was destroyed. Christ declared Himself the Bread of Life. The Eucharist—the consecrated bread and wine of the Christian liturgy—became the new Bread of the Presence. Now, not merely one priest once yearly, but all believers can approach the Divine. Now, the Bread of the Presence is offered to all, and all may partake.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            King's College Chapel was designed with this theology at its heart. The chapel is Solomon's Temple. The altar is the Holy of Holies. The Eucharist celebrated there is the continuation of the Bread of the Presence, but transformed, spiritualized, universalized. When a student of Aberdeen receives the Eucharist at the altar of King's College Chapel, he stands where the high priest stood before God. He receives what all history pointed toward: the Body of Christ, the true Bread of Life, the fullness of the Divine Presence made available through grace.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            Bishop Hugh Gilbert's Confirmation: A Modern Witness
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            On Founders' Day 2023, Bishop Hugh Gilbert, the current Bishop of Aberdeen and Orkney in the Scottish Episcopal Church, delivered a sermon that cut to the heart of King's College Chapel's mystery. He declared: "It can't be a coincidence that Elphinstone built a chapel that mirrored the dimensions of King Solomon's Temple." Here, in the twenty-first century, a bishop of the modern Church affirmed what Elphinstone understood in 1500: this chapel is not one building among many. It is a deliberate and sustained theological statement. The design itself proclaims truth about the Divine Presence.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Bishop Gilbert's affirmation matters profoundly. It means that the theological vision embedded in King's College Chapel does not belong merely to the sixteenth century. It speaks to every age. For five hundred years, this chapel has witnessed to the truth that the Divine Presence dwells in this place, that here, heaven and earth meet, that here, in the Eucharist, believers commune with God. And a modern bishop, looking at the chapel with the eyes of faith, sees what Elphinstone saw: a Temple, set apart for the glory of God, built to house the Holy.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/heraldic-ceiling-painting.jpg" alt="Painted ceiling in King's College Chapel showing Bishop Elphinstone and clergy figures in ceremonial robes" width={1600} height={1200} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The painted ceiling — Bishop Elphinstone depicted among the clergy, bearing witness to the sacred purpose of this place.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/heraldic-arms-big-three.jpg" alt="Three heraldic arms after conservation: Charles V, Pope Leo X, and King James V" width={1600} height={909} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The &quot;Big Three&quot; heraldic arms after conservation — Charles V, Pope Leo X, and King James V — the powers that shaped this chapel&apos;s world.</figcaption>
            </figure>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Crown of the Chapel: Douglas Strachan&apos;s Windows
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            If the architecture of King's College Chapel represents medieval theological vision, the stained glass windows by Douglas Strachan represent a later age's attempt to reclaim that vision. Strachan, born in Aberdeen in 1875, was a master of his craft, and his seven windows (created between 1903 and 1938) stand as monuments of twentieth-century ecclesiastical art.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            These windows do more than admit light; they transform it. They filter the ordinary daylight into colored radiance, creating an atmosphere charged with spiritual presence. Strachan's designs draw on biblical imagery, ecclesiastical tradition, and the symbolism of saints and virtues. Each window tells a story and illuminates a spiritual truth, so that to sit in the chapel surrounded by these windows is to be immersed in a visual theology.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Tomb of Bishop Elphinstone
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Within King's College Chapel lies the tomb of Bishop William Elphinstone, the founder of the University of Aberdeen. Here, in the very chapel he would have envisioned as part of his great work, the visionary churchman rests. His burial in this sacred space connects past to present, reminds us that the structures and institutions we create can outlast us, and speaks to the continuity of faith and learning across the centuries.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            New King's: Alexander Marshall Mackenzie's Vision
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            In 1912, the celebrated Scottish architect Alexander Marshall Mackenzie added New King's to the chapel precinct. This addition provided residential accommodation for students while maintaining architectural harmony with the historic chapel. Mackenzie's New King's testifies to the chapel's enduring importance as the spiritual heart of the university. The project was significantly supported by Andrew Carnegie, the Scottish-born industrialist whose philanthropy shaped institutions throughout the British Isles and America.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Carnegie's support of the expansion reflected a recognition that King's College Chapel, though ancient, remained vital to the university's identity. The chapel was not a relic to be preserved in amber but a living center of spiritual and intellectual life, worthy of continued investment and care.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Continuing Pilgrimage
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            King's College Chapel represents a continuity of faith, learning, and meaning that stretches from ancient Israel through medieval Christendom to the present day. Its design mirrors Solomon's Temple not as historical recreation but as theological claim: that sacred space endures, that the divine presence remains accessible through liturgy and sacrament, and that human learning and spiritual devotion are not opposed but intimately connected.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            In an age of skepticism about institutions and meaning, King's College Chapel stands as a counter-witness: that it is possible to build something that lasts, that speaks across centuries, and that connects each generation of believers to the great inheritance of Christian faith.
          </p>

          <div className="mt-12 pt-8 border-t border-stone-200">
            <p className="text-stone-600 italic">
              Discover more about the artistic treasures that illuminate the chapel in{' '}
              <Link href="/treasures" className="text-navy-800 underline decoration-cream-500">
                Treasures of Aberdeen
              </Link>
              .
            </p>
          </div>
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/elphinstone-tomb.jpg" alt="The tomb of Bishop Elphinstone inside King's College Chapel, inscribed GULIELMUS ELPHINSTONE EPS ABERDON" width={1600} height={983} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The tomb of Bishop Elphinstone within King&apos;s College Chapel — GULIELMUS ELPHINSTONE EPS ABERDON.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/new-kings-1912-gateway.jpg" alt="The 1912 New King's gateway and building designed by Alexander Marshall Mackenzie" width={1600} height={1090} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The New King&apos;s (1912) — the heraldic gateway designed by Alexander Marshall Mackenzie, funded by Andrew Carnegie.</figcaption>
            </figure>
          </div>
</div>
      </section>

      <FAQSection items={faqItems} />
    </>
  )
}
