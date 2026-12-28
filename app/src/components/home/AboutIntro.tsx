import Link from 'next/link';
import { MaskLines } from '@/components/motion/MaskLines';
import { Reveal } from '@/components/motion/Reveal';

/** Short "About us" block under the homepage hero. */
export function AboutIntro() {
  return (
    <section className="wrap about-intro">
      <div className="g2 ruled">
        <div>
          <Reveal className="label">(About us)</Reveal>
          <MaskLines
            className="h2 h2--md"
            lines={['a curated midcentury', <span className="light" key="l">collectables house.</span>]}
          />
        </div>
        <Reveal className="about-intro__copy">
          <p className="lead">
            Midcenturist is a curated midcentury collectables house and aspirational brand, dedicated to sourcing,
            restoring and offering timeless, collectable and iconic Mid-century, Danish and Retro furniture and décor
            elements. We source far and wide for artful, elegant pieces with strong design heritage, solid structure and
            potential for full restoration, so that each one meets our standards for practicality, longevity, comfort and
            visual impact.
          </p>
          <Link href="/about" className="text-link">
            <span className="ul">More about us &rarr;</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
