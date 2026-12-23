import { useState } from "react";
import { projectsData } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import ProjectPopup from "../components/ProjectPopup";

function Portfolio() {
    
    const [showProjects, setShowProjects] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                        My Projects
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Click preview to load my projects.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowProjects((prev) => !prev)}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                    {showProjects ? "Hide Projects" : "Preview Projects"}
                </button>
            </div>

            {showProjects && (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projectsData.map((project) => (
                        // <ProjectCard
                        //     key={project.id}
                        //     name={project.name}
                        //     screenshot={project.screenshot}
                        //     githubRepo={project.githubRepo}
                        //     techUsed={project.techUsed}
                        //     shortWriteUp={project.shortWriteUp}
                        //     whatItDoes={project.whatItDoes}
                        //     whatYouLearned={project.whatYouLearned}
                        //     role={project.role}
                        //     challengesSolved={project.challengesSolved}
                        //     onSelect={() => setSelectedProject(project)}
                        // />
                        <ProjectCard 
                            key={project.id} 
                            {...project} 
                            onSelect={() => setSelectedProject(project)}    
                        />
                    ))}
                </div>
            )}

            {selectedProject && (
                <ProjectPopup
                    {...selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </section>
    );
}

export default Portfolio;