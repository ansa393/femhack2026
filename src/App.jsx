import React, { useState } from 'react';
import './App.css';

// --- Initial Mock Data ---
const initialData = {
  personal: {
    fullName: "Alex Johnson",
    title: "Senior Product Designer",
    email: "alex.j@example.com",
    phone: "+1 (555) 123-4567",
    website: "www.alexdesign.com",
    location: "San Francisco, CA",
    summary: "Creative and detail-oriented Product Designer with over 5 years of experience in building user-centric digital products. Proficient in UI/UX principles, prototyping, and front-end technologies. Passionate about creating seamless web experiences."
  },
  experience: [
    {
      id: 1,
      role: "Senior UI/UX Designer",
      company: "TechFlow Solutions",
      date: "2021 - Present",
      description: "Led the redesign of the core SaaS platform resulting in a 30% increase in user engagement. Managed a team of 4 junior designers and established a comprehensive design system."
    },
    {
      id: 2,
      role: "Product Designer",
      company: "Creative Pulse",
      date: "2018 - 2021",
      description: "Collaborated with cross-functional teams to launch mobile applications. Conducted user research and usability testing to iterate on product features."
    }
  ],
  education: [
    {
      id: 1,
      degree: "Bachelor of Fine Arts in Design",
      school: "University of California, Berkeley",
      date: "2014 - 2018"
    }
  ],
  skills: "Figma, Adobe XD, React.js, Tailwind CSS, Prototyping, User Research, HTML5, CSS3"
};

// --- Helper Component: Input Fields ---
const InputGroup = ({ label, value, onChange, type = "text", placeholder, isTextArea = false }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
    {isTextArea ? (
      <textarea
        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition text-sm"
        rows="4"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    ) : (
      <input
        type={type}
        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition text-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    )}
  </div>
);

// --- Component: Editor (Left Side) ---
const Editor = ({ data, setData }) => {
  const updatePersonal = (field, value) => {
    setData({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const addExperience = () => {
    const newExp = { id: Date.now(), role: "Job Title", company: "Company Name", date: "Date", description: "Description..." };
    setData({ ...data, experience: [...data.experience, newExp] });
  };

  const updateExperience = (id, field, value) => {
    const updatedExp = data.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp);
    setData({ ...data, experience: updatedExp });
  };

  const removeExperience = (id) => {
    setData({ ...data, experience: data.experience.filter(exp => exp.id !== id) });
  };

  return (
    <div className="w-full lg:w-5/12 h-screen bg-white border-r border-slate-200 flex flex-col no-print">
      {/* Header */}
      <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-white z-10 shadow-sm">
        <h2 className="text-xl font-bold text-slate-800">Resume Builder</h2>
        <button 
          onClick={() => window.print()} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow text-sm font-medium transition flex items-center gap-2"
        >
          <span>Download PDF</span>
        </button>
      </div>

      {/* Scrollable Form Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        
        {/* Personal Details */}
        <section>
          <h3 className="text-lg font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100">Personal Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputGroup label="Full Name" value={data.personal.fullName} onChange={(v) => updatePersonal('fullName', v)} />
            <InputGroup label="Job Title" value={data.personal.title} onChange={(v) => updatePersonal('title', v)} />
            <InputGroup label="Email" value={data.personal.email} onChange={(v) => updatePersonal('email', v)} />
            <InputGroup label="Phone" value={data.personal.phone} onChange={(v) => updatePersonal('phone', v)} />
            <InputGroup label="Location" value={data.personal.location} onChange={(v) => updatePersonal('location', v)} />
            <InputGroup label="Website" value={data.personal.website} onChange={(v) => updatePersonal('website', v)} />
          </div>
          <InputGroup label="Professional Summary" value={data.personal.summary} onChange={(v) => updatePersonal('summary', v)} isTextArea={true} />
        </section>

        {/* Experience */}
        <section>
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800">Experience</h3>
            <button onClick={addExperience} className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-1 rounded font-medium transition">
              + Add Job
            </button>
          </div>
          
          <div className="space-y-6">
            {data.experience.map((exp) => (
              <div key={exp.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200 relative group transition hover:shadow-sm">
                <button onClick={() => removeExperience(exp.id)} className="absolute top-2 right-2 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition">
                  Remove
                </button>
                <div className="grid grid-cols-2 gap-4">
                  <InputGroup label="Role" value={exp.role} onChange={(v) => updateExperience(exp.id, 'role', v)} />
                  <InputGroup label="Company" value={exp.company} onChange={(v) => updateExperience(exp.id, 'company', v)} />
                  <div className="col-span-2">
                    <InputGroup label="Date Range" value={exp.date} onChange={(v) => updateExperience(exp.id, 'date', v)} />
                  </div>
                  <div className="col-span-2">
                    <InputGroup label="Description" value={exp.description} onChange={(v) => updateExperience(exp.id, 'description', v)} isTextArea={true} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h3 className="text-lg font-semibold text-slate-800 mb-4 pb-2 border-b border-slate-100">Skills</h3>
          <InputGroup label="List your skills (comma separated)" value={data.skills} onChange={(v) => setData({...data, skills: v})} isTextArea={true} />
        </section>
      </div>
    </div>
  );
};

// --- Component: Preview (Right Side / A4 Paper) ---
const Preview = ({ data }) => {
  const skillsList = data.skills.split(',').map(s => s.trim()).filter(s => s.length > 0);

  return (
    <div className="flex-1 bg-slate-200 h-screen overflow-y-auto flex justify-center p-8 print:p-0 print:bg-white print:overflow-visible print:h-auto">
      {/* A4 Paper Div */}
      <div 
        className="bg-white shadow-2xl print:shadow-none flex flex-col print:block"
        style={{ width: '210mm', minHeight: '297mm' }}
      >
        {/* Header */}
        <div className="bg-slate-900 text-white p-10 print:p-8">
          <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">{data.personal.fullName}</h1>
          <p className="text-blue-300 text-lg font-medium tracking-wide mb-6">{data.personal.title}</p>
          
          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            {data.personal.email && <div>{data.personal.email}</div>}
            {data.personal.phone && <div> • {data.personal.phone}</div>}
            {data.personal.location && <div> • {data.personal.location}</div>}
            {data.personal.website && <div> • {data.personal.website}</div>}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-10 flex flex-col gap-8 text-slate-700 print:p-8">
          
          {/* Summary */}
          {data.personal.summary && (
            <section>
              <h2 className="text-sm font-bold uppercase text-slate-900 border-b-2 border-slate-200 pb-2 mb-3 tracking-wider">Profile</h2>
              <p className="text-sm leading-relaxed text-slate-800">{data.personal.summary}</p>
            </section>
          )}

          {/* Experience */}
          <section>
            <h2 className="text-sm font-bold uppercase text-slate-900 border-b-2 border-slate-200 pb-2 mb-4 tracking-wider">Experience</h2>
            <div className="space-y-6">
              {data.experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-slate-900 text-base">{exp.role}</h3>
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">{exp.date}</span>
                  </div>
                  <div className="text-sm text-blue-600 font-semibold mb-2">{exp.company}</div>
                  <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-8">
            {/* Education */}
            <section>
              <h2 className="text-sm font-bold uppercase text-slate-900 border-b-2 border-slate-200 pb-2 mb-4 tracking-wider">Education</h2>
              <div className="space-y-4">
                {data.education.map(edu => (
                  <div key={edu.id}>
                    <h3 className="font-bold text-slate-900 text-sm">{edu.degree}</h3>
                    <div className="text-sm text-slate-700 font-medium">{edu.school}</div>
                    <div className="text-xs text-slate-500 mt-1">{edu.date}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section>
              <h2 className="text-sm font-bold uppercase text-slate-900 border-b-2 border-slate-200 pb-2 mb-4 tracking-wider">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skillsList.map((skill, index) => (
                  <span key={index} className="text-xs bg-slate-100 border border-slate-200 text-slate-700 px-2 py-1 rounded font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [data, setData] = useState(initialData);

  return (
    <>
      <style>{`
        @media print {
          @page { margin: 0; size: auto; }
          body { background: white; }
          .no-print { display: none !important; }
          .print-area { box-shadow: none; margin: 0; width: 100%; height: 100%; }
        }
        /* Custom scrollbar for editor */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      `}</style>

      <div className="flex h-screen w-full flex-col lg:flex-row text-slate-800 font-sans">
        <Editor data={data} setData={setData} />
        <Preview data={data} />
      </div>
    </>
  );
}