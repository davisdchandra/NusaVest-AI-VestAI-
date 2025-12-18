
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Energy': return 'bg-yellow-100 text-yellow-800';
      case 'Technology': return 'bg-blue-100 text-blue-800';
      case 'Infrastructure': return 'bg-indigo-100 text-indigo-800';
      case 'Social': return 'bg-purple-100 text-purple-800';
      case 'Environment': return 'bg-green-100 text-green-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wider ${getCategoryColor(project.category)}`}>
            {project.category}
          </span>
          <span className="text-emerald-600 font-bold">{project.roi} ROI</span>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2">{project.title}</h3>
        <p className="text-slate-600 text-sm line-clamp-2 mb-4">{project.description}</p>
        
        <div className="grid grid-cols-2 gap-4 text-xs text-slate-500 mb-4">
          <div>
            <span className="block font-semibold text-slate-400 uppercase tracking-tighter">Budget</span>
            <span className="text-slate-900 font-medium">{project.budget}</span>
          </div>
          <div>
            <span className="block font-semibold text-slate-400 uppercase tracking-tighter">Location</span>
            <span className="text-slate-900 font-medium">{project.location}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {project.tags.map(tag => (
            <span key={tag} className="bg-slate-50 text-slate-400 px-2 py-0.5 rounded text-[10px] font-medium border border-slate-100">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
        <span className={`text-xs font-semibold ${project.status === 'Open' ? 'text-emerald-500' : 'text-amber-500'}`}>
          ● {project.status}
        </span>
        <button className="text-blue-600 text-sm font-semibold hover:underline">View Details</button>
      </div>
    </div>
  );
};

export default ProjectCard;
