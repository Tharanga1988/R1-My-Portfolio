import { projectsData } from "./data/projects";
import { ProjectCard } from "./components/ProjectCard";

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            My React Portfolio
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Selected projects showcasing UI, responsiveness, and problem-solving.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              name={project.name}
              screenshot={project.screenshot}
              githubRepo={project.githubRepo}
              techUsed={project.techUsed}
              shortWriteUp={project.shortWriteUp}
              whatItDoes={project.whatItDoes}
              whatYouLearned={project.whatYouLearned}
              role={project.role}
              challengesSolved={project.challengesSolved}
            />
          ))}
        </section>
      </div>
    </main>
  );
}

export default App
