import React, { useState, useRef } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import { Download, LayoutTemplate, FileText, Eye } from 'lucide-react';
import html2pdf from 'html2pdf.js';

function App() {
  const [selectedTemplate, setSelectedTemplate] = useState('classic');
  const [viewMode, setViewMode] = useState('side-by-side'); // 'side-by-side' or 'final-preview'
  const [resumeData, setResumeData] = useState({
    personal: {
      fullName: 'John Doe',
      jobTitle: 'Software Engineer',
      email: 'john.doe@example.com',
      phone: '+1 234 567 890',
      address: 'San Francisco, CA',
      summary: 'Passionate software engineer with 5+ years of experience in building scalable web applications. Proven ability to leverage modern technologies to drive business success and improve user experience.',
    },
    education: [
      { id: 1, degree: 'B.S. Computer Science', institution: 'University of Technology', year: '2018 - 2022' }
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'Tailwind CSS', 'TypeScript', 'GraphQL'],
    projects: [
      { id: 1, title: 'E-Commerce Platform', description: 'Built a full-stack e-commerce app using MERN stack with Stripe integration.', link: 'github.com/johndoe/ecommerce' }
    ],
    experience: [
      { id: 1, role: 'Frontend Developer', company: 'Tech Corp', duration: 'Jan 2022 - Present', description: 'Developed responsive UI components using React and Tailwind CSS. Improved page load speed by 30%.' }
    ]
  });

  const resumeRef = useRef();

  const handleDownloadPdf = () => {
    const element = resumeRef.current;
    const opt = {
      margin:       0,
      filename:     `${resumeData.personal.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };

  const templates = [
    { id: 'classic', name: 'Executive Classic', desc: 'Traditional layout ideal for Corporate, Legal, and Finance.' },
    { id: 'modern', name: 'Modern Professional', desc: 'Clean sidebar style for Technology, Engineering, & Startups.' },
    { id: 'minimal', name: 'Sleek Minimal', desc: 'Ultra-clean, elegant spacing best for Business Analytics.' },
    { id: 'creative', name: 'Creative Edge', desc: 'Bold visual statements perfect for Marketing & Design.' }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-20 print-hide">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              R
            </div>
            <h1 className="text-xl font-bold text-slate-800">Resume Builder</h1>
          </div>
          <button 
            onClick={handleDownloadPdf}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-sm hover:shadow-md"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Download PDF</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* Template Selector */}
        <section className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 print-hide">
          <div className="flex items-center gap-2 mb-4">
            <LayoutTemplate className="w-5 h-5 text-slate-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">Choose Design Template</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {templates.map(tpl => (
              <button
                key={tpl.id}
                onClick={() => setSelectedTemplate(tpl.id)}
                className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                  selectedTemplate === tpl.id 
                    ? 'border-blue-500 bg-blue-50 shadow-md transform scale-[1.02]' 
                    : 'border-slate-100 hover:border-blue-200 hover:bg-slate-50'
                }`}
              >
                <h3 className="font-bold text-slate-800 mb-1">{tpl.name}</h3>
                <p className="text-xs text-slate-500 mb-3 line-clamp-2">{tpl.desc}</p>
                <div className={`h-2 w-full rounded-sm opacity-80 ${
                  tpl.id === 'classic' ? 'bg-slate-800' :
                  tpl.id === 'modern' ? 'bg-slate-900' :
                  tpl.id === 'minimal' ? 'bg-slate-300' :
                  'bg-purple-600'
                }`}></div>
              </button>
            ))}
          </div>
        </section>

        {/* View Toggle */}
        <div className="flex justify-end mb-6 print-hide">
          <div className="inline-flex bg-white rounded-full p-1 shadow-sm border border-slate-200">
            <button
              onClick={() => setViewMode('side-by-side')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-colors ${
                viewMode === 'side-by-side'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              <FileText className="w-4 h-4" />
              Side-by-Side
            </button>
            <button
              onClick={() => setViewMode('final-preview')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm transition-colors ${
                viewMode === 'final-preview'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              <Eye className="w-4 h-4" />
              Final Preview
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start print:block">
          
          {/* Form Column - Only show in side-by-side mode */}
          {viewMode === 'side-by-side' && (
            <div className="w-full lg:w-5/12 xl:w-1/3 print-hide">
              <div className="sticky top-24">
                <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
              </div>
            </div>
          )}

          {/* Preview Column */}
          <div className={`w-full ${viewMode === 'side-by-side' ? 'lg:w-7/12 xl:w-2/3' : ''} overflow-auto flex justify-center pb-20 print:w-full print:block print:overflow-visible print:pb-0 transition-all duration-300`}>
            <div className="relative group">
              <ResumePreview data={resumeData} template={selectedTemplate} ref={resumeRef} />
            </div>
          </div>

        </div>
      </main>

    </div>
  );
}

export default App;
