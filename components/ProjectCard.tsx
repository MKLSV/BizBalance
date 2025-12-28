
import React from 'react';
import { Project, ProjectStatus } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.ACTIVE: return 'bg-emerald-100 text-emerald-700';
      case ProjectStatus.COMPLETED: return 'bg-blue-100 text-blue-700';
      case ProjectStatus.ON_HOLD: return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
            {project.name}
          </h3>
          <p className="text-sm text-slate-500">{project.client}</p>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusColor(project.status)}`}>
          {project.status}
        </span>
      </div>
      
      <div className="flex items-center justify-between mt-6">
        <div>
          <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">Бюджет</span>
          <p className="text-xl font-bold text-slate-900">
            {project.budget.toLocaleString()} <span className="text-slate-500 text-sm font-normal">{project.currency}</span>
          </p>
        </div>
        <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
