import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

const ResumeForm = ({ resumeData, setResumeData }) => {
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [name]: value }
    }));
  };

  const handleArrayChange = (section, index, field, value) => {
    setResumeData(prev => {
      const newArray = [...prev[section]];
      newArray[index] = { ...newArray[index], [field]: value };
      return { ...prev, [section]: newArray };
    });
  };

  const addItem = (section, itemTemplate) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], { id: Date.now(), ...itemTemplate }]
    }));
  };

  const removeItem = (section, id) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id)
    }));
  };

  const handleSkillsChange = (e) => {
    const skillsArray = e.target.value.split(',').map(s => s.trim());
    setResumeData(prev => ({ ...prev, skills: skillsArray }));
  };

  return (
    <div className="space-y-8 p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
      
      {/* Personal Details */}
      <section>
        <h2 className="text-2xl font-semibold text-slate-800 mb-4 border-b pb-2">Personal Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input type="text" name="fullName" value={resumeData.personal.fullName} onChange={handlePersonalChange} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" placeholder="e.g. John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
            <input type="text" name="jobTitle" value={resumeData.personal.jobTitle} onChange={handlePersonalChange} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" placeholder="e.g. Software Engineer" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input type="email" name="email" value={resumeData.personal.email} onChange={handlePersonalChange} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" placeholder="e.g. john@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
            <input type="text" name="phone" value={resumeData.personal.phone} onChange={handlePersonalChange} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" placeholder="e.g. +1 234 567 890" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
            <input type="text" name="address" value={resumeData.personal.address} onChange={handlePersonalChange} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" placeholder="e.g. New York, NY" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">Professional Summary</label>
            <textarea name="summary" value={resumeData.personal.summary} onChange={handlePersonalChange} rows="3" className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" placeholder="A brief summary of your professional background..."></textarea>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section>
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-2xl font-semibold text-slate-800">Experience</h2>
          <button onClick={() => addItem('experience', { role: '', company: '', duration: '', description: '' })} className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium">
            <Plus className="w-4 h-4 mr-1" /> Add Experience
          </button>
        </div>
        <div className="space-y-6">
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative group">
              <button onClick={() => removeItem('experience', exp.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 className="w-5 h-5" />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Role / Job Title</label>
                  <input type="text" value={exp.role} onChange={(e) => handleArrayChange('experience', index, 'role', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="e.g. Frontend Developer" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                  <input type="text" value={exp.company} onChange={(e) => handleArrayChange('experience', index, 'company', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="e.g. Google" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Duration</label>
                  <input type="text" value={exp.duration} onChange={(e) => handleArrayChange('experience', index, 'duration', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="e.g. Jan 2020 - Present" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea value={exp.description} onChange={(e) => handleArrayChange('experience', index, 'description', e.target.value)} rows="2" className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="Describe your responsibilities..."></textarea>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-2xl font-semibold text-slate-800">Education</h2>
          <button onClick={() => addItem('education', { degree: '', institution: '', year: '' })} className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium">
            <Plus className="w-4 h-4 mr-1" /> Add Education
          </button>
        </div>
        <div className="space-y-4">
          {resumeData.education.map((edu, index) => (
            <div key={edu.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative group flex flex-col md:flex-row gap-4">
              <button onClick={() => removeItem('education', edu.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 className="w-5 h-5" />
              </button>
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">Degree</label>
                <input type="text" value={edu.degree} onChange={(e) => handleArrayChange('education', index, 'degree', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="e.g. B.S. Computer Science" />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">Institution</label>
                <input type="text" value={edu.institution} onChange={(e) => handleArrayChange('education', index, 'institution', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="e.g. MIT" />
              </div>
              <div className="w-full md:w-1/4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Year</label>
                <input type="text" value={edu.year} onChange={(e) => handleArrayChange('education', index, 'year', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="e.g. 2018 - 2022" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section>
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-2xl font-semibold text-slate-800">Projects</h2>
          <button onClick={() => addItem('projects', { title: '', description: '', link: '' })} className="flex items-center text-sm text-blue-600 hover:text-blue-700 font-medium">
            <Plus className="w-4 h-4 mr-1" /> Add Project
          </button>
        </div>
        <div className="space-y-4">
          {resumeData.projects.map((proj, index) => (
            <div key={proj.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative group">
              <button onClick={() => removeItem('projects', proj.id)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 className="w-5 h-5" />
              </button>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Project Title</label>
                  <input type="text" value={proj.title} onChange={(e) => handleArrayChange('projects', index, 'title', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="e.g. Portfolio Website" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Link / URL</label>
                  <input type="text" value={proj.link} onChange={(e) => handleArrayChange('projects', index, 'link', e.target.value)} className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="e.g. github.com/my-project" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <textarea value={proj.description} onChange={(e) => handleArrayChange('projects', index, 'description', e.target.value)} rows="2" className="w-full p-2 border border-slate-300 rounded-lg bg-white" placeholder="What did you build?"></textarea>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-2xl font-semibold text-slate-800 mb-4 border-b pb-2">Skills</h2>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Skills (comma separated)</label>
          <input type="text" value={resumeData.skills.join(', ')} onChange={handleSkillsChange} className="w-full p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors" placeholder="e.g. React, Node.js, Python, Leadership" />
        </div>
      </section>

    </div>
  );
};

export default ResumeForm;
