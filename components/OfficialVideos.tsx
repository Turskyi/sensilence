type OfficialVideosProps = {
  title: string;
};

export default function OfficialVideos({ title }: OfficialVideosProps) {
  return (
    <section
      id="videos"
      aria-labelledby="official-videos-title"
      className="order-4 relative z-10 mt-[-100svh] bg-black px-5 py-20 sm:px-8 lg:order-4 lg:z-20 lg:mt-[-100svh] lg:px-8 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl space-y-10">
        <h2
          id="official-videos-title"
          className="text-3xl font-bold text-white sm:text-4xl"
        >
          {title}
        </h2>

        {/* Group 1 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white sm:text-2xl">
            «Відчуття.Тиші»
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-lg transition-transform duration-500 ease-out hover:scale-[1.02]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/OFyjjMAcnEI"
                title="«Навесні» (official video)"
                loading="lazy"
                className="aspect-video h-full w-full rounded-xl border-0 bg-black transition-transform duration-500 ease-out group-hover:scale-105"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-lg transition-transform duration-500 ease-out hover:scale-[1.02]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/lJ2hAnzpEao"
                title="«Зомбі» (official video)"
                loading="lazy"
                className="aspect-video h-full w-full rounded-xl border-0 bg-black transition-transform duration-500 ease-out group-hover:scale-105"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-lg transition-transform duration-500 ease-out hover:scale-[1.02]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/jxNKNaM9rsA"
                title="«Зомбі» (Japanese version)"
                loading="lazy"
                className="aspect-video h-full w-full rounded-xl border-0 bg-black transition-transform duration-500 ease-out group-hover:scale-105"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Group 2 */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white sm:text-2xl">
            Zigmund Afraid
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="group relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black shadow-lg transition-transform duration-500 ease-out hover:scale-[1.02]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/qP3EHMQeFYM"
                title="Pleasure was mine (official video)"
                loading="lazy"
                className="aspect-video h-full w-full rounded-xl border-0 bg-black transition-transform duration-500 ease-out group-hover:scale-105"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
