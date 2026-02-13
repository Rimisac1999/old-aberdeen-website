import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import FAQSection from '@/components/FAQSection'
import ArticleSchema from '@/components/ArticleSchema'

export const metadata: Metadata = {
  title: 'Douglas Strachan\'s Pelican Window & the Aberdeen Bestiary | Sacred Treasures Encoding the Divine Presence',
  description:
    'Old Aberdeen\'s treasures—the pelican window (Christ\'s sacrifice), the Aberdeen Bestiary (spiritual reading of creation), Scotland\'s first printed Breviary—all encode and transmit knowledge of the Divine Presence. Discover how art, symbol, and sacred text point toward the Shekinah.',
  keywords: [
    'Douglas Strachan stained glass',
    'pelican symbol Christ sacrifice',
    'Aberdeen Bestiary medieval theology',
    'Aberdeen Breviary Scotland first book',
    'ecclesiastical art divine presence',
    'sacred treasures Old Aberdeen',
    'Shekinah symbols medieval manuscript',
    'Bishop Elphinstone printing press',
  ],
  openGraph: {
    title: 'Sacred Treasures: The Pelican Window & Aberdeen Bestiary Encode the Divine Presence',
    description:
      'Every treasure of Old Aberdeen—the pelican feeding its young with its blood (Christ\'s sacrifice), the medieval Bestiary (creation as theology), the first printed Breviary—all point toward one truth: the dwelling place of God among His people.',
    images: [
      {
        url: '/og-image-treasures.jpg',
        width: 1200,
        height: 630,
        alt: 'Sacred Treasures of Aberdeen — Divine Presence',
      },
    ],
  },
}

const faqItems = [
  {
    question: 'What is the Aberdeen Bestiary and why does it matter to the Divine Presence narrative?',
    answer:
      'The Aberdeen Bestiary (circa 1200) is a medieval manuscript that reads nature as theology. Each animal—real or mythical—becomes a window into spiritual truth. The lion represents Christ\'s power; the pelican represents Christ\'s sacrifice. This is not metaphor: the medieval imagination saw God\'s wisdom woven into creation itself. To read the Bestiary is to understand how the Divine Presence works through nature, revealing itself in creatures and seasons. The pelican, in particular—opening its own side to feed its young with its blood—becomes an image of the Eucharist, of Christ\'s self-giving love. Every treasure in Old Aberdeen points toward the Divine Presence. The Bestiary teaches that even in creation, God speaks.',
  },
  {
    question: 'How does Douglas Strachan\'s pelican window transmit the Divine Presence?',
    answer:
      'Douglas Strachan (1875-1950) was born in Aberdeen and spent his greatest genius creating seven windows for King\'s College Chapel (1903-1938). His pelican window is a masterpiece that transforms the medieval Bestiary symbol into modern stained glass. In Strachan\'s window, the pelican opens its own side, feeding its young with its blood—a vivid image of Christ opening His side on the cross, offering His blood for the salvation of all. The window is not merely decoration. It is theology made visible, light transformed into spiritual teaching. When sunlight passes through Strachan\'s colored glass, it becomes more than light—it becomes a proclamation of Christ\'s sacrifice and the Divine Presence at work in redemption.',
  },
  {
    question: 'What was Scotland\'s first printed book and why was it a Breviary?',
    answer:
      'Scotland\'s first printed book was the Aberdeen Breviary (1510)—not a work of secular literature or philosophy, but a liturgical book containing the daily offices of the Church. This choice reveals everything about Old Aberdeen\'s priorities. The printing press had just arrived in Scotland. Bishop Elphinstone, who had brought it, chose to use this revolutionary technology not for secular learning but for the glorification of God. The Breviary contained the prayers and readings through which the Church prays each day. By printing the Breviary, Elphinstone ensured that Scottish believers could participate in the life of prayer that connects all Christendom. Scotland\'s entry into the printed world was an entry into deeper communion with the Divine.',
  },
  {
    question: 'What is the symbolic meaning of the pelican in medieval theology?',
    answer:
      'In medieval Christian symbolism, the pelican is the supreme image of sacrificial love. Medieval bestiaries claimed—incorrectly, but profoundly—that the pelican would wound itself with its beak to feed its starving young with its own blood. Whether or not this occurred in nature mattered less than the spiritual truth it conveyed: that a mother\'s love could express itself in self-giving, even unto death. Applied to Christ, the pelican becomes an image of the Crucifixion. Christ opens His own side (John 19:34), His blood flows out to revive a spiritually dead humanity. In Douglas Strachan\'s pelican window at King\'s College Chapel, this medieval theology is transformed into luminous glass. Believers who gaze upon it encounter a visual proclamation of Christ\'s sacrifice and the Divine Love that flows from the Cross.',
  },
  {
    question: 'How did Bishop Elphinstone bring the printing press to Scotland?',
    answer:
      'In 1507, Bishop William Elphinstone secured permission from King James IV to establish Scotland\'s first printing press. This was not a peripheral achievement; it was central to his vision of transforming Scotland. The printing press was the revolutionary technology of the age—it could disseminate knowledge and faith far more widely than manuscript production. But Elphinstone\'s first printed book was the Aberdeen Breviary (1510), a declaration that Scotland\'s primary concern was not secular learning but prayer, worship, and communion with the Divine. Every copy of the Breviary distributed throughout Scotland represented Elphinstone\'s vision: a nation united through shared prayer, grounded in reverence before God, participating in the life of the Church Universal.',
  },
]

export default function TreasuresPage() {
  return (
    <>
      <ArticleSchema
        headline="Treasures of Aberdeen: Stained Glass, Bestiary & Scotland's First Book"
        description="Discover Douglas Strachan's stained glass masterpieces, the medieval Aberdeen Bestiary, Bishop Elphinstone's printing press, and the Aberdeen Breviary—Scotland's first printed book."
        image="/og-image-treasures.jpg"
      />

      <HeroSection
        title="Sacred Treasures"
        subtitle="Art, Symbol & The Knowledge of the Divine Presence"
      
        backgroundImage="/images/pelican-stained-glass.jpg"
      />

      <section className="py-16 md:py-24 bg-cream-100">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xl md:text-2xl leading-relaxed text-stone-800 mb-6 font-serif">
            Old Aberdeen's treasures are not mere artifacts. They are vessels of meaning, channels through which the Divine Presence is proclaimed, understood, and worshipped. The pelican in Douglas Strachan's stained glass window opens its side, offering its blood to feed the young—a mirror of Christ's sacrifice and the Eucharist. The medieval Aberdeen Bestiary teaches that creation itself is a language through which God speaks. Scotland's first printed book—the Aberdeen Breviary—unites the nation in prayer before the Almighty. Every treasure in Old Aberdeen points toward one truth: the dwelling place of God among His people, the Shekinah made known through art, symbol, and sacred text.
          </p>
          <figure className="my-12 rounded-lg overflow-hidden shadow-lg">
            <Image src="/images/pelican-stained-glass.jpg" alt="Douglas Strachan's pelican stained glass window at King's College Chapel — the pelican opening its side to feed its young with its blood, a symbol of Christ's sacrifice" width={1600} height={1360} className="w-full h-auto" />
            <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">Douglas Strachan&apos;s pelican window at King&apos;s College Chapel — the pelican opening its side to revive its young with its own blood, a mystic symbol of Christ&apos;s sacrifice.</figcaption>
          </figure>


          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            Douglas Strachan: Transmitting the Divine Presence Through Light
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Douglas Strachan (1875-1950) was born in Aberdeen and trained at Gray's School of Art before establishing himself as one of the great ecclesiastical artists of the modern era. He was elected to the Royal Scottish Academy and exhibited at the Royal Academy in London. But his true masterpiece—the work for which he will be remembered—is his seven windows at King's College Chapel (1903-1938). These windows are not mere decoration. They are theology made visible, spiritual truth transformed into colored light.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Strachan possessed a rare gift: he understood that sacred art does not merely decorate space—it teaches and transforms. When light passes through his windows, it becomes more than light. It becomes a proclamation of spiritual truth. His designs drew on biblical imagery, the lives of saints, and the theological tradition of the Church. Each window tells a story and embodies a spiritual principle. To sit in King's College Chapel surrounded by Strachan's windows is to be immersed in a visual theology, to learn through the senses what centuries of faith have proclaimed: that the Divine Presence reveals itself through beauty, and that human creativity at its finest participates in the work of God's revelation.
          </p>

          <div className="timeline-item">
            <div className="timeline-item-date">1875</div>
            <div className="timeline-item-description">
              Douglas Strachan born in Aberdeen. A future master of ecclesiastical art is born into this historic city.
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-item-date">1903-1938</div>
            <div className="timeline-item-description">
              Strachan creates his seven windows at King's College Chapel, establishing his masterwork and transforming the chapel's interior.
            </div>
          </div>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            When light enters King's College Chapel and passes through Strachan's windows, it becomes sacred light. Each window tells a story drawn from Scripture or from the lives of saints. The pelican window, in particular, stands as a supreme achievement: the great bird opens its own side, feeding its young with its blood—an image so profound it has been used for centuries as a symbol of the Eucharist, of Christ's self-offering love. The colors Strachan chose—the deep blues of the infinite heavens, the warm golds suggesting the Divine Presence, the reds of martyrdom and sacrifice—work together to create an atmosphere charged with spiritual meaning.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Strachan's mastery lay in understanding that sacred art functions at a level beyond decoration. It is visual theology. When a believer gazes upon Strachan's windows—particularly the pelican opening its side—he does not merely see colored glass. He encounters a proclamation of spiritual truth. He is drawn into prayer. He is taught without words what Christ's sacrifice means. The light itself becomes a medium of revelation. This is the highest function of sacred art: to make the invisible visible, the eternal tangible, the Divine Presence palpable to the senses.
          </p>

          <div className="pull-quote">
            In Strachan's windows, ordinary light is transformed into sacred radiance. The Divine Presence, which cannot be seen directly, is revealed through beauty.
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Medieval Bestiary: Creation as Theology
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The Aberdeen Bestiary (circa 1200) is far more than a catalog of animals. It is a theological text in which creation itself becomes a language through which God speaks. To the medieval Christian mind, the Divine Presence was not hidden in some distant heaven. It revealed itself constantly, everywhere, in nature and in creatures. By reading animals correctly—by understanding their spiritual significance—a believer could come to know God.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            In the Aberdeen Bestiary, each animal carries spiritual meaning. The lion represents Christ's power and majesty—the King of Kings reflected in the king of beasts. The pelican, opening its side to feed its young with its blood, represents Christ's sacrifice and the Eucharist—the ultimate gift of divine love. The serpent, shedding its skin, represents resurrection and renewal. The phoenix, dying in flames and rising reborn, represents the hope of the Resurrection. Even humble creatures teach: the ant represents human virtue and prudent work; the bee represents the organized life of the Church.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            This is not fanciful imagination but a deeply serious theological method. The medieval Christian believed that God wrote two books: the Book of Scripture and the Book of Nature. Both revealed divine truth. To read the Bestiary was to learn how to read nature, how to see God's handiwork in creation, how to understand that every creature teaches a lesson about the Divine. The beautifully illuminated pages of the Aberdeen Bestiary—with their detailed illustrations and rich colors—invite readers not merely to admire artistry but to contemplate spiritual truth.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The Aberdeen Bestiary is one of the treasures of Old Aberdeen because it embodies the vision underlying the entire university: that wisdom flows from seeing the Divine Presence reflected in all creation. To study natural philosophy at Aberdeen was not to pursue secular knowledge divorced from faith. It was to read God's work, to understand the Divine through nature, to be led from the visible world to the invisible God. The Bestiary teaches that every creature, every plant, every phenomenon in nature is a gateway to understanding the Divine Presence that permeates and sustains all creation.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Printing Press & The Breviary: Disseminating the Divine Word
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Bishop William Elphinstone understood that building a university and a chapel was not enough. He grasped that the printed word could spread knowledge and faith throughout a nation in ways manuscript production never could. In 1507, he secured royal permission from King James IV to establish Scotland's first printing press—a revolutionary technology that would transform Scottish culture and faith.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            But what would Scotland's first printed book be? The decision reveals Elphinstone's priorities entirely. It was not a secular philosophical treatise. It was not a chronicle of history or a work of literature. It was the Aberdeen Breviary—the liturgical book through which the Church prays each day. The Breviary contains the divine offices: the psalms, readings, and prayers that structure Christian prayer from dawn to dusk, throughout the year. By choosing to print the Breviary first, Elphinstone declared: Scotland's greatest priority is not secular learning but communion with the Divine.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The Aberdeen Breviary, printed in 1510, was a marvel of medieval printing—beautiful, carefully proofed, printed on fine parchment. Each copy represented a work of considerable expense and artistry. Yet Elphinstone ensured that copies were distributed throughout Scotland, so that believers in Edinburgh, Glasgow, and remote parishes could participate in the same prayers, the same readings, the same praise that united the entire Catholic Church in prayer before God. The printing press, in Elphinstone's hands, became a tool for uniting a nation in faith, for ensuring that even in the far north of Christendom, Scots would share in the life of prayer that connected them to the universal Church and to God.
          </p>

          <div className="timeline-item">
            <div className="timeline-item-date">1507</div>
            <div className="timeline-item-description">
              Bishop Elphinstone obtains royal permission to establish Scotland's first printing press.
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-item-date">1510</div>
            <div className="timeline-item-description">
              The Aberdeen Breviary is printed—Scotland's first printed book. A liturgical work, it declares faith as the foundation of Scottish intellectual life.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/bishop-elphinstone-display.jpg" alt="Museum display about Bishop William Elphinstone with portrait — scholar and founder of King's College, Aberdeen" width={1600} height={2002} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">Bishop Elphinstone — whose vision brought the printing press to Scotland and commissioned the Breviary.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/st-louis-de-montfort-statue.jpg" alt="Statue of St. Louis de Montfort with golden pelican relief" width={1600} height={1851} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The pelican motif endures across centuries — a golden relief beside St. Louis de Montfort, connecting Aberdeen&apos;s tradition to the wider Church.</figcaption>
            </figure>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Aberdeen Breviary: Unity in Prayer Before God
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The Aberdeen Breviary (1510) was not merely Scotland's first printed book. It was a declaration of national identity grounded in faith. The Breviary incorporated Scottish saints, Scottish liturgical traditions, and Scottish spiritual practices. But more fundamentally, it unified Scotland in prayer. Every priest in Scotland who used the printed Breviary would pray the same prayers at the same hours as every other priest, and as believers throughout Christendom.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            This unity in prayer was not insignificant. In an age of political division and religious fragmentation, the Breviary proclaimed a profound truth: that Scotland, though separated from Rome by distance and sometimes by political conflict, was nonetheless united with the entire Catholic Church in addressing God. When a priest in Aberdeen said the morning office from the printed Breviary, he prayed with priests in Rome, Paris, Canterbury, and Jerusalem. The printed word created a communion transcending geography and politics—a communion in the Divine.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The Aberdeen Breviary was a technological marvel: printed on fine parchment, beautifully designed, carefully proofread. But beyond its technical excellence, it represented something greater—the translation of faith into the languages and practices of a specific people, the assertion that the Divine Presence was not confined to Rome or Canterbury but dwelt also in Scotland, speaking through Scottish voices in Scottish words. The Breviary unified the nation in its most essential act: the worship of Almighty God. That this unity was achieved through print, through the revolutionary dissemination of texts, shows how Elphinstone understood the printing press: not as a tool for spreading secular knowledge alone, but as a means of deepening and spreading faith.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Pelican: The Supreme Symbol of Redemptive Love
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Among all the creatures in the Aberdeen Bestiary and in medieval theological imagery, the pelican stands alone as the supreme symbol of Christ's redemptive sacrifice. Medieval Christians believed that the pelican, finding its young dead in the nest, would pierce its own breast with its beak and feed them with its blood, reviving them from death. This claim was biologically false, yet spiritually profound beyond measure.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The pelican became an image of the Crucifixion. Christ opens His own side on the cross (John 19:34), and blood and water flow out—blood for the redemption of all humanity, water for the washing away of sin. Just as the pelican's blood revives dead young, Christ's blood revives spiritually dead humanity, bringing new life through His sacrifice. The medieval imagination saw in the pelican an image of the Eucharist itself: the Christian approaching the altar receives the Body and Blood of Christ, the ultimate nourishment, the restoration to life that only divine love can provide.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            This symbol appears throughout Old Aberdeen. In the Aberdeen Bestiary, it teaches spiritual truth. In Douglas Strachan's stained glass window at King's College Chapel, it proclaims the sacrifice visually, in luminous color. Every time a believer gazes upon the pelican—whether in manuscript or in glass—he encounters a declaration of divine love so great that God Himself sheds His own blood for humanity's salvation. The pelican is not merely a creature; it is a mirror of Christ, a visible image of the invisible love of God.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            All Point to the Divine Presence
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            These treasures of Old Aberdeen—Douglas Strachan's windows transforming light into theology, the medieval Bestiary teaching that creation speaks God's truth, the printed Breviary uniting Scotland in prayer—all serve one purpose. They proclaim and transmit knowledge of the Divine Presence. They are not merely beautiful artifacts, though they are beautiful. They are not merely historical documents, though they are historical. They are vessels through which the sacred is made known.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            To walk through Old Aberdeen and encounter these treasures is to walk through a landscape saturated with the knowledge of God. The pelican in Strachan's window proclaims Christ's sacrifice. The creatures of the Bestiary teach that God speaks through creation. The Breviary unites the faithful in addressing the Almighty. Every treasure points toward the great truth embedded in Old Aberdeen's founding: that wisdom begins with the fear of the Lord, that all learning flows from reverence before the Divine, that the University was built as a Temple, a dwelling place for the Shekinah, God's presence among His people.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            These treasures endure. Five hundred years after their creation, they continue to speak, to teach, to draw believers into communion with the Divine Presence. In an age when much of the world has forgotten that God dwells in sacred places, that beauty points toward the transcendent, that human creativity participates in divine revelation, Old Aberdeen's treasures stand as defiant witnesses. They proclaim, in art and symbol and sacred text, that the Divine Presence is not a medieval fantasy but an eternal truth. And they invite all who encounter them to enter the same pilgrimage of wisdom that has graced Old Aberdeen for half a millennium.
          </p>

          <div className="mt-12 pt-8 border-t border-stone-200">
            <p className="text-stone-600 italic">
              Discover the divine inspiration behind these treasures in{' '}
              <Link href="/kings-college-chapel" className="text-navy-800 underline decoration-cream-500">
                King's College Chapel
              </Link>
              . Understand the vision of{' '}
              <Link href="/founding" className="text-navy-800 underline decoration-cream-500">
                The Founding
              </Link>
              . And consider the counterpoint in{' '}
              <Link href="/wolf-in-sheeps-clothing" className="text-navy-800 underline decoration-cream-500">
                The Wolf
              </Link>
              .
            </p>
          </div>
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/aberdeen-bestiary.jpg" alt="Illuminated page from the Aberdeen Bestiary (circa 1200) showing birds in gold leaf" width={618} height={344} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The Aberdeen Bestiary (c. 1200) — medieval wisdom encoding spiritual truths through the creatures of God&apos;s creation.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/breviary-display.jpg" alt="Display text about the Aberdeen Breviary, Scotland's first printed book (1510)" width={1600} height={1207} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The Aberdeen Breviary (1510) — Scotland&apos;s first printed book, commissioned by Bishop Elphinstone and King James IV.</figcaption>
            </figure>
          </div>
</div>
      </section>

      <FAQSection items={faqItems} />
    </>
  )
}
