import { posters } from './data';
import { PosterCard } from './poster-card';

export const AiTools = () => (
  <section id="ai" aria-labelledby="ai-title" className="scroll-mt-14 py-14 sm:py-20">
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <h2
          id="ai-title"
          className="text-[clamp(2.375rem,5.6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
        >
          Use Sera UI with
          <br />
          your AI assistant
        </h2>
        <p className="max-w-sm text-pretty text-muted-foreground sm:text-lg">
          Say what you need in plain words, and let your assistant bring it to life.
        </p>
      </div>

      <ul role="list" className="grid gap-3 sm:gap-4 lg:grid-cols-3">
        {posters.map((poster) => (
          <PosterCard key={poster.title} poster={poster} />
        ))}
      </ul>
    </div>
  </section>
);
