import React from 'react';
import { View } from '../types';

interface StudentDashboardProps {
  onNavigate: (view: View) => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ onNavigate }) => {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden pb-24 bg-background-light dark:bg-background-dark">
      {/* Header */}
      <header className="flex items-center justify-between p-6 bg-white dark:bg-[#1A2C20] sticky top-0 z-10 shadow-sm transition-colors duration-200">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className="bg-center bg-no-repeat bg-cover rounded-full size-10 border-2 border-primary"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB8ReymE5e7kB3zzHiP8W7u7-LgyraceP4_A3J0hAJkdMu94lctA4PxB9nJlSjzTboXUnsxmiBFl7MpQJkqb02kfTV1YoUI9Ns5YIdhInQeiGnypg8XNtcHEg92OTho80WTsgWmglLevY3Z8sj4siszbPuv3EYPRNwugjRWMba9bee0xk5mIL0ZAIZRKcEqKi1k-VmVDhwqBkpGK15-PYGPMxpdxLyZw9EiMyJGcSIUBD01RF36POsbEXdDT8vKtI4PT3FBa1hAQDGf")',
              }}
            ></div>
            <div className="absolute bottom-0 right-0 size-3 bg-primary rounded-full border-2 border-white dark:border-[#1A2C20]"></div>
          </div>
          <div>
            <h2 className="text-sm font-normal text-gray-500 dark:text-gray-400 leading-tight">
              Bienvenido de nuevo,
            </h2>
            <h1 className="text-xl font-bold leading-tight tracking-tight dark:text-white">Alex Rodríguez</h1>
          </div>
        </div>
        <button className="relative flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
          <span className="material-symbols-outlined text-2xl text-[#111813] dark:text-white">
            notifications
          </span>
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full"></span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex flex-col gap-6 px-4 pt-6">
        {/* Next Class Card */}
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-lg font-bold tracking-tight dark:text-white">Tu Próxima Clase</h3>
            <button
              onClick={() => onNavigate(View.BOOKING)}
              className="text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-primary"
            >
              Ver calendario
            </button>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-[#1A2C20] text-white shadow-lg group">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
            <div
              className="absolute inset-0 bg-center bg-cover bg-no-repeat transition-transform duration-500 group-hover:scale-105"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBxDcXRrDs1D1zdobn_6vmSezbvVpE0WV8BOqiEzKxIdKCyb73sgDwojwGh3NARLNAcie66p14rTcduywvd5NDX1cT6uyuT30o6HMIa-YjLzmzp-lY32JMRfM8zeubf1maEE_2xJSWyR1RS0JUDjWTReQU8RBZx5wHlwuJaxcGz_hNxNi7vLUMaF6PZSIb71L3KZZtOTITxeqKgnjFuQZeJ3WniegQMadAjN-MTiApgW_de_Ba8OcmkSUx6GE_0L5kPxvPIlr_lEdHr")',
              }}
            ></div>
            <div className="relative z-20 p-5 flex flex-col h-full justify-between min-h-[160px]">
              <div className="flex justify-between items-start">
                <span className="bg-primary text-[#102216] text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
                  Confirmada
                </span>
                <div className="bg-white/20 backdrop-blur-md p-2 rounded-lg text-center min-w-[60px]">
                  <span className="block text-xs font-medium text-gray-200">OCT</span>
                  <span className="block text-xl font-bold leading-none">24</span>
                </div>
              </div>
              <div className="mt-4">
                <h4 className="text-2xl font-bold mb-1">CrossFit Avanzado</h4>
                <div className="flex items-center gap-4 text-gray-300 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-lg">schedule</span>
                    18:00 - 19:00 hrs
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-lg">location_on</span>
                    Sala B
                  </div>
                </div>
                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 py-2.5 text-sm font-medium transition-all text-white">
                  <span className="material-symbols-outlined text-lg">cancel</span>
                  Cancelar Reserva
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h3 className="text-lg font-bold tracking-tight mb-3 px-1 dark:text-white">Acciones Rápidas</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onNavigate(View.BOOKING)}
              className="flex flex-col items-center justify-center gap-3 rounded-xl bg-primary hover:bg-[#0fd651] p-5 shadow-md transition-all active:scale-95 group"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-black/10 group-hover:bg-black/20 text-[#102216]">
                <span className="material-symbols-outlined text-3xl">calendar_add_on</span>
              </div>
              <span className="font-bold text-[#102216]">Reservar Clase</span>
            </button>
            <button
              onClick={() => onNavigate(View.PAYMENTS)}
              className="flex flex-col items-center justify-center gap-3 rounded-xl bg-white dark:bg-[#1A2C20] hover:bg-gray-50 dark:hover:bg-[#23382a] p-5 shadow-sm border border-gray-100 dark:border-gray-800 transition-all active:scale-95"
            >
              <div className="flex size-12 items-center justify-center rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300">
                <span className="material-symbols-outlined text-3xl">credit_card</span>
              </div>
              <span className="font-bold dark:text-white">Pagar Mes</span>
            </button>
          </div>
        </section>

        {/* Stats & Progress */}
        <div className="grid grid-cols-1 gap-6">
          {/* Weekly Activity */}
          <section>
            <h3 className="text-lg font-bold tracking-tight mb-3 px-1 dark:text-white">Progreso Semanal</h3>
            <div className="rounded-xl bg-white dark:bg-[#1A2C20] p-5 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-end justify-between gap-2 h-32">
                {[
                  { day: 'L', val: 40 },
                  { day: 'M', val: 85, active: true },
                  { day: 'X', val: 0 },
                  { day: 'J', val: 60 },
                  { day: 'V', val: 30 },
                  { day: 'S', val: 90 },
                  { day: 'D', val: 0 },
                ].map((d, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1 group cursor-pointer">
                    <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-t-lg relative h-full flex items-end overflow-hidden">
                      <div
                        className={`w-full ${
                          d.active ? 'bg-primary' : 'bg-primary/40 group-hover:bg-primary'
                        } transition-all duration-500 rounded-t-lg`}
                        style={{ height: `${d.val}%` }}
                      ></div>
                    </div>
                    <span
                      className={`text-xs ${
                        d.active ? 'font-bold text-[#111813] dark:text-white' : 'font-medium text-gray-500'
                      }`}
                    >
                      {d.day}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-3">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Total sesiones</p>
                  <p className="text-lg font-bold dark:text-white">4 / 5</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Calorías</p>
                  <p className="text-lg font-bold text-primary">2,450</p>
                </div>
              </div>
            </div>
          </section>

          {/* Monthly Summary */}
          <section>
            <h3 className="text-lg font-bold tracking-tight mb-3 px-1 dark:text-white">Resumen del Mes</h3>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              <div className="min-w-[140px] flex-1 rounded-xl bg-white dark:bg-[#1A2C20] p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-start gap-2">
                <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
                <div>
                  <p className="text-2xl font-bold dark:text-white">12</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    Clases Asistidas
                  </p>
                </div>
              </div>
              <div className="min-w-[140px] flex-1 rounded-xl bg-white dark:bg-[#1A2C20] p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-start gap-2">
                <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400">
                  <span className="material-symbols-outlined">event_busy</span>
                </div>
                <div>
                  <p className="text-2xl font-bold dark:text-white">4</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                    Clases Restantes
                  </p>
                </div>
              </div>
              <div className="min-w-[140px] flex-1 rounded-xl bg-white dark:bg-[#1A2C20] p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col items-start gap-2">
                <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                  <span className="material-symbols-outlined">trending_up</span>
                </div>
                <div>
                  <p className="text-2xl font-bold dark:text-white">92%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Asistencia</p>
                </div>
              </div>
            </div>
          </section>
        </div>
        <div className="h-8"></div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 w-full bg-white dark:bg-[#1A2C20] border-t border-gray-200 dark:border-gray-800 pb-safe">
        <div className="flex h-16 items-center justify-around px-2">
          <button
            onClick={() => onNavigate(View.STUDENT_DASHBOARD)}
            className="flex flex-col items-center justify-center gap-1 p-2 text-primary"
          >
            <span className="material-symbols-outlined text-[26px] fill-current">home</span>
            <span className="text-[10px] font-medium">Inicio</span>
          </button>
          <button
            onClick={() => onNavigate(View.BOOKING)}
            className="flex flex-col items-center justify-center gap-1 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <span className="material-symbols-outlined text-[26px]">calendar_month</span>
            <span className="text-[10px] font-medium">Agenda</span>
          </button>
          <div className="relative -top-6">
            <button
              onClick={() => onNavigate(View.BOOKING)}
              className="flex size-14 items-center justify-center rounded-full bg-[#111813] text-primary shadow-lg ring-4 ring-background-light dark:ring-background-dark active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-3xl">add</span>
            </button>
          </div>
          <button
            onClick={() => onNavigate(View.PAYMENTS)}
            className="flex flex-col items-center justify-center gap-1 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
          >
            <span className="material-symbols-outlined text-[26px]">account_balance_wallet</span>
            <span className="text-[10px] font-medium">Pagos</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-1 p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
            <span className="material-symbols-outlined text-[26px]">person</span>
            <span className="text-[10px] font-medium">Perfil</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default StudentDashboard;