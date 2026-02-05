import React, { useState } from 'react';
import { View, Student } from '../types';

interface ClassDetailProps {
  onNavigate: (view: View) => void;
}

const initialStudents: Student[] = [
  {
    id: '1',
    name: 'Mariana Costa',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcny87P_4ZDNB8meFnh4yrFj1SUeoh6mynienEOP3ZudZUf1VElTItQGYu6zEt5B_cf-kBswDFmb-Kh5hlmgzebws5zY357umLHF_VVyROfzqPtDrz6QqTAsN4WRoNzR81jrUyNacQUbv_7S6YaOa_nmJNe2ulVFj7SJqBAX6rxEgThHD9VC9pukkyYtaXXvIPbzwxq8wLCC94JKFKJ_SLQXpxBStlMdgl0HO5CnuvVsvCK4m9TdT576a9ZUOAPluUTw6Nx5l5TqV-',
    status: 'PAGADO',
    plan: 'Plan Mensual',
    present: true
  },
  {
    id: '2',
    name: 'Carlos Ruiz',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc6LHFAcm7ed-zxNH4cxOSyB157lrhXsrzSiiqO3mcwNivznwImnvcLnHCXNzWNVWgQrE_5hC5TeA3hmFaEyEHCUR38Oyjv7G66eTgQMjXx5CZ_g_cecPVpIyAdR1Kve5ECAWhCwghtwBQ7XhKlb2DzNICP0jQWfuOsLHcuYrVolasGh6AQg8lE2sXvH2eTKJsOVotdF2Ufs0_NJu6M9z8lieJXsTpBbg_4di2WsOULEwqnEWp-syvZvROxm9nzCSFgnXvOy_VvyAT',
    status: 'PENDIENTE',
    plan: 'Clase Suelta',
    present: false
  },
  {
    id: '3',
    name: 'Elena Vargas',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqMNiBakNPD41TL5itIPkIhvfCEkHkAcrjOlEVmWndjrTEwUFwDCRbPlgXVHT5LLKdNjy8p4nFgQbWeT7HxPcOD94e5Sj7GL6-vbyRzuxfkfr4ck7DDAfMXg0LU7uP_YefE8A2lO9uyBmvAd-4zYivneP4NrrjUaflm5yh2ySxPkmVCBa7l-8-o69rjzPv_vITnzqzzJCIHfgYBOMmgcHOlu-VrG4FXDCCF32bo8d-FXjpeps_-uxXdvTUKilsC7OG154_dDctMPug',
    status: 'PAGADO',
    plan: 'Plan Trimestral',
    present: true
  },
  {
    id: '4',
    name: 'Jorge Ramirez',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkMi0ntrkn8yhjrchIaY469fcx3BkPkh0mtFRUbSfWevAuQg0NNOhWjhGIU7nSltVKSARXZ3W4NvKC9RMOpqecB9Q4mzh5eLiJnoP9n3XZDKixUAYzkx5Q2qWYLZw19rS1AN21tpqztg8942PANsEplxuDtY_ztOEg5jYvR5g3BvSBUZIN0G6sqzCkQzvIUuV12kXqWrAdQyFnOwRI7TINyCSC5npoAVMeagKGAdhNqJNZwjIEknFePsdH2vGg7-VQrpmB0C7u3PBS',
    status: 'PENDIENTE',
    plan: 'Bono 10 Clases',
    present: false
  },
  {
    id: '5',
    name: 'Sofia Méndez',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB38Kdx7BM0RcccvfeDbM15XGAiBM0JnMdNs4_lurlRXisnkjizeGIrL67r-7_9P6OygamOF35KbiuTd_8Bt55OZCLXmOMRas4g84kbSdxQCufulq1XQVskqu8XmmUzlV09mErkuthH3IurF2yTU4btBvs-EO4uh09iZkcC3yrMpWJ-92NO1WoiPPhx1rHykUwqj63sUowK3lQidwr3gRFRb4MWIBdes0yylnbTZ2gkDYl2LjXwQyAgASGLw0uG_Nk7HxcteQyc-DGV',
    status: 'PAGADO',
    plan: 'Plan Mensual',
    present: true
  },
];

const ClassDetail: React.FC<ClassDetailProps> = ({ onNavigate }) => {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [filter, setFilter] = useState<'ALL' | 'PRESENT' | 'PENDING'>('ALL');

  const toggleAttendance = (id: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, present: !s.present } : s));
  };

  const filteredStudents = students.filter(s => {
    if (filter === 'PRESENT') return s.present;
    if (filter === 'PENDING') return s.status === 'PENDIENTE';
    return true;
  });

  const presentCount = students.filter(s => s.present).length;

  return (
    <div className="relative flex h-full min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden bg-white dark:bg-[#102216] pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/95 dark:bg-[#102216]/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => onNavigate(View.COACH_DASHBOARD)}
            className="text-text-main-light dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-text-main-light dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
            Detalle de Clase
          </h2>
          <button className="text-text-main-light dark:text-white flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <span className="material-symbols-outlined">more_vert</span>
          </button>
        </div>
      </header>

      {/* Class Info */}
      <div className="px-5 pt-6 pb-2">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-text-main-light dark:text-white text-2xl font-bold leading-tight mb-1">
              CrossFit Avanzado
            </h1>
            <div className="flex items-center gap-2 text-text-secondary-light dark:text-gray-400 text-sm font-medium">
              <span className="material-symbols-outlined text-lg">calendar_today</span>
              <span>Lunes, 12 Oct • 18:00 - 19:00</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary-light dark:text-gray-400 text-sm font-medium mt-1">
              <span className="material-symbols-outlined text-lg">location_on</span>
              <span>Sala Principal • Zona Pesas</span>
            </div>
          </div>
          <button className="flex items-center justify-center w-10 h-10 bg-primary/20 dark:bg-primary/10 rounded-full text-primary">
            <span className="material-symbols-outlined">edit</span>
          </button>
        </div>
      </div>

      {/* Capacity Card */}
      <div className="px-5 py-4">
        <div className="bg-background-light dark:bg-[#1a2e22] p-5 rounded-xl border border-gray-100 dark:border-gray-800">
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-text-main-light dark:text-white text-base font-semibold">Ocupación</p>
              <p className="text-text-secondary-light dark:text-gray-400 text-xs">Cupos reservados</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-text-main-light dark:text-white">{presentCount}</span>
              <span className="text-sm text-text-secondary-light font-medium">/ 15</span>
            </div>
          </div>
          <div className="relative h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${(presentCount / 15) * 100}%` }}
            ></div>
          </div>
          <div className="mt-2 flex justify-end">
            <p className="text-xs font-bold text-primary">{Math.round((presentCount / 15) * 100)}% Lleno</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 px-5 py-2 overflow-x-auto no-scrollbar mb-2">
        <button
          onClick={() => setFilter('ALL')}
          className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full transition-colors ${
            filter === 'ALL'
              ? 'bg-text-main-light dark:bg-white text-white dark:text-text-main-light'
              : 'bg-gray-100 dark:bg-gray-800 text-text-main-light dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          <span className="text-sm font-medium">Todos</span>
        </button>
        <button
          onClick={() => setFilter('PRESENT')}
          className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full transition-colors ${
            filter === 'PRESENT'
              ? 'bg-text-main-light dark:bg-white text-white dark:text-text-main-light'
              : 'bg-gray-100 dark:bg-gray-800 text-text-main-light dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          <span className="text-sm font-medium">Presentes</span>
        </button>
        <button
          onClick={() => setFilter('PENDING')}
          className={`flex h-9 shrink-0 items-center justify-center px-4 rounded-full transition-colors ${
            filter === 'PENDING'
              ? 'bg-text-main-light dark:bg-white text-white dark:text-text-main-light'
              : 'bg-gray-100 dark:bg-gray-800 text-text-main-light dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
        >
          <span className="text-sm font-medium">Pendientes Pago</span>
        </button>
      </div>

      {/* Students List */}
      <div className="flex-1 flex flex-col px-5 gap-4">
        <p className="text-xs font-semibold text-text-secondary-light uppercase tracking-wider mt-2 mb-1">
          Listado de Alumnos ({filteredStudents.length})
        </p>
        
        {filteredStudents.map((student) => (
          <div
            key={student.id}
            className="group flex items-center justify-between p-3 rounded-xl bg-white dark:bg-[#1a2e22] border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  alt={student.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-white dark:ring-gray-700"
                  src={student.avatar}
                />
                {student.present && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-primary border-2 border-white dark:border-[#1a2e22] rounded-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-[10px] text-black font-bold">
                      check
                    </span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-text-main-light dark:text-white font-semibold text-sm">
                  {student.name}
                </h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium ${
                      student.status === 'PAGADO'
                        ? 'bg-primary/20 text-green-700 dark:text-primary'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                    }`}
                  >
                    {student.status}
                  </span>
                  <span className="text-xs text-text-secondary-light dark:text-gray-500">
                    • {student.plan}
                  </span>
                </div>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="checkbox-custom sr-only peer"
                checked={student.present}
                onChange={() => toggleAttendance(student.id)}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        ))}
      </div>

      {/* Floating Action Button Area */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-white via-white to-transparent dark:from-[#102216] dark:via-[#102216] pointer-events-none flex justify-center pb-8 max-w-md mx-auto">
        <button className="pointer-events-auto bg-primary text-[#111813] font-bold py-3.5 px-6 rounded-full shadow-lg shadow-primary/30 flex items-center gap-2 hover:bg-[#0fd650] active:scale-95 transition-all">
          <span className="material-symbols-outlined">add</span>
          <span>Añadir Alumno</span>
        </button>
      </div>
    </div>
  );
};

export default ClassDetail;