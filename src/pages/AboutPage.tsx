import { Link } from 'react-router-dom';
import { ArrowRight, Award, Globe, Leaf, ShieldCheck } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#f7f7f5] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#b85d3b]">
            About NEXORA
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#141413] sm:text-5xl">
            Discover More. Shop Smarter.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#6b6b66] sm:text-lg">
            NEXORA was founded on a simple conviction: modern commerce should feel calm, intentional, and trustworthy. We curate only the finest objects across technology, wardrobe staples, clean beauty, and architectural living.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Award,
              title: 'Curated Quality',
              desc: 'Every product undergoes hands-on material and performance evaluation before entering our catalogue.',
            },
            {
              icon: Leaf,
              title: 'Responsible Craft',
              desc: 'We partner with studios prioritizing RWS-certified wool, recycled aluminum, and refillable glass.',
            },
            {
              icon: Globe,
              title: 'Global Logistics',
              desc: 'Carbon-neutral express fulfillment from regional hubs with transparent live tracking.',
            },
            {
              icon: ShieldCheck,
              title: '30-Day Guarantee',
              desc: 'Every purchase is backed by effortless 30-day returns and a 2-year quality warranty.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#ededeb] bg-[#fafaf9] p-6"
              >
                <Icon className="h-6 w-6 text-[#141413]" />
                <h2 className="mt-4 font-display text-lg font-semibold text-[#141413]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#6b6b66]">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/shop"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#141413] px-8 text-sm font-semibold text-white hover:bg-[#2a2a28]"
          >
            Explore the Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
