type OfficialVideosProps = {
  title: string;
};

export default function OfficialVideos({ title }: OfficialVideosProps) {
  return (
    <section
      id="videos"
      aria-labelledby="official-videos-title"
      className="relative z-10 scroll-mt-24 border-t border-white/10 bg-black px-5 py-12 sm:px-8 lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl space-y-10">
        <h2
          id="official-videos-title"
          className="text-3xl font-bold sm:text-4xl text-white"
        >
          {title}
        </h2>

        {/* Group 1 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold sm:text-2xl text-white">
            «Відчуття.Тиші»
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <iframe
              src="https://www.youtube-nocookie.com/embed/OFyjjMAcnEI"
              title="«Навесні» (official video)"
              loading="lazy"
              className="aspect-video w-full rounded-xl border-0 bg-black"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <iframe
              src="https://www.youtube-nocookie.com/embed/lJ2hAnzpEao"
              title="«Зомбі» (official video)"
              loading="lazy"
              className="aspect-video w-full rounded-xl border-0 bg-black"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {/* Group 2 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold sm:text-2xl text-white">
            Zigmund Afraid
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <iframe
              src="https://www.youtube-nocookie.com/embed/qP3EHMQeFYM"
              title="Pleasure was mine (official video)"
              loading="lazy"
              className="aspect-video w-full rounded-xl border-0 bg-black"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
