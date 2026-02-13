import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import FAQSection from '@/components/FAQSection'
import ArticleSchema from '@/components/ArticleSchema'

export const metadata: Metadata = {
  title: 'The Fabian Society Wolf in Sheep\'s Clothing Window at LSE | When Wisdom Has Rivals',
  description:
    'While Old Aberdeen was built on the Divine Presence and the pursuit of wisdom grounded in faith, the Fabian Society developed a competing philosophy: power through strategic manipulation. From Machiavelli\'s Prince to George Bernard Shaw\'s wolf window at LSE, explore the darker philosophies that rival the Shekinah.',
  keywords: [
    'Fabian Society wolf window',
    'George Bernard Shaw LSE',
    'Machiavelli power amoral',
    'Saul Alinsky Rules for Radicals',
    'power ideology vs divine presence',
    'strategic manipulation theology',
    'papal bull Alexander VI Cesare Borgia',
    'competing philosophies wisdom',
  ],
  openGraph: {
    title: 'The Wolf in Sheep\'s Clothing: When Wisdom Meets Its Rivals',
    description:
      'Old Aberdeen was built on faith in the Divine Presence. The Fabian Society window at LSE depicts a wolf in sheep\'s clothing—a starkly different vision of wisdom and power. A meditation on competing philosophies.',
    images: [
      {
        url: '/og-image-wolf.jpg',
        width: 1200,
        height: 630,
        alt: 'The Wolf in Sheep\'s Clothing — Competing Visions of Power',
      },
    ],
  },
}

const faqItems = [
  {
    question: 'What is the Fabian Society wolf in sheep\'s clothing window?',
    answer:
      'At the London School of Economics, funded by Fabian Society members, there is a stained glass window designed by George Bernard Shaw that depicts a wolf in sheep\'s clothing. This image is drawn directly from the biblical warning in Matthew 7:15 about false prophets who come in sheep\'s clothing but are inwardly ravenous wolves. The Fabians, however, interpreted the image differently. Rather than a warning, they saw it as a symbol of their own method: outwardly appearing reformist and democratic, but inwardly pursuing a radical transformation of society through patient, incremental change. The window is a remarkable act of brazen self-awareness, perhaps even defiance, declaring to the world what those who understand will perceive.',
  },
  {
    question: 'What is the connection between Machiavelli and Aberdeen University?',
    answer:
      'The connection is not direct but conceptual and philosophical. Niccolò Machiavelli\'s The Prince (published 1532) provided a template for understanding power divorced from moral constraint. Machiavelli argued that a ruler must be willing to do whatever is necessary to maintain power, that moral scruples should not constrain political action. This philosophy of amoral pragmatism has echoed through centuries of political and institutional history. While Old Aberdeen was being built on foundations of faith and theological virtue, alternative intellectual currents—exemplified by Machiavelli\'s realism—were developing competing visions of how power actually operates. The connection suggests that even in the most sacred spaces, there are alternative philosophies at work.',
  },
  {
    question: 'Who designed the Fabian Society window?',
    answer:
      'The wolf in sheep\'s clothing window at the London School of Economics was designed by George Bernard Shaw (1856-1950), the celebrated Irish playwright and Fabian Society member. Shaw was not primarily an artist but a political figure whose wit and genius shaped Fabian strategy. The window represents his (and the Fabians\') bold declaration of their intentions: to effect radical social change through seemingly moderate, incremental reforms. Shaw\'s involvement in designing this window reflects the Fabians\' willingness to be explicit, at least among themselves, about their true nature and ambitions.',
  },
  {
    question: 'What is the significance of St Clement Danes Church?',
    answer:
      'St Clement Danes is a historic church in London\'s Strand, designed by Sir Christopher Wren. It has served as the headquarters of the Royal Air Force and hosted the funeral procession of Margaret Thatcher, symbolizing the continuity between ecclesiastical institutions and military/state power. The church\'s history embodies the intersection of faith, power, and national identity. Its RAF connection particularly speaks to the militarization of institutional power in the modern age. The fact that Thatcher\'s funeral procession passed through St Clement Danes creates an unexpected link between ecclesiastical space and contemporary political power.',
  },
  {
    question: 'What are the Edinburgh connections to this narrative?',
    answer:
      'Edinburgh harbors its own sites where power, ideology, and faith intersect. Old St Paul\'s Episcopal Church in the Cowgate is connected to the religious and political history of the Scottish capital. Edinburgh Castle houses the War Museum, symbolizing how power is accumulated and exercised. Sir Robert Lorimer, the great Scottish architect, designed the chapel at Edinburgh Castle and other ecclesiastical spaces, demonstrating how architecture shapes the presentation of power. St Giles\' Cathedral in Edinburgh\'s Royal Mile contains the chapel of the Knights of the Thistle, the highest order of chivalry in Scotland, where power and faith are explicitly intertwined. These sites remind us that what appears to be purely spiritual is often deeply entangled with political power.',
  },
]

export default function WolfInSheepsClothingPage() {
  return (
    <>
      <ArticleSchema
        headline="A Wolf in Sheep's Clothing: Power, Ideology & the Fabian Society"
        description="Explore the darker philosophical currents flowing through history, from Machiavelli to Saul Alinsky, and examine the Fabian Society's bold declarations of their methods and intentions."
        image="/og-image-wolf.jpg"
      />

      <HeroSection
        title="The Wolf"
        subtitle="When Wisdom Meets Its Rivals"
      
        backgroundImage="/images/fabian-window-full.jpg"
      />

      <section className="py-16 md:py-24 bg-cream-100">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xl md:text-2xl leading-relaxed text-stone-800 mb-6 font-serif">
            Old Aberdeen's entire vision centers on one conviction: wisdom begins with the fear of the Lord. The Divine Presence dwells in this place. Learning and faith belong together. Sacred architecture and spiritual truth are inseparable. But across the centuries, a competing philosophy has developed—one that sees wisdom and power differently. This is a pilgrimage into that darkness, an exploration of the philosophies that rival faith in the Divine. It asks uncomfortable questions: If wisdom truly flows from reverence before God, why do those who pursue power seem to operate according to different rules entirely? What happens when institutions founded on faith encounter those built on amoral calculation? What is the wolf that comes in sheep's clothing?
          </p>
          <figure className="my-12 rounded-lg overflow-hidden shadow-lg">
            <Image src="/images/santa-maria-viana.jpg" alt="Santa Maria church in Viana, Navarre — burial place of Cesare Borgia, son of Pope Alexander VI" width={1600} height={1200} className="w-full h-auto" />
            <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">Santa Maria, Viana, Navarre — the burial place of Cesare Borgia, son of the same Pope Alexander VI who authorized Aberdeen&apos;s university.</figcaption>
          </figure>

          <figure className="my-12 rounded-lg overflow-hidden shadow-lg">
            <Image src="/images/fabian-window-full.jpg" alt="The George Bernard Shaw Fabian Society stained glass window at LSE — showing figures hammering the world into a new shape, with the wolf in sheep's clothing emblem" width={1600} height={1303} className="w-full h-auto" />
            <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The George Bernard Shaw window at LSE — Fabian Society members hammering the world into the shape they desire, with the wolf in sheep&apos;s clothing emblem at center.</figcaption>
          </figure>


          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            Machiavelli and the Rival Philosophy of Amoral Power
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            In 1532, Niccolò Machiavelli's The Prince was published posthumously. It became one of the most influential and troubling works in Western political philosophy. Machiavelli presented a radical argument that directly challenges Old Aberdeen's founding vision: a ruler must be willing to do whatever is necessary to maintain power, regardless of moral constraints. Virtue, honesty, piety—these are merely tools to be used when useful and abandoned when inconvenient.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Remarkably, Machiavelli used as his model Cesare Borgia, the illegitimate son of Pope Alexander VI—the very pope who authorized the University of Aberdeen. While Elphinstone built a Temple to house the Divine Presence, Cesare Borgia used ruthlessness, strategic violence, and manipulation of appearances to accumulate power. Machiavelli held him up as a model precisely because Borgia understood that power operates according to its own logic, entirely separate from morality or faith. This is the supreme irony: the pope who blessed Old Aberdeen's founding had a son who embodied everything Machiavelli praised—and everything Old Aberdeen's vision rejects.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Here lies the fundamental conflict. Old Aberdeen declared: wisdom begins with the fear of the Lord. Machiavelli declares: wisdom begins with the understanding that moral considerations are impediments to power. Old Aberdeen built a Temple grounded in faith. Machiavelli describes a world where institutions are tools for manipulation, where what matters is not truth but the appearance of truth, not virtue but the shrewd exercise of power. Two visions of wisdom. Two competing philosophies. And the question they pose to every institution: which vision do you actually serve?
          </p>

          <div className="timeline-item">
            <div className="timeline-item-date">1532</div>
            <div className="timeline-item-description">
              The Prince by Niccolò Machiavelli is published, introducing a philosophy of power divorced from moral constraint.
            </div>
          </div>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The question this raises is uncomfortable: Which vision of power is more accurate—Old Aberdeen's theological framework, or Machiavelli's hard-nosed realism? Can a society truly be organized according to principles of faith and virtue, or will such principles inevitably be subverted by those who understand power as Machiavelli did?
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            Saul Alinsky and Rules for Radicals
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Four centuries after Machiavelli, in the twentieth century, a man named Saul Alinsky brought Machiavellian thinking into modern activism. Alinsky (1909-1972) was a community organizer who developed strategies for mobilizing poor and marginalized communities to demand political change. His methods were pragmatic, often confrontational, and explicitly amoral in their approach to tactics.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            In his book Rules for Radicals (1971), Alinsky laid out his philosophy. He argued that radicals must be willing to use whatever tactics work, regardless of moral purity. He explicitly invoked Machiavelli, even dedicating his book to Lucifer as the first radical. Alinsky's approach rejected the notion that activists should maintain a pristine moral position. Instead, he advocated for what might be called "tactical amorality"—the willingness to do whatever is necessary to achieve political goals.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Alinsky's methods proved influential. His organizational techniques shaped modern activism, from community organizing to protest movements. His willingness to be explicit about tactics—to not pretend to moral purity but to openly acknowledge strategic motivation—represented a kind of brazen honesty about how power actually operates.
          </p>

          <div className="pull-quote">
            "The prince and the radical both understand that power operates according to its own logic, separate from morality."
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Fabian Society: Patient Revolution
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The Fabian Society, founded in London in 1884, represents perhaps the most sophisticated synthesis of Machiavellian realism and radical political ambition. The Fabians were British socialists and intellectuals who sought to transform society through gradual, incremental reform rather than violent revolution. They included some of the most brilliant minds of their era: George Bernard Shaw, H.G. Wells, Sidney Webb, Beatrice Webb.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The society took its name from the Roman general Fabius Maximus, who wore down the enemy through delay and strategic attrition rather than direct confrontation. This was the Fabians' strategy: to appear as respectable reformers, to work within existing institutions, to seem to accept the basic framework of capitalism and liberal democracy—all while working toward a fundamental transformation of society. It was a strategy of patient infiltration, of seeming moderation masking radical intent.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The Fabians were explicit about this. They understood themselves as operating according to principles not unlike those Machiavelli had outlined. They were not naive idealists seeking to persuade through moral suasion alone. They were strategic operators, willing to work through existing institutions, to compromise on surface issues while remaining committed to fundamental transformation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/fabian-wolf-detail.jpg" alt="Detail of the Fabian Society stained glass: the wolf in sheep's clothing with F.S. shield, flanked by two figures" width={1600} height={1200} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The wolf in sheep&apos;s clothing — the Fabian Society&apos;s own emblem, marked &quot;F.S.&quot;, displayed in stained glass at LSE.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden shadow-lg">
              <Image src="/images/lse-old-building.jpg" alt="The London School of Economics Old Building — institutional base of the Fabian Society" width={1600} height={920} className="w-full h-auto" />
              <figcaption className="text-sm text-stone-500 italic px-4 py-3 bg-white">The London School of Economics Old Building — where the wolf window resides.</figcaption>
            </figure>
          </div>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Wolf in Sheep&apos;s Clothing: A Bold Declaration at LSE
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            At the London School of Economics—the Fabian Society's most important institutional base—there is a stained glass window that depicts a wolf in sheep's clothing. The image comes directly from Jesus's warning in Matthew 7:15: "Beware of false prophets, which come to you in sheep's clothing, but inwardly they are ravening wolves." This biblical passage warns against deception: appearing virtuous while harboring destructive intent.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The Fabians' decision to place this image at the heart of their most important institutional base is extraordinary. They were openly declaring their method. The window proclaims: Yes, we appear as respectable reformers working within existing institutions. Yes, we speak the language of democracy and gradual change. But our true purpose is radical transformation. Yes, we are wolves, but we come in sheep's clothing. And rather than hide this truth, we declare it openly—at least to those who understand.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            George Bernard Shaw, one of the Fabians' greatest intellectual figures, was involved in commissioning this window. Shaw was famous for his wit, his ability to say scandalous things while maintaining respectability. The wolf window perfectly expresses the Fabian sensibility: radical intent masked in moderate appearance. It is a statement of strategic self-awareness that borders on mockery. The Fabians essentially declared to the world: We know exactly what we are doing. We understand the gap between our appearance and our intent. We operate at a level of sophistication that most people will not perceive. And we are bold enough to advertise it in stained glass.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Here is the contrast that defines our pilgrimage: In Old Aberdeen, King's College Chapel displays the pot of lilies and the three interwoven fish—symbols proclaiming openly that this place is dedicated to the Virgin Mary and the Trinity, to the Divine Presence made known through faith. At LSE, the wolf window displays symbols of deception and hidden intent. Two stained glass windows. Two visions of what institutions should be. One rooted in the Divine Presence, the other in strategic power.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            Thomas Davidson and the Founding Vision
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Thomas Davidson (1840-1900) was a Scottish social philosopher and friend of many of the founders of the Fabian Society. Davidson was interested in how knowledge and education could be used to transform society. He founded the Fellowship of the New Life, which would eventually give birth to the Fabian Society. Davidson represented a certain kind of nineteenth-century radicalism: the belief that by controlling education and shaping ideas, one could transform society from within.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Davidson's vision—that those who shape minds shape society—is itself a kind of Machiavellian insight. If power ultimately rests on the consent of the governed, then those who can shape what people think will effectively shape what people consent to. Education is not, in this view, a neutral transmission of knowledge but a tool for political transformation.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            St Clement Danes and the Intertwining of Power and Faith
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            In London's Strand, not far from the LSE, stands St Clement Danes Church, designed by Sir Christopher Wren. Built after the Great Fire of 1666, it is one of Wren's masterpieces. But St Clement Danes is not merely an architectural treasure. It is a symbol of how religious institutions become entangled with state power.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            In the twentieth century, St Clement Danes became the headquarters of the Royal Air Force. The church, a sacred space, became the institutional home of military power. This is not necessarily sinister, but it is significant. It demonstrates how religious language and religious spaces can be co-opted to legitimize state power. When Margaret Thatcher's funeral procession passed through St Clement Danes, it was a perfect symbol of this intertwining: ecclesiastical space authenticating political power.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            Edinburgh: Power and Faith Intertwined
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The themes explored here are not merely London phenomena. Edinburgh, Scotland's capital, provides its own examples of how power and faith intertwine. Old St Paul's Episcopal Church in the Cowgate represents the survival of Catholic and Episcopal tradition through centuries of religious upheaval. Edinburgh Castle, towering above the city, is simultaneously a fortress, a symbol of state power, and (in its War Museum) a place where military violence is narrated as heroism.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Sir Robert Lorimer, the great Scottish architect, designed the chapel at Edinburgh Castle. In doing so, he created a space where worship and military power are physically intertwined. His design choices—the proportions, the light, the materials—all work to create a sense of transcendence, to make warfare appear as sacred duty.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            St Giles' Cathedral in Edinburgh's Royal Mile contains the Chapel of the Knights of the Thistle, Scotland's highest order of chivalry. Here, ecclesiastical architecture serves to legitimize and sanctify political power. The knights process through sacred space, their authority authenticated by the sacred setting.
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold text-navy-800 mt-12 mb-6">
            The Question That Haunts Us
          </h2>
          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            This pilgrimage has taken us from the luminous faith of Old Aberdeen to the strategic darkness of the wolf window. We have traced the Divine Presence through symbols and sacred architecture. We have encountered a competing philosophy that sees power as separate from morality. The question that now confronts us is profound and uncomfortable: Which vision describes how the world actually works?
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Old Aberdeen was built on convictions that are beautiful and true: wisdom begins with the fear of the Lord. The Divine Presence dwells in sacred spaces. Faith and learning belong together. But these convictions exist in profound tension with another reality: that power, throughout history, has often operated according to a different logic entirely. The princes and the strategists and the wolves in sheep's clothing have frequently succeeded in reshaping societies according to their designs, not through divine wisdom but through shrewd manipulation.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            The wolf window at LSE, visible to all but truly understood by few, poses a challenge to every institution founded on faith. It asks: Are your symbols and your sacred claims genuine, or are they tools? Is your faith in the Divine real, or instrumental? Are you truly serving God, or merely using religious language to serve power? These are not comfortable questions. But they are vital ones. The wolf comes in sheep's clothing precisely because he knows that people trust sheep. He knows that religious language, sacred space, and traditional authority command respect. So he uses them as camouflage.
          </p>

          <p className="text-lg leading-relaxed text-stone-700 mb-6">
            Yet we must ask: Is it necessary that faith be compromised by power? Is it inevitable that institutions founded on genuine devotion to the Divine will eventually be corrupted by those who seek power? Old Aberdeen's founders believed not. They built a place where wisdom and faith could dwell together, where the Divine Presence could be honored purely. The wolf window suggests their vision was naive. But perhaps the wolf's cynicism is itself a delusion—perhaps the Divine Presence is more real, more durable, more powerful than any strategy born of self-interest. This pilgrimage offers no easy answers. But it offers the invitation to choose: which vision will you serve?
          </p>

          <div className="mt-12 pt-8 border-t border-stone-200">
            <p className="text-stone-600 italic">
              Return to the luminous faith that founded Old Aberdeen. Begin again at{' '}
              <Link href="/" className="text-navy-800 underline decoration-cream-500">
                the Home of this pilgrimage
              </Link>
              , where the Divine Presence dwells.
            </p>
          </div>
        </div>
      </section>

      <FAQSection items={faqItems} />
    </>
  )
}
