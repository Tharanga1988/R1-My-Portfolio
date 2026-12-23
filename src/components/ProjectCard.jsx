export function ProjectCard({
    name,
    screenshot,
    githubRepo,
    techUsed,
    shortWriteUp,
    whatItDoes,
    whatYouLearned,
    role,
    challengesSolved,
    onSelect,
}) {
    return (
        <article 
            onClick={onSelect}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect?.();
                }
            }}
            tabIndex={0}
            role="button"
            className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition hover:-translate-0.5 hover:shadow-md"
        >
            {screenshot && (
                <img 
                src={screenshot}
                alt={`${name} screenshot`}
                className="h-48 w-full object-cover"
                />
            )}

            <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug text-slate-900">
                        {name}
                    </h3>
                    {githubRepo && (
                        <a 
                            href={githubRepo}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="shrink-0 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 transition hover:bg-slate-200 hover:text-slate-900"
                        >
                            GitHub Repo
                        </a>
                    )}
                </div>

                <p className="text-sm leading-relaxed text-slate-600">{shortWriteUp}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                    {techUsed?.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
                
                <div className="mt-auto space-y-2 border-t border-slate-100 pt-3 text-sm text-slate-700">
                    <p>
                        <span className="font-semibold text-slate-900">
                            What the oroject does:
                        </span>{" "} {whatItDoes}
                    </p>
                    <p>
                        <span className="font-semibold text-slate-900">
                            What you learned:
                        </span> {" "} {whatYouLearned}
                    </p>
                    {role && (
                        <p>
                            <span className="font-semibold text-slate-900">Your role:</span>
                            {role}
                        </p>
                    )}
                    <p>
                        <span className="font-semibold text-slate-900">
                            Challenges solved:
                        </span>{" "} {challengesSolved}
                    </p>
                </div>
            </div>
        </article>
    );
}