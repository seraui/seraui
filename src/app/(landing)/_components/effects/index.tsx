import { Section } from '../shared/section';
import {
  CurvedTextTile,
  FallingGlitchTile,
  GlowLineTile,
  InfiniteGridTile,
  MovingGridTile,
  SparklesTextTile,
  TextHighlighterTile,
  TextRevealTile,
} from './tiles';

export const Effects = () => (
  <Section
    id="effects"
    title="Effects that earn a second look"
    description="Text effects and backgrounds for the parts of a page people remember. Every one below is live."
  >
    <ul
      role="list"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12"
    >
      <InfiniteGridTile />
      <CurvedTextTile />
      <GlowLineTile />
      <SparklesTextTile />
      <TextRevealTile />
      <TextHighlighterTile />
      <MovingGridTile />
      <FallingGlitchTile />
    </ul>
  </Section>
);
