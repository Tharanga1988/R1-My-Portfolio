import { useState } from "react";
import { projectsData } from "../data/projects";
import { ProjectCard } from "../components/ProjectCard";
import ProjectPopup from "../components/ProjectPopup";

function Portfolio() {

    const [showProjects, setShowProjects] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredProjects = projectsData.filter((project) => {
        if (!normalizedQuery) return true;

        const matchesName = project.name?.toLowerCase().includes(normalizedQuery);
        const matchesDescription = project.shortWriteUp?.toLowerCase().includes(normalizedQuery);
        const matchesTech = project.techUsed?.some((tech) => tech.toLowerCase().includes(normalizedQuery));

        return matchesName || matchesDescription || matchesTech;
    });

    // console.log("projectsData:", projectsData);
    // console.log("normalizedQuery:", JSON.stringify(normalizedQuery));
    // console.log("filteredProjects:", filteredProjects);

    return (
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                        My Projects
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Click preview to load projects, search by name or tech, and click any
                        card for details.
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
                <>
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative flex-1">
                            <label htmlFor="project-search" className="sr-only">Search projects</label> {/*Screen Readers Only */}
                            <input
                                id="project-search"
                                name="projectSearch"
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by project name, description, or tech (e.g. React, CSS)..."
                                aria-label="Search projects"
                                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 shadow-2xs transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                            />
                        </div>

                        {searchQuery && (
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    {filteredProjects.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredProjects.map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    {...project}
                                    onSelect={() => setSelectedProject(project)}
                                />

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

                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
                            <p className="text-sm font-medium text-slate-700">
                                No projects matched &ldquo;{searchQuery}&rdquo;.
                            </p>
                            {/* <p>No projects matched {`“${searchQuery}”`}.</p> */}
                            
                            <button
                                type="button"
                                onClick={() => setSearchQuery("")}
                                className="mt-3 text-sm font-medium text-indigo-600 hover:underline"
                            >
                                Reset search
                            </button>
                        </div>
                    )}
                </>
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