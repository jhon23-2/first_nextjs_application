import Search from "../components/Search";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const query = (await searchParams).query;

  return (
    <>
      <section className="bg-[#f04f76] min-h-screen flex flex-col items-center justify-center p-8">
        <div className="bg-yellow-300 text-black px-4 py-1 inline-block text-sm font-semibold rounded-full mb-6">
          PITCH, VOTE, AND GROW
        </div>

        <div className="bg-black text-white px-8 py-10 rounded-lg shadow-lg mb-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            PITCH YOUR STARTUP, CONNECT WITH ENTREPRENEURS
          </h1>
        </div>

        <p className="text-white text-base md:text-lg mb-8">
          Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competitions
        </p>

        <Search query={query} />
      </section>
    </>
  );
}
