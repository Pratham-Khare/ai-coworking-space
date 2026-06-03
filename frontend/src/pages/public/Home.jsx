import PublicLayout from "../../layouts/PublicLayout";

function Home() {
  return (
    <PublicLayout>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-3xl">
            <h1 className="mb-6 text-6xl font-bold leading-tight">
              Smart Workspace Booking
              For Modern Teams
            </h1>

            <p className="mb-8 text-lg text-slate-600">
              Reserve desks, meeting rooms, and coworking
              spaces with AI-powered recommendations.
            </p>

            <div className="flex gap-4">
              <button className="rounded-xl bg-slate-900 px-6 py-3 text-white">
                Get Started
              </button>

              <button className="rounded-xl border px-6 py-3">
                Explore Spaces
              </button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

export default Home;