import { Heart, Quote } from 'lucide-react';
import { Reveal } from '@/components/shared/Reveal';

const NOTES = [
  { quote: 'We designed our first Christmas card together from two different cities. It felt like he was right next to me.', names: 'Amaya & Kavin' },
  { quote: 'The secret wax-seal message made her cry happy tears on Christmas morning.', names: 'Daniel & Claire' },
  { quote: 'Video call on, hot cocoa in hand, doodling hearts on the same canvas—our new tradition.', names: 'Sofia & Leo' },
  { quote: 'Long-distance doesn’t feel so long when you’re creating something together.', names: 'Nethmi & Ryan' },
  { quote: 'We printed it, framed it, and it now hangs above our fireplace.', names: 'Emma & Noah' },
  { quote: 'The cutest, coziest little studio. It made our holidays feel magical.', names: 'Priya & Arjun' },
];

function NoteCard({ quote, names }: { quote: string; names: string }) {
  return (
    <figure className="mx-3 w-[290px] sm:w-[340px] shrink-0 rounded-3xl border border-gold/25 bg-gradient-to-br from-[#FFF9F2] to-[#F6E8DF] p-6 text-charcoal shadow-card">
      <Quote className="h-6 w-6 text-burgundy/40" />
      <blockquote className="mt-2 font-serif text-lg leading-snug text-charcoal">
        “{quote}”
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-2 text-sm">
        <Heart className="h-4 w-4 fill-burgundy text-burgundy animate-heartbeat" />
        <span className="font-script text-2xl text-burgundy">{names}</span>
      </figcaption>
    </figure>
  );
}

export function LoveNotes() {
  const loop = [...NOTES, ...NOTES];
  return (
    <section className="relative overflow-hidden bg-[#1B0408] py-20 sm:py-24 text-white">
      <Reveal className="mx-auto max-w-2xl px-4 text-center space-y-2">
        <p className="font-script text-3xl text-gold">little love notes</p>
        <h2 className="font-serif text-4xl sm:text-5xl font-semibold">
          Made by Couples, With Love
        </h2>
        <p className="text-sm text-white/70">
          Stories from partners who turned a simple card into a shared memory.
        </p>
      </Reveal>

      <div className="relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {loop.map((n, i) => (
            <NoteCard key={i} quote={n.quote} names={n.names} />
          ))}
        </div>
      </div>
    </section>
  );
}
