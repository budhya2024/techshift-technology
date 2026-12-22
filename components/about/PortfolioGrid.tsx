"use client";

import { useEffect, useState } from "react";
import { FiExternalLink, FiInfo, FiX } from "react-icons/fi";
import { getStoredProjects, fetchProjects, Project } from "@/lib/portfolioStore";

export default function PortfolioGrid() {
    const [projectsList, setProjectsList] = useState<Project[]>([]);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    useEffect(() => {
        setProjectsList(getStoredProjects());
        fetchProjects().then((res) => {
            if (Array.isArray(res)) setProjectsList(res);
        });

        const handleUpdate = () => {
            setProjectsList(getStoredProjects());
        };

        window.addEventListener("portfolio_updated", handleUpdate);
        return () => {
            window.removeEventListener("portfolio_updated", handleUpdate);
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setSelectedProject(null);
            }
        };
        if (selectedProject) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [selectedProject]);

    return (
        <section className="py-16 bg-background">
            <div className="container">

                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="sec-title">
                        Projects We Are Proud Of
                    </h2>
                    <p className="sec-desc mx-auto text-center">
                        A showcase of our best work across web development, mobile apps,
                        design, and digital marketing.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projectsList.map((project) => {
                        const tags = Array.isArray(project.tags) ? project.tags : [];
                        const visibleTags = tags.slice(0, 3);
                        const remainingCount = tags.length - visibleTags.length;

                        return (
                            <div
                                key={project.id}
                                onClick={() => setSelectedProject(project)}
                                className="bg-card border border-border hover:border-red-500/50 rounded-[4px] transition-all duration-300 group flex flex-col cursor-pointer overflow-hidden"
                            >
                                {/* Image */}
                                <div className="overflow-hidden relative aspect-[16/10] bg-muted">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                        <span className="inline-flex items-center gap-2 bg-white text-black text-xs font-bold px-4 py-2 rounded-[4px] shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                            <FiInfo className="w-3.5 h-3.5" />
                                            Show Info
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5 flex flex-col flex-1">
                                    {/* Category badge */}
                                    <span className="inline-block bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 mb-3 w-fit rounded-[4px]">
                                        {project.category}
                                    </span>

                                    {/* Title */}
                                    <h3 className="text-base font-bold text-foreground mb-2 line-clamp-2 group-hover:text-red-500 transition-colors">
                                        {project.title}
                                    </h3>

                                    {/* Short Description */}
                                    <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-4 line-clamp-2 flex-1">
                                        {project.description}
                                    </p>

                                    {/* Limited Tech Tags */}
                                    {visibleTags.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mb-4">
                                            {visibleTags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="border border-zinc-800 bg-black text-white text-[11px] px-3 py-0.5 rounded-full"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                            {remainingCount > 0 && (
                                                <span className="border border-border bg-muted text-muted-foreground text-[11px] font-semibold px-3 py-0.5 rounded-full">
                                                    +{remainingCount} more
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex items-center gap-2 mt-auto">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedProject(project);
                                            }}
                                            className="flex-1 flex items-center justify-center gap-1.5 border border-border hover:border-red-500/60 bg-background hover:bg-muted text-foreground text-xs font-bold py-2.5 px-3 rounded-[4px] transition-colors duration-300 cursor-pointer"
                                        >
                                            <FiInfo className="w-3.5 h-3.5" />
                                            Show Info
                                        </button>
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex-1 flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2.5 px-3 rounded-[4px] transition-colors duration-300"
                                        >
                                            <FiExternalLink className="w-3.5 h-3.5" />
                                            Live Demo
                                        </a>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>

            {/* Project Details Modal */}
            {selectedProject && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className="relative bg-card border border-border rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={() => setSelectedProject(null)}
                            aria-label="Close modal"
                            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                        >
                            <FiX className="w-5 h-5" />
                        </button>

                        {/* Modal Body */}
                        <div className="p-6 md:p-8 pr-14 space-y-5">
                            <div>
                                <span className="inline-block bg-red-600 text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 mb-3 rounded-[4px]">
                                    {selectedProject.category}
                                </span>
                                <h3 className="text-xl md:text-2xl font-bold text-foreground">
                                    {selectedProject.title}
                                </h3>
                            </div>

                            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                                {selectedProject.description}
                            </p>

                            {/* All Tags */}
                            {Array.isArray(selectedProject.tags) && selectedProject.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {selectedProject.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="border border-zinc-800 bg-black text-white text-xs px-3 py-1 rounded-full"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
