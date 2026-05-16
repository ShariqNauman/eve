import { Brain, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-slate-950 text-white">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          EVE &nbsp;
          <code className="font-bold">v1.0.0</code>
        </p>
      </div>

      <div className="relative flex place-items-center mt-20">
        <h1 className="text-6xl font-bold tracking-tighter sm:text-7xl bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Ecosystem Relationship Intelligence
        </h1>
      </div>

      <div className="mt-12 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-3 lg:text-left gap-8">
        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold flex items-center gap-2`}>
            <Brain className="text-blue-400" /> Identity
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            AI-powered profile enrichment from simple form inputs.
          </p>
        </div>

        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold flex items-center gap-2`}>
            <Zap className="text-emerald-400" /> Intelligence
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Relationship scoring and matching powered by embeddings.
          </p>
        </div>

        <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
          <h2 className={`mb-3 text-2xl font-semibold flex items-center gap-2`}>
            <Users className="text-purple-400" /> Experience
          </h2>
          <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
            Interactive graph visualizations and orchestration workflows.
          </p>
        </div>
      </div>
      
      <div className="mt-16">
        <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-all transform hover:scale-105">
          Get Started
        </button>
      </div>
    </main>
  );
}
