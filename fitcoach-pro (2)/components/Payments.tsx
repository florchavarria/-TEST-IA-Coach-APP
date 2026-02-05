import React from 'react';
import { View } from '../types';

interface PaymentsProps {
  onNavigate: (view: View) => void;
}

const Payments: React.FC<PaymentsProps> = ({ onNavigate }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-xl overflow-hidden pb-20">
      {/* Header */}
      <header className="flex items-center justify-between p-4 pb-2 bg-surface-light dark:bg-surface-dark sticky top-0 z-10 border-b border-gray-100 dark:border-gray-800 transition-colors duration-200">
        <button
          onClick={() => onNavigate(View.STUDENT_DASHBOARD)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          <span className="material-symbols-outlined text-text-main-light dark:text-text-main-dark">
            arrow_back
          </span>
        </button>
        <h2 className="text-lg font-bold leading-tight flex-1 text-center pr-10 text-text-main-light dark:text-white">
          Mis Pagos
        </h2>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-20 p-4 space-y-6">
        {/* Active Plan Card */}
        <section>
          <div className="relative overflow-hidden rounded-xl bg-surface-light dark:bg-surface-dark p-0 shadow-sm transition-colors duration-200">
            <div className="flex items-stretch">
              <div className="flex flex-col justify-between p-5 flex-1 z-10">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-2 py-0.5 text-xs font-medium text-green-700 dark:text-primary">
                    <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
                    ACTIVO
                  </span>
                  <h3 className="text-xl font-bold text-text-main-light dark:text-white mt-2">
                    Plan Mensual Pro
                  </h3>
                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
                    Vence: 15 Oct 2023
                  </p>
                </div>
                <button className="mt-4 flex w-fit items-center gap-2 text-sm font-semibold text-text-main-light dark:text-white group">
                  Ver detalles
                  <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </button>
              </div>
              {/* Decorative Image Background */}
              <div
                className="w-24 bg-cover bg-center relative"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCkOwaeVRWUlKejc9ZhX6sVZxZq_D56rvWmu4ZxvY3um4XTLoOYeGB16df2oj-GgSKVS2blCchCcp2SBXzWjcZT25ddzneffuDBUkoeVQvhx2h9ouqnkOiIVI_6AvllIr8H6HIuILHJyVtHAiHE_KD40eqbHWUQpsD33yLkxU2oc9fC3f83z-KhCB_SyktBBLIuoCCCQUFJl9Ht4gxKDe3awuaqNfY_uxwUBc6pUTZYUKCWGc9d8yhvECp29D9-cY35qJQhZB2KMv0x')",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-surface-light dark:from-surface-dark to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Options */}
        <section>
          <h3 className="text-lg font-bold mb-3 px-1 text-text-main-light dark:text-white">
            Realizar un Pago
          </h3>
          <div className="grid gap-4">
            {/* Monthly Plan */}
            <div className="group relative flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark p-5 transition-all hover:border-primary dark:hover:border-primary shadow-sm hover:shadow-md">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-text-main-light dark:text-white">Renovar Mes</h4>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-text-main-light dark:text-white">
                      $50.00
                    </span>
                    <span className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      /mes
                    </span>
                  </div>
                </div>
                <div className="rounded-full bg-background-light dark:bg-background-dark p-2 text-primary">
                  <span className="material-symbols-outlined">calendar_month</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    check_circle
                  </span>
                  Acceso ilimitado al gimnasio
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    check_circle
                  </span>
                  Seguimiento personalizado
                </div>
              </div>
              <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-text-main-light dark:bg-white py-2.5 text-sm font-bold text-white dark:text-black transition-transform active:scale-[0.98]">
                <span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
                Pagar con Apple Pay
              </button>
            </div>

            {/* Single Class */}
            <div className="group relative flex flex-col gap-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark p-5 transition-all hover:border-primary dark:hover:border-primary shadow-sm hover:shadow-md">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-text-main-light dark:text-white">Clase Suelta</h4>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-text-main-light dark:text-white">
                      $15.00
                    </span>
                    <span className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark">
                      /clase
                    </span>
                  </div>
                </div>
                <div className="rounded-full bg-background-light dark:bg-background-dark p-2 text-primary">
                  <span className="material-symbols-outlined">fitness_center</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-text-secondary-light dark:text-text-secondary-dark">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    check_circle
                  </span>
                  Acceso por un día
                </div>
              </div>
              <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-background-light dark:bg-background-dark border border-gray-200 dark:border-gray-700 py-2.5 text-sm font-bold text-text-main-light dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-transform active:scale-[0.98]">
                Pagar Ahora
              </button>
            </div>
          </div>
        </section>

        {/* History Section */}
        <section>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-lg font-bold text-text-main-light dark:text-white">
              Historial de Facturas
            </h3>
            <button className="text-xs font-bold text-primary hover:underline">Ver todo</button>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark overflow-hidden">
            {/* History Item 1 */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-background-light dark:hover:bg-background-dark transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-primary">
                  <span className="material-symbols-outlined">receipt_long</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-text-main-light dark:text-white">
                    Mensualidad Octubre
                  </p>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    15 Oct 2023
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-text-main-light dark:text-white">
                  -$50.00
                </span>
                <button className="text-gray-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
            {/* History Item 2 */}
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-background-light dark:hover:bg-background-dark transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-primary">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-text-main-light dark:text-white">
                    Clase Extra
                  </p>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    02 Oct 2023
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-text-main-light dark:text-white">
                  -$15.00
                </span>
                <button className="text-gray-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
            {/* History Item 3 */}
            <div className="flex items-center justify-between p-4 hover:bg-background-light dark:hover:bg-background-dark transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-primary">
                  <span className="material-symbols-outlined">receipt_long</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-text-main-light dark:text-white">
                    Mensualidad Septiembre
                  </p>
                  <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                    15 Sep 2023
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-text-main-light dark:text-white">
                  -$50.00
                </span>
                <button className="text-gray-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Tab Bar */}
      <nav className="sticky bottom-0 bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 pb-safe pt-2 px-6 flex justify-between items-center z-20 h-16">
        <button
          onClick={() => onNavigate(View.STUDENT_DASHBOARD)}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">home</span>
        </button>
        <button
          onClick={() => onNavigate(View.BOOKING)}
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">calendar_today</span>
        </button>
        <button className="flex -mt-8 size-14 items-center justify-center rounded-full bg-primary text-black shadow-lg shadow-primary/40 transition-transform active:scale-95">
          <span className="material-symbols-outlined text-[28px]">add</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined fill-current">payments</span>
          <span className="text-[10px] font-medium">Pagos</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">person</span>
        </button>
      </nav>
    </div>
  );
};

export default Payments;