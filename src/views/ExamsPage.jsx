import React, { useState } from 'react';

const INITIAL_MARKS_DATA = [
  { id: 'STU-2023-001', name: 'Emma Watson', classSection: 'Class 10 A', math: 92, advAlgebra: 88, statistics: 95, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-118', name: 'Sophia Chen', classSection: 'Class 10 A', math: 78, advAlgebra: 82, statistics: 95, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-055', name: 'Lucas Garcia', classSection: 'Class 10 A', math: 65, advAlgebra: 70, statistics: 68, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-089', name: 'Olivia Smith', classSection: 'Class 10 B', math: 89, advAlgebra: 91, statistics: 86, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-227', name: 'Aarohi Patel', classSection: 'Class 10 A', math: 82, advAlgebra: 79, statistics: 84, avatar: 'https://unsplash.com' },
  { id: 'STU-2023-201', name: 'Ethan Nguyen', classSection: 'Class 10 B', math: 74, advAlgebra: 76, statistics: 72, avatar: 'https://unsplash.com' },
];

const UNIT_TABS = [
  { id: 'unit1', label: 'Unit 1 - Algebra basics', date: 'Feb 2026' },
  { id: 'unit2', label: 'Unit 2 - Linear Equations', date: 'Mar 2026' },
  { id: 'unit3', label: 'Unit 3 - Quadratic Equations', date: 'Apr 2026' },
];

export default function ExamsPage() {
  const [studentsMarks, setStudentsMarks] = useState(INITIAL_MARKS_DATA);
  const [activeUnit, setActiveUnit] = useState('unit3');
  const [selectedClass, setSelectedClass] = useState('Class 10 A');

  // 1. Live Input Marks Handler
  const handleScoreChange = (studentId, subjectField, value) => {
    // Clamp values string inputs safely between a score range of 0 and 100
    const score = value === '' ? 0 : Math.min(100, Math.max(0, parseInt(value) || 0));
    setStudentsMarks(prev => prev.map(student => 
      student.id === studentId ? { ...student, [subjectField]: score } : student
    ));
  };

  // 2. Automated Grade Evaluation Logic Engine
  const calculateGradeAndTotal = (math, advAlgebra, stats) => {
    const total = math + advAlgebra + stats;
    const percentage = (total / 300) * 100;
    
    let grade = 'Grade F';
    if (percentage >= 90) grade = 'Grade A+';
    else if (percentage >= 85) grade = 'Grade A-';
    else if (percentage >= 80) grade = 'Grade A';
    else if (percentage >= 75) grade = 'Grade B+';
    else if (percentage >= 70) grade = 'Grade B';
    else if (percentage >= 60) grade = 'Grade C+';
    else if (percentage >= 50) grade = 'Grade C';

    return { total, grade, percentage };
  };

  // 3. Dropdown Filtering Pipeline
  const filteredStudents = studentsMarks.filter(s => s.classSection === selectedClass);

  const handlePublishMarks = () => {
    alert(`Successfully published marks for ${selectedClass} under ${UNIT_TABS.find(u => u.id === activeUnit)?.label}!`);
  };

  return (
    <div className="w-full font-sans pb-24 relative min-h-[calc(100vh-140px)] text-slate-800">
      
      {/* HEADER ACTION NAVIGATION BLOCK */}
      <section className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 mb-1">Exam Marks</h1>
          <p className="text-sm text-slate-500">Enter marks and track student performance</p>
        </div>
        <button 
          type="button"
          onClick={handlePublishMarks}
          className="px-5 py-2.5 bg-[#4F39F6] text-white font-bold text-xs rounded-xl hover:bg-[#3b27db] shadow-md shadow-indigo-600/10 transition cursor-pointer"
        >
          📢 Publish Marks
        </button>
      </section>

      {/* TOP SUMMARY STATS MATRIX CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EEECFF] text-[#4F39F6] text-xl flex items-center justify-center font-bold">📘</div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">238/300</h2>
            <p className="text-[11px] text-slate-400 font-bold mt-0.5">Average score <span className="block font-medium">Across all subjects</span></p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EEECFF] text-[#4F39F6] text-xl flex items-center justify-center font-bold">🏆</div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">285/300</h2>
            <p className="text-[11px] text-slate-400 font-bold mt-0.5">Highest score <span className="block font-medium">Top performer</span></p>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#EEECFF] text-[#4F39F6] text-xl flex items-center justify-center font-bold">📈</div>
          <div>
            <h2 className="text-2xl font-black text-slate-900">88%</h2>
            <p className="text-[11px] text-slate-400 font-bold mt-0.5">Pass Rate <span className="block font-medium">260 threshold</span></p>
          </div>
        </div>
      </section>

      {/* HORIZONTAL UNIT TRACK SUB-TABS ROW */}
      <section className="flex flex-wrap gap-3 mb-8">
        {UNIT_TABS.map((unit) => {
          const isActive = activeUnit === unit.id;
          return (
            <button
              key={unit.id}
              type="button"
              onClick={() => setActiveUnit(unit.id)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all border cursor-pointer shadow-2xs ${
                isActive 
                  ? 'bg-[#4F39F6] text-white border-[#4F39F6]' 
                  : 'bg-slate-50 text-slate-500 border-slate-200/60 hover:bg-slate-100/60'
              }`}
            >
              {unit.label} <span className={`ml-1 font-medium ${isActive ? 'text-indigo-200' : 'text-slate-400'}`}>{unit.date}</span>
            </button>
          );
        })}
      </section>

      {/* MARKS WORKSPACE SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-black text-slate-900">Marks Entry class {selectedClass.replace('Class ', '')}</h2>
          <p className="text-xs text-slate-400 font-bold mt-0.5">Enter Score for Each subject out of 100</p>
        </div>

        {/* Dynamic Selector layout configuration filter option element list dropdown */}
        <div className="relative">
          <span className="absolute left-3.5 top-2.5 text-slate-400 text-xs">👥</span>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="appearance-none pl-9 pr-10 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-[#4F39F6] cursor-pointer"
          >
            <option value="Class 10 A">Class 10 A</option>
            <option value="Class 10 B">Class 10 B</option>
          </select>
          <span className="absolute right-3.5 top-3 text-[9px] text-slate-400 pointer-events-none">▼</span>
        </div>
      </div>

      {/* DATA INPUT SPREADSHEET MATRIX TABLE */}
      <div className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6 min-w-[240px]">Student</th>
                <th className="py-4 px-4 w-28">Mathematics</th>
                <th className="py-4 px-4 w-32">Adv Algebra</th>
                <th className="py-4 px-4 w-28">Statistics</th>
                <th className="py-4 px-6 min-w-[180px]">Performance</th>
              </tr>
            </thead>
                       <tbody className="text-xs font-bold text-slate-700 divide-y divide-slate-100/70">
              {filteredStudents.map((student) => {
                const { total, grade, percentage } = calculateGradeAndTotal(student.math, student.advAlgebra, student.statistics);
                
                return (
                  <tr key={student.id} className="hover:bg-slate-50/30 transition-colors">
                    
                    {/* Student Avatar and Identity */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img 
                          src={student.avatar} 
                          alt={student.name} 
                          className="w-10 h-10 rounded-full object-cover border border-slate-100 shrink-0"
                        />
                        <div>
                          <p className="font-extrabold text-slate-900 text-sm leading-tight">{student.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold mt-0.5 tracking-wide">{student.id}</p>
                        </div>
                      </div>
                    </td>

                    {/* Math Live Score Input Box */}
                    <td className="py-4 px-4">
                      <input 
                        type="number"
                        value={student.math || ''}
                        onChange={(e) => handleScoreChange(student.id, 'math', e.target.value)}
                        className="w-16 px-2.5 py-1.5 border border-slate-200 text-[#4F39F6] bg-[#EEECFF]/30 rounded-lg text-xs font-bold text-center focus:outline-none focus:ring-1 focus:ring-[#4F39F6] focus:bg-white"
                      />
                    </td>

                    {/* Adv Algebra Live Score Input Box */}
                    <td className="py-4 px-4">
                      <input 
                        type="number"
                        value={student.advAlgebra || ''}
                        onChange={(e) => handleScoreChange(student.id, 'advAlgebra', e.target.value)}
                        className="w-16 px-2.5 py-1.5 border border-slate-200 text-[#4F39F6] bg-[#EEECFF]/30 rounded-lg text-xs font-bold text-center focus:outline-none focus:ring-1 focus:ring-[#4F39F6] focus:bg-white"
                      />
                    </td>

                    {/* Statistics Live Score Input Box */}
                    <td className="py-4 px-4">
                      <input 
                        type="number"
                        value={student.statistics || ''}
                        onChange={(e) => handleScoreChange(student.id, 'statistics', e.target.value)}
                        className="w-16 px-2.5 py-1.5 border border-slate-200 text-[#4F39F6] bg-[#EEECFF]/30 rounded-lg text-xs font-bold text-center focus:outline-none focus:ring-1 focus:ring-[#4F39F6] focus:bg-white"
                      />
                    </td>

                    {/* Automated Performance Letter Grade & Slider Track */}
                    <td className="py-4 px-6">
                      <div className="max-w-[150px]">
                        <div className="flex justify-between items-center text-[11px] font-black text-slate-800 mb-1.5">
                          <span>{grade}</span>
                          <span className="font-mono text-slate-500">{total}/300</span>
                        </div>
                        {/* Custom status-based progress tracks */}
                        <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${percentage < 65 ? 'bg-rose-500' : 'bg-[#4F39F6]'}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* FLOATING ACTION TOOL: FIXED AI ASSISTANT POSITION BOX */}
      <div className="fixed bottom-6 right-8 z-40">
        <button 
          type="button"
          className="flex items-center gap-2 px-5 py-3 bg-[#4F39F6] text-white font-bold text-sm rounded-full hover:bg-[#3b27db] shadow-xl shadow-indigo-600/30 transition transform hover:scale-105 cursor-pointer"
        >
          <span>✨ AI Assistant</span>
        </button>
      </div>

    </div>
  );
}
