import { useEffect } from "react";

function ProjectPopup({
    name,
    screenshot,
    githubRepo,
    techUsed,
    shortWriteUp,
    whatItDoes,
    whatYouLearned,
    role,
    challengesSolved,
    onClose,
}) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label={name}
        >
            <div
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl ring-1 ring-slate-200"
                onClick={(e) => e.stopPropagation()}
            >
                {screenshot && (
                    <img
                        src={screenshot}
                        alt={`${name} screenshot`}
                        className="h-60 w-full object-cover"
                    />
                )}

                <div className="space-y-4 p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900">{name}</h2>
                            {shortWriteUp && (
                                <p className="mt-1 text-sm text-slate-600">{shortWriteUp}</p>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
                        >
                            Close
                        </button>
                    </div>

                    {techUsed?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                            {techUsed.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className="space-y-2.5 border-t border-slate-100 pt-4 text-sm text-slate-700">
                        <p>
                            <span className="font-semibold text-slate-900">
                                What the project does:
                            </span>{" "}
                            {whatItDoes}
                        </p>
                        <p>
                            <span className="font-semibold text-slate-900">
                                What you learned:
                            </span>{" "}
                            {whatYouLearned}
                        </p>
                        {role && (
                            <p>
                                <span className="font-semibold text-slate-900">Your role:</span>{" "}
                                {role}
                            </p>
                        )}
                        <p>
                            <span className="font-semibold text-slate-900">
                                Challenges solved:
                            </span>{" "}
                            {challengesSolved}
                        </p>
                    </div>

                    <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
                        {githubRepo && (
                            <a
                                href={githubRepo}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
                            >
                                Open GitHub Repo
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProjectPopup;