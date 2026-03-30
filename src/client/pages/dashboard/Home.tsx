import React from "react";
import PageTransition from "../../components/shared/PageTransition";
import { LayoutIcon, Rocket, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <PageTransition>
      <div className="container-custom py-20">
        <section className="text-center mb-20">
          <h1 className="text-6xl font-black mb-6 tracking-tight leading-tight">
            Modern Fullstack <br />
            <span className="text-brand">Powered by Bun</span>
          </h1>
          <p className="text-xl text-text-dim max-w-2xl mx-auto mb-10">
            A high-performance boilerplate with Elysia, React, Drizzle, and
            Tailwind v4. Ready for scale, out of the box.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/users" className="btn-primary text-lg px-8 py-3">
              Explore Demo
            </Link>
            <a
              href="https://bun.sh"
              target="_blank"
              className="bg-surface hover:bg-slate-700 border border-slate-700 text-white font-medium py-3 px-8 rounded-lg transition-all duration-200"
            >
              Learn More
            </a>
          </div>
        </section>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<Zap className="text-yellow-400" />}
            title="Fast"
            desc="Bun native runtime and bundler for sub-second builds."
          />
          <FeatureCard
            icon={<Rocket className="text-brand" />}
            title="Modern"
            desc="Tailwind v4, React Router, and ElysiaJS."
          />
          <FeatureCard
            icon={<Shield className="text-indigo-400" />}
            title="Type Safe"
            desc="End-to-end type safety with TypeScript and Drizzle."
          />
          <FeatureCard
            icon={<LayoutIcon className="text-emerald-400" />}
            title="Scalable"
            desc="Optimized for growth with clean architecture."
          />
        </div>
      </div>
    </PageTransition>
  );
};

const FeatureCard = ({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) => (
  <div className="card-custom hover:border-brand/50 transition-colors group cursor-default">
    <div className="mb-4 text-3xl group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-text-dim text-sm leading-relaxed">{desc}</p>
  </div>
);

export default Home;
