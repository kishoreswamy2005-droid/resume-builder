import React from 'react';
import { Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react';

// --- TEMPLATE 1: EXECUTIVE CLASSIC ---
const TemplateClassic = ({ data }) => {
  const { personal, education, experience, projects, skills } = data;
  return (
    <div className="bg-white p-8 md:p-12 text-slate-900 font-serif w-full h-full">
      <header className="border-b-2 border-slate-800 pb-4 mb-6 text-center">
        <h1 className="text-4xl font-bold uppercase tracking-widest text-slate-900 mb-1">{personal.fullName || 'Your Name'}</h1>
        <h2 className="text-xl text-slate-700 italic mb-3">{personal.jobTitle || 'Your Job Title'}</h2>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>{personal.phone}</span>}
          {personal.address && <span>{personal.address}</span>}
        </div>
      </header>
      {personal.summary && (
        <section className="mb-6">
          <p className="text-slate-800 leading-relaxed text-sm">{personal.summary}</p>
        </section>
      )}
      {experience && experience.length > 0 && (
        <section className="mb-6">
          <h3 className="text-lg font-bold uppercase tracking-widest border-b border-slate-300 mb-3 pb-1">Experience</h3>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold text-slate-900">{exp.role}</h4>
                  <span className="text-sm font-medium">{exp.duration}</span>
                </div>
                <div className="text-slate-700 font-medium italic mb-2">{exp.company}</div>
                <p className="text-sm text-slate-800 whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {education && education.length > 0 && (
        <section className="mb-6">
          <h3 className="text-lg font-bold uppercase tracking-widest border-b border-slate-300 mb-3 pb-1">Education</h3>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <h4 className="font-bold text-slate-900">{edu.degree}</h4>
                  <div className="text-slate-700 italic">{edu.institution}</div>
                </div>
                <span className="text-sm font-medium">{edu.duration || edu.year}</span>
              </div>
            ))}
          </div>
        </section>
      )}
      {projects && projects.length > 0 && (
        <section className="mb-6">
          <h3 className="text-lg font-bold uppercase tracking-widest border-b border-slate-300 mb-3 pb-1">Projects</h3>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <h4 className="font-bold text-slate-900 mb-1">{proj.title} {proj.link && <span className="text-sm font-normal italic text-slate-600">({proj.link})</span>}</h4>
                <p className="text-sm text-slate-800">{proj.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      {skills && skills.length > 0 && skills[0] !== "" && (
        <section>
          <h3 className="text-lg font-bold uppercase tracking-widest border-b border-slate-300 mb-3 pb-1">Skills</h3>
          <p className="text-sm text-slate-800 leading-relaxed">{skills.join(', ')}</p>
        </section>
      )}
    </div>
  );
};

// --- TEMPLATE 2: MODERN PROFESSIONAL ---
const TemplateModern = ({ data }) => {
  const { personal, education, experience, projects, skills } = data;
  return (
    <div className="bg-white flex w-full h-full text-slate-800 font-sans">
      {/* Sidebar */}
      <div className="w-1/3 bg-slate-900 text-white p-8 print-exact">
        <h1 className="text-3xl font-bold mb-2 leading-tight">{personal.fullName || 'Your Name'}</h1>
        <h2 className="text-lg text-blue-400 mb-8 font-medium">{personal.jobTitle || 'Your Job Title'}</h2>
        
        <div className="space-y-4 mb-8 text-sm text-slate-300">
          {personal.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-400" />
              <span className="break-all">{personal.email}</span>
            </div>
          )}
          {personal.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-400" />
              <span>{personal.phone}</span>
            </div>
          )}
          {personal.address && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span>{personal.address}</span>
            </div>
          )}
        </div>

        {skills && skills.length > 0 && skills[0] !== "" && (
          <div className="mb-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-100 mb-4 border-b border-slate-700 pb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                skill.trim() && (
                  <span key={index} className="px-2 py-1 bg-slate-800 text-slate-200 text-xs rounded border border-slate-700 print-exact">
                    {skill.trim()}
                  </span>
                )
              ))}
            </div>
          </div>
        )}

        {education && education.length > 0 && (
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-100 mb-4 border-b border-slate-700 pb-2">Education</h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-semibold text-slate-100 text-sm">{edu.degree}</h4>
                  <div className="text-slate-400 text-xs mb-1">{edu.institution}</div>
                  <div className="text-blue-400 text-xs font-medium">{edu.duration || edu.year}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-8 bg-white">
        {personal.summary && (
          <section className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-3 flex items-center gap-2">
              <div className="w-8 h-1 bg-blue-600 print-exact"></div> Profile
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm">
              {personal.summary}
            </p>
          </section>
        )}

        {experience && experience.length > 0 && (
          <section className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <div className="w-8 h-1 bg-blue-600 print-exact"></div> Experience
            </h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-4 border-l-2 border-slate-200">
                  <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-[7px] top-1.5 border-4 border-white print-exact"></div>
                  <h4 className="font-bold text-slate-800 text-base">{exp.role}</h4>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-blue-600 text-sm font-medium">{exp.company}</span>
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded print-exact">{exp.duration}</span>
                  </div>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {projects && projects.length > 0 && (
          <section>
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <div className="w-8 h-1 bg-blue-600 print-exact"></div> Projects
            </h3>
            <div className="space-y-5">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <h4 className="font-bold text-slate-800 text-base flex justify-between">
                    {proj.title}
                  </h4>
                  {proj.link && <div className="text-blue-500 text-xs mb-1">{proj.link}</div>}
                  <p className="text-sm text-slate-600 mt-1">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

// --- TEMPLATE 3: SLEEK MINIMAL ---
const TemplateMinimal = ({ data }) => {
  const { personal, education, experience, projects, skills } = data;
  return (
    <div className="bg-white p-10 md:p-14 text-slate-800 font-sans w-full h-full">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-light tracking-tight text-slate-900 mb-2">{personal.fullName || 'Your Name'}</h1>
          <h2 className="text-xl text-slate-500 font-medium">{personal.jobTitle || 'Your Job Title'}</h2>
        </div>
        <div className="text-right text-sm text-slate-500 space-y-1">
          {personal.email && <div>{personal.email}</div>}
          {personal.phone && <div>{personal.phone}</div>}
          {personal.address && <div>{personal.address}</div>}
        </div>
      </header>

      {personal.summary && (
        <section className="mb-10">
          <p className="text-slate-600 text-base leading-relaxed max-w-3xl">
            {personal.summary}
          </p>
        </section>
      )}

      {experience && experience.length > 0 && (
        <section className="mb-10 flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Experience</h3>
          </div>
          <div className="w-full md:w-3/4 space-y-8">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                  <h4 className="text-lg font-medium text-slate-900">{exp.role} <span className="text-slate-400 mx-2">|</span> {exp.company}</h4>
                  <span className="text-sm text-slate-500">{exp.duration}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {education && education.length > 0 && (
        <section className="mb-10 flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Education</h3>
          </div>
          <div className="w-full md:w-3/4 space-y-6">
            {education.map((edu) => (
              <div key={edu.id} className="flex flex-col md:flex-row md:justify-between md:items-baseline">
                <div>
                  <h4 className="text-lg font-medium text-slate-900">{edu.degree}</h4>
                  <div className="text-slate-600 text-sm">{edu.institution}</div>
                </div>
                <span className="text-sm text-slate-500 mt-1 md:mt-0">{edu.duration || edu.year}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {(projects?.length > 0 || (skills && skills.length > 0 && skills[0] !== "")) && (
        <div className="flex flex-col md:flex-row gap-6">
           <div className="w-full md:w-1/4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Additional</h3>
          </div>
          <div className="w-full md:w-3/4 space-y-8">
            {skills && skills.length > 0 && skills[0] !== "" && (
              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-2">Skills</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{skills.join(' • ')}</p>
              </div>
            )}
            
            {projects && projects.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-4">Projects</h4>
                <div className="space-y-4">
                  {projects.map((proj) => (
                    <div key={proj.id}>
                      <h5 className="font-medium text-slate-800 flex items-center gap-2">
                        {proj.title}
                        {proj.link && <span className="text-xs text-slate-400 font-normal">({proj.link})</span>}
                      </h5>
                      <p className="text-sm text-slate-600 mt-1">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// --- TEMPLATE 4: CREATIVE EDGE ---
const TemplateCreative = ({ data }) => {
  const { personal, education, experience, projects, skills } = data;
  return (
    <div className="bg-white text-slate-800 font-sans w-full h-full relative">
      <header className="bg-purple-600 text-white p-10 print-exact relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3"></div>
        <h1 className="text-5xl font-extrabold tracking-tight mb-2 relative z-10">{personal.fullName || 'Your Name'}</h1>
        <h2 className="text-2xl font-medium text-purple-200 relative z-10">{personal.jobTitle || 'Your Job Title'}</h2>
      </header>

      <div className="bg-slate-900 text-slate-300 p-4 px-10 flex flex-wrap gap-6 text-sm print-exact">
        {personal.email && <div className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-purple-400"/> <span>{personal.email}</span></div>}
        {personal.phone && <div className="flex items-center gap-1.5"><Phone className="w-4 h-4 text-purple-400"/> <span>{personal.phone}</span></div>}
        {personal.address && <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-purple-400"/> <span>{personal.address}</span></div>}
      </div>

      <div className="p-10">
        {personal.summary && (
          <section className="mb-8 bg-purple-50 p-6 rounded-xl border border-purple-100 print-exact">
            <p className="text-slate-700 leading-relaxed font-medium">
              {personal.summary}
            </p>
          </section>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-8">
            {experience && experience.length > 0 && (
              <section>
                <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                  <span className="w-8 h-8 rounded bg-purple-100 text-purple-600 flex items-center justify-center mr-3 text-lg print-exact">💼</span>
                  Experience
                </h3>
                <div className="space-y-6">
                  {experience.map((exp) => (
                    <div key={exp.id} className="relative">
                      <h4 className="font-bold text-xl text-slate-800">{exp.role}</h4>
                      <div className="flex items-center gap-3 mt-1 mb-3">
                        <span className="font-semibold text-purple-600">{exp.company}</span>
                        <span className="w-1.5 h-1.5 bg-slate-300 rounded-full print-exact"></span>
                        <span className="text-sm font-medium text-slate-500">{exp.duration}</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-sm">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {projects && projects.length > 0 && (
              <section>
                <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center mt-8">
                  <span className="w-8 h-8 rounded bg-purple-100 text-purple-600 flex items-center justify-center mr-3 text-lg print-exact">🚀</span>
                  Projects
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-5 border-2 border-slate-100 rounded-xl hover:border-purple-200 transition-colors print-exact">
                      <h4 className="font-bold text-lg text-slate-800 mb-1">{proj.title}</h4>
                      {proj.link && <a href={`https://${proj.link.replace(/^https?:\/\//, '')}`} className="text-sm text-purple-500 font-medium mb-2 inline-block">{proj.link}</a>}
                      <p className="text-sm text-slate-600">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="space-y-8">
            {skills && skills.length > 0 && skills[0] !== "" && (
              <section>
                <h3 className="text-2xl font-bold text-slate-900 mb-5 flex items-center">
                  <span className="w-8 h-8 rounded bg-purple-100 text-purple-600 flex items-center justify-center mr-3 text-lg print-exact">⚡</span>
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    skill.trim() && (
                      <span key={index} className="px-3 py-1.5 bg-purple-50 text-purple-700 font-medium text-sm rounded-lg print-exact">
                        {skill.trim()}
                      </span>
                    )
                  ))}
                </div>
              </section>
            )}

            {education && education.length > 0 && (
              <section>
                <h3 className="text-2xl font-bold text-slate-900 mb-5 flex items-center mt-8">
                  <span className="w-8 h-8 rounded bg-purple-100 text-purple-600 flex items-center justify-center mr-3 text-lg print-exact">🎓</span>
                  Education
                </h3>
                <div className="space-y-5">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <h4 className="font-bold text-slate-800 text-base">{edu.degree}</h4>
                      <div className="text-purple-600 font-medium text-sm my-0.5">{edu.institution}</div>
                      <div className="text-slate-500 text-sm font-medium">{edu.duration || edu.year}</div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN PREVIEW COMPONENT ---
const ResumePreview = React.forwardRef(({ data, template }, ref) => {
  return (
    <div ref={ref} className="bg-white shadow-2xl rounded-sm w-full max-w-[210mm] mx-auto min-h-[297mm] overflow-hidden print:shadow-none print:m-0 print:min-h-0" style={{ boxSizing: 'border-box' }}>
      {template === 'classic' && <TemplateClassic data={data} />}
      {template === 'modern' && <TemplateModern data={data} />}
      {template === 'minimal' && <TemplateMinimal data={data} />}
      {template === 'creative' && <TemplateCreative data={data} />}
    </div>
  );
});

export default ResumePreview;
