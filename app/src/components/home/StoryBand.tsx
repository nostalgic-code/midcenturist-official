import { Fragment } from 'react';
import { MaskLines } from '@/components/motion/MaskLines';
import { Parallax } from '@/components/motion/Parallax';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { Media } from '@/components/ui/Media';

/** Black statement section with the full-width photo and button. */
export function StoryBand() {
  return (
    <section className="dark">
      <div className="wrap story">
        <MaskLines
          className="display display--md light"
          lines={[
            <Fragment key="c">curated, <strong>restored,</strong></Fragment>,
            'and ready for',
            <strong key="s">your space.</strong>,
          ]}
        />
        <Reveal className="story__photo">
          <Parallax>
            <Media dark src="/images/suede%20chairs/images/PHOTO-2026-04-15-18-50-43.jpg" position="center 70%" alt="A pair of restored velvet club chairs" label="full-width detail shot (grain, joinery, upholstery)" />
          </Parallax>
          <div className="story__cta">
            <Button href="/shop" variant="light">
              Explore collection &rarr;
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
