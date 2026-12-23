import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                Welcome to My Portfolio
            </h1>
            <p className="mt-4 max-w-2xl text-base text-slate-600">
                As a Frontend developer building responsive layouts, clean navigation, and
                practical web applications.
            </p>
            <div className="mt-8">
                <Link
                    to="/portfolio"
                    className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                    Go to Projects
                </Link>
            </div>
        </section>
    );
}

export default Home;