import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, Tooltip } from 'recharts';
import { View } from '../types';

interface CoachDashboardProps {
  onNavigate: (view: View) => void;
}

const attendanceData = [
  { name: 'Present', value: 92 },
  { name: 'Absent', value: 8 },
];
const COLORS = ['#13ec5b', '#e5e7eb'];

const retentionData = [
  { name: 'S1', value: 40 },
  { name: 'S2', value: 65 },
  { name: 'S3', value: 50 },
  { name: 'S4', value: 85 },
];

const CoachDashboard: React.FC<CoachDashboardProps> = ({ onNavigate }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-24 bg-background-light dark:bg-background-dark">
      {/* Header Section */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-surface-light/90 dark:bg-surface-dark/90 px-6 py-4 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className="h-12 w-12 rounded-full bg-cover bg-center ring-2 ring-primary ring-offset-2 ring-offset-surface-light dark:ring-offset-surface-dark"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB3UIuL7V7lLjxPSZkqhOB1OnAlZpugu_dhDlbDNaqLc6nuSDOz6HP732GSD_F7VbQ7TGUxEih60FJx_EXy1aO1T0I0802fcEMlYyfhzi47YMKvFB59iivo0Bh6KOQBWRkhgpmFMeIOT9qluGzF9XNxVcVzugkEMkK2AvBJT4qzjFWTyvJXaCr6rZOJ3FgPNq6CfblZS3T7Ar-1IyTAUxdwZt4y0_xNJfIDub7GFUQDXZfPZ4pzd21kyjxipv1olrlo_MuH7kQPnOjM")',
              }}
            ></div>
            <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-primary border-2 border-surface-light dark:border-surface-dark"></div>
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">Buenos días,</p>
            <h2 className="text-lg font-bold leading-tight">Coach Alex</h2>
          </div>
        </div>
        <button className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors">
          <span className="material-symbols-outlined text-gray-600 dark:text-gray-300 group-hover:text-primary transition-colors">
            notifications
          </span>
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-1 ring-white dark:ring-gray-800"></span>
        </button>
      </header>

      <main className="flex flex-col gap-6 p-6">
        {/* Financial Summary */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold">Resumen Financiero</h3>
            <button className="text-sm font-medium text-gray-500 hover:text-primary transition-colors flex items-center gap-1">
              <span className="material-symbols-outlined text-[18px]">visibility</span>
            </button>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark p-6 shadow-md shadow-gray-200/50 dark:shadow-black/20">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <span className="material-symbols-outlined text-9xl text-primary">
                account_balance_wallet
              </span>
            </div>
            <div className="relative z-10 flex flex-col gap-1">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Balance Mensual
              </p>
              <h2 className="text-4xl font-bold tracking-tight">$2,450.00</h2>
              <div className="mt-4 flex gap-4">
                <div className="flex items-center gap-2 rounded-lg bg-green-50 px-3 py-1.5 dark:bg-green-900/20">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-sm">
                    arrow_upward
                  </span>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400">Ingresos</p>
                    <p className="text-sm font-bold text-green-700 dark:text-green-400">$3,000</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-1.5 dark:bg-red-900/20">
                  <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-sm">
                    arrow_downward
                  </span>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400">Gastos</p>
                    <p className="text-sm font-bold text-red-700 dark:text-red-400">$550</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Class */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold">Próxima Clase</h3>
            <button className="text-sm font-medium text-primary hover:text-primary-dark transition-colors">
              Ver Agenda
            </button>
          </div>
          <div className="group relative overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark shadow-md shadow-gray-200/50 dark:shadow-black/20 border border-transparent dark:border-gray-800">
            <div
              className="absolute inset-0 h-32 w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDHcPsUHQ5EQRqhvVWjKESBnW9HbI4WOtPU_sWsgH0ktTzRHdhRNaV9gbzTF8hVQlTWBPuMepfX5qsRsC4DM0KY7i4pT9KQ16FCbq02VlK7mutuJsfrj76d7H4ppPZvcuw6AulCJ4Uixm1AtRtvCbsGbcKrTmIpYR0qk23qYK0qihGsiQQ1h14rAY79iQffeVAlFHdltcblEiD4oMpH2_nG0fLAlwdSjUpbQrNaICAjQDLhR0R8Oz16Dur-3t93KVOQP3OFcafC9qMQ")',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-surface-light dark:to-surface-dark"></div>
            </div>
            <div className="relative z-10 p-5 pt-20">
              <div className="flex justify-between items-end mb-2">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                  CrossFit Intermedio
                </h4>
                <span className="rounded-md bg-white/90 dark:bg-gray-800/90 px-2 py-1 text-xs font-bold text-gray-900 dark:text-white backdrop-blur-sm shadow-sm">
                  18:00 - 19:00
                </span>
              </div>
              <div className="mb-4 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined text-lg">location_on</span>
                <span>Sala Principal, Zona A</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 font-medium">Capacidad</span>
                  <span className="font-bold text-text-main-light dark:text-white">
                    12 <span className="text-gray-400 font-normal">/ 15 Alumnos</span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                  <div className="h-full w-[80%] rounded-full bg-primary"></div>
                </div>
                <div className="flex items-center justify-between pt-2 gap-3">
                  <div className="flex -space-x-2 overflow-hidden">
                    {[
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuDdr8vhRgWs6ktSeR1oM65P-a2zPhtuyUH6rMVQ6cvdSRi2ykDQ5hFmMtJR2WH6BKa2v0W1MH3gIsFCaP3YHzWYa576V8DZqaLkjp5H90XVtv9sk3GKnJKSYPQFSzapLoW6F_MBC0yZgRUPSZ6CC53ihsbsGJjuGMPrdUsSZ1MNTEvUWKyGsgWyrK5Ux456IaCKfh7OxuwocYZ1H5SBEzJVXBb8gbznCT0bB6-hTyMcnupGWCCLTuGFHr01ZLIBPTlDJfKMzDFrWWmX",
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuDtiI5YrqTn71TbPpOyHePgRERegrLK46rkodj1Xk--lBza5ZZT_C2sX-hAGj3e1OigRY0vABokbK_XCCi_DPjGIWn4NwAeH2PM6fzPHz2pDzBKr0FL3baZTa7KWYZaY8Tqc97KIavPwFNVf3tWoM30_9aDXxJLNn0jk_ha_D8-G8gEZD8KTmiLqxdEf94KkwXYIWpfd8lsk5jAXWXNvaq1-BA8H0a_EasXQP3sDkNYxwRQM04hxIXlidjrxJqCmFIu3Kg3y_UgQdTd",
                      "https://lh3.googleusercontent.com/aida-public/AB6AXuDdY72yda9_DmoNBq4kMAii3B_nOctoptPXrKwfnD3Hj-qzZcQ_AFdtuyIatwkiMUBEpLHqgTF8GorloHWr8w7HSriHn9suxl8Ftkx9PEKymk4XxTJH6yIQJUq8hyggsWXxuuyrlZAF3GSoMWyKJej8FwipumvK5d-Jnq5wlx9jOmdZ--gEeOep6a4cCq2eFmIO_h9MO_UJJkxCXvc1GusF-R25Xc1TA4oj83CTH0M3By4Cngi63mvucLKmz9kbXyeAGljHhU6rnR-K",
                    ].map((src, i) => (
                      <img
                        key={i}
                        alt={`Student ${i}`}
                        className="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-surface-dark object-cover bg-gray-200"
                        src={src}
                      />
                    ))}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 ring-2 ring-white dark:bg-gray-700 dark:ring-surface-dark">
                      <span className="text-xs font-medium text-gray-500">+9</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onNavigate(View.CLASS_DETAIL)}
                    className="flex-1 rounded-xl bg-primary hover:bg-primary-dark transition-colors px-4 py-2.5 text-sm font-bold text-surface-dark shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-lg">fact_check</span>
                    Tomar Asistencia
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Analytics Section */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold">Rendimiento</h3>
            <div className="flex gap-2">
              <button className="rounded-lg bg-white dark:bg-gray-800 px-3 py-1 text-xs font-medium shadow-sm border border-gray-100 dark:border-gray-700">
                Semana
              </button>
              <button className="rounded-lg bg-transparent px-3 py-1 text-xs font-medium text-gray-400 hover:text-gray-900 dark:hover:text-white">
                Mes
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {/* Attendance Metric */}
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-5 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center relative">
              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4 w-full text-left">
                Asistencia Total
              </h4>
              <div className="relative h-24 w-24">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={attendanceData}
                      innerRadius={34}
                      outerRadius={42}
                      paddingAngle={0}
                      dataKey="value"
                      startAngle={90}
                      endAngle={-270}
                      stroke="none"
                      cornerRadius={5}
                    >
                      {attendanceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">92%</span>
                </div>
              </div>
              <p className="mt-2 text-xs text-green-600 dark:text-green-400 font-medium">
                +4% vs semana pasada
              </p>
            </div>

            {/* Retention Chart */}
            <div className="rounded-2xl bg-surface-light dark:bg-surface-dark p-5 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col">
              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
                Recurrencia
              </h4>
              <div className="flex-1 w-full h-[100px] text-[10px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={retentionData}>
                    <Tooltip
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{
                        backgroundColor: '#000',
                        color: '#fff',
                        borderRadius: '4px',
                        border: 'none',
                        fontSize: '10px',
                      }}
                      itemStyle={{ color: '#fff' }}
                      formatter={(value) => [`${value} Alumnos`, '']}
                      labelStyle={{ display: 'none' }}
                    />
                    <Bar
                      dataKey="value"
                      fill="#e5e7eb"
                      radius={[4, 4, 0, 0]}
                      className="hover:fill-primary transition-all duration-300"
                    >
                        {retentionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 3 ? '#13ec5b' : '#374151'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-between px-2 text-[10px] text-gray-400 mt-1">
                  <span>S1</span><span>S2</span><span>S3</span><span className="text-primary font-bold">S4</span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h3 className="text-lg font-bold mb-3">Acciones Rápidas</h3>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {[
              { icon: 'person_add', label: 'Nuevo Alumno', color: 'blue' },
              { icon: 'calendar_add_on', label: 'Agendar Clase', color: 'purple' },
              { icon: 'campaign', label: 'Anuncio', color: 'orange' },
            ].map((action, i) => (
              <button
                key={i}
                className="flex min-w-[140px] flex-col gap-2 rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors text-left"
              >
                <div
                  className={`h-8 w-8 rounded-full bg-${action.color}-100 text-${action.color}-600 flex items-center justify-center`}
                >
                  <span className="material-symbols-outlined text-lg">{action.icon}</span>
                </div>
                <span className="text-sm font-semibold">{action.label}</span>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 dark:border-gray-800 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-lg pb-safe">
        <div className="flex h-16 items-center justify-around px-2">
          <button className="group flex flex-col items-center gap-1 p-2 text-primary">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
              grid_view
            </span>
            <span className="text-[10px] font-medium">Panel</span>
          </button>
          <button className="group flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
              calendar_month
            </span>
            <span className="text-[10px] font-medium">Agenda</span>
          </button>
          <div className="relative -top-5">
            <button className="flex h-14 w-14 items-center justify-center rounded-full bg-black dark:bg-white text-primary dark:text-black shadow-lg shadow-black/20 hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-3xl">qr_code_scanner</span>
            </button>
          </div>
          <button className="group flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
              groups
            </span>
            <span className="text-[10px] font-medium">Alumnos</span>
          </button>
          <button className="group flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">
              payments
            </span>
            <span className="text-[10px] font-medium">Finanzas</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default CoachDashboard;
