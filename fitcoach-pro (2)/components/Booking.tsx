import React from 'react';
import { View } from '../types';

interface BookingProps {
  onNavigate: (view: View) => void;
}

const Booking: React.FC<BookingProps> = ({ onNavigate }) => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-main-light dark:text-white min-h-screen flex flex-col antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={() => onNavigate(View.STUDENT_DASHBOARD)}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight">Reservar Clase</h1>
          <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-[24px]">account_circle</span>
          </button>
        </div>
      </header>

      {/* Calendar Strip */}
      <div className="bg-surface-light dark:bg-surface-dark py-4 px-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold">Septiembre 2023</h2>
          <div className="flex gap-2">
            <button className="p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10">
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button className="p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        </div>
        {/* Days Scroll */}
        <div className="flex justify-between items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {[
            { day: 'Lun', date: '4', active: false },
            { day: 'Mar', date: '5', active: true },
            { day: 'Mié', date: '6', active: false },
            { day: 'Jue', date: '7', active: false },
            { day: 'Vie', date: '8', active: false },
            { day: 'Sáb', date: '9', active: false, opacity: true },
          ].map((d, i) => (
            <button
              key={i}
              className={`flex flex-col items-center justify-center min-w-[3.5rem] h-[4.5rem] rounded-2xl transition-all ${
                d.active
                  ? 'bg-primary text-[#102216] shadow-md shadow-primary/20 transform scale-105'
                  : 'bg-transparent text-text-secondary-light dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
              } ${d.opacity ? 'opacity-50' : ''}`}
            >
              <span className={`text-xs ${d.active ? 'font-bold' : 'font-medium'} mb-1`}>{d.day}</span>
              <span className="text-lg font-bold">{d.date}</span>
              {d.active && <div className="w-1 h-1 bg-black rounded-full mt-1"></div>}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content: Classes List */}
      <main className="flex-1 px-4 py-6 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold">Clases Disponibles</h3>
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-200 dark:bg-white/10 text-text-secondary-light dark:text-gray-400">
            3 Clases
          </span>
        </div>

        {/* Class Card 1: Available */}
        <article className="relative flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.01] active:scale-[0.99]">
          <div className="relative w-full sm:w-32 h-32 sm:h-auto flex-shrink-0 rounded-xl overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDTmBFzdCrVvzhqUz1lamtC8UwrOg8_EDVNf2x38qquGp-92cxr_1rea6bt33slpx6kv3AF-pMW9szdL48M_PWBbsH3WGG6M3rbea_nyhrhWizxIvoPOlYnAxO3coIscAZK3CaIGshMXBXuGznbcFnNio5Sve7jLM1nfyZZvywb4lxkeg3X9L_cJhB4KcIreo6OKHRQl3vHYZoO3cdfCXMcYnEscpb8rqX35RuM5G--evlF0YZmnvKdCQgr3BOAO1o7yQwEMw1lY-f0")',
              }}
            ></div>
            <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md">
              <span className="text-xs font-bold text-white uppercase tracking-wider">07:00 AM</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <h4 className="text-lg font-bold mb-1">Crossfit - WOD</h4>
                <span className="flex items-center gap-1 text-xs font-medium text-orange-500 bg-orange-500/10 px-2 py-1 rounded-lg">
                  <span className="material-symbols-outlined text-[14px]">local_fire_department</span>
                  Pocos cupos
                </span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-full bg-gray-300 overflow-hidden">
                  <img
                    alt="Coach Alex"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuClG7hIyfhXu29FGIXmjAAuBgUyXTy9zarzx-Z9u10DsSPZCiaAoZLq2SuO51VJCBio4W_UzuJUKCL3Ki_XAEEsRkneSIxXYp21_2A4A0ZgW90jQ085UMWDnEKselgtkN6jA7CqCBnLSzvLxgNnt_GIXf7jBQZH1GP4fPjmAkXr0W-yo0y4wDZeTn8DkhTT41VSlo8o0cof74LoFeYh-ivb6OCC9AAc4mSFX3i7Oh-zUZwB3yJkER-l-LDOFinvJRJUQPF9_f8E_HUa"
                  />
                </div>
                <span className="text-sm text-text-secondary-light dark:text-gray-400">Coach Alex</span>
                <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                <span className="text-sm text-text-secondary-light dark:text-gray-400">60 min</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-white/10 h-1.5 rounded-full overflow-hidden mb-1">
                <div className="bg-orange-500 h-full rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-text-secondary-light dark:text-gray-400 text-right">
                3/20 cupos restantes
              </p>
            </div>
            <button className="mt-4 w-full bg-primary hover:bg-primary/90 text-black font-bold py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
              Apuntarse
              <span className="material-symbols-outlined text-[18px]">add_circle</span>
            </button>
          </div>
        </article>

        {/* Class Card 2: Reserved */}
        <article className="relative flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.2)] border-2 border-primary/20">
          <div className="relative w-full sm:w-32 h-32 sm:h-auto flex-shrink-0 rounded-xl overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB8cgG5j2rZPoxBvTVRTZxXKU2kx5RYnvVSNm1r1472514S96de-efXRjkbf1YEWJwzhh_FwDX44WzeqXWuFrOHmMTnmY7t_aBPWWkuP5d0H7yC2nQ_D1iHH8xl_CFp3BdTKilF-UalCLuHaPSL1Gfk0WgU1CJcXebc88NjElafBiRPnjB_3AF3f4yIShGIMvij2pI8NeUEoxi0yktIbn8xEuFytm3nmRVnWCJwnzjFEfNI0PcW3Pnk-hdzf0HH4NAUnhoTNyVE2Rnx")',
              }}
            ></div>
            <div className="absolute inset-0 bg-primary/20 mix-blend-overlay"></div>
            <div className="absolute top-2 left-2 px-2 py-1 bg-primary text-black rounded-md">
              <span className="text-xs font-bold uppercase tracking-wider">09:00 AM</span>
            </div>
            <div className="absolute bottom-2 right-2 flex items-center justify-center w-6 h-6 bg-primary text-black rounded-full shadow-lg">
              <span className="material-symbols-outlined text-[16px]">check</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <h4 className="text-lg font-bold mb-1">Yoga Flow</h4>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-lg">
                  Reservado
                </span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-full bg-gray-300 overflow-hidden">
                  <img
                    alt="Coach Maria"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDD6rREVTxznW7nOB6knw07wU27iRmJ-b791G266UcKglNoaBUy261hO2TlSbn7UnU6Oq6RGKHKZRDUe1M2lcnO1HQpMdaiZqyl6gH_j7sS4nF6edGLA9ZFjVX8ou0g-j1pIp8fON9YmhKlhoEwj71F7JTpBQizEXQCUE6ScNFCYzA_iy4demR67XviG2lz2TncYEwGCkCzk3T_wooEwNb8-gDuH8Rdo07vHn_XpSnsDCbYIM4aDyu2pfaxi2x5HwJIXJnlA4etz_Wp"
                  />
                </div>
                <span className="text-sm text-text-secondary-light dark:text-gray-400">Coach Maria</span>
                <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                <span className="text-sm text-text-secondary-light dark:text-gray-400">45 min</span>
              </div>
            </div>
            <button className="mt-4 w-full bg-transparent border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 font-bold py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
              Desapuntarse
              <span className="material-symbols-outlined text-[18px]">cancel</span>
            </button>
          </div>
        </article>

        {/* Class Card 3: Normal */}
        <article className="relative flex flex-col sm:flex-row gap-4 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.01] active:scale-[0.99]">
          <div className="relative w-full sm:w-32 h-32 sm:h-auto flex-shrink-0 rounded-xl overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD2orn2XRkridQbq-MuSE2A9wUL1e754q2I9DMIepvLtD8RuYwxXbqB9q3FU5oA4M6yAWQC4cqPwG0Lmw-rlSa41AZ-WZwJBOwOhBh-xjI2ogkQED5kfs1D1WMsbnz-CXV3VWiT-lqOmmISfPSiuKsuph3Z-e9fax_5AkcG6Z6YJvhAy1pGfbSWx_ow0cfjourQn6mBJghsbAB_J67cf9tnngJD68LzM3h5CNPzU6aH817JASyqlS8wLiuKY6pvkq1O9fPXUJshl7_p")',
              }}
            ></div>
            <div className="absolute top-2 left-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-md">
              <span className="text-xs font-bold text-white uppercase tracking-wider">18:00 PM</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <h4 className="text-lg font-bold mb-1">HIIT & Cardio</h4>
                <span className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-1 rounded-lg">
                  Disponible
                </span>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-full bg-gray-300 overflow-hidden">
                  <img
                    alt="Coach Juan"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4YTulOgzwagKi4duJT0dyjtJ-riYay7mm7rni-HEtsDdkZMqIDYJlrWH6apVmTJPP2HosY3pvay08JbCyIYiilYY_GwQrwdkYXsmzKi2VwANP48rRRUS0UqtLBV3-DkXivqGLP9n3YSyA09EmE4WrKNJXOtWhua5--oJNBCRDkZjWuylTeHCZYOcDLjvpVqtawAv5fq4lmMSXl8CzA_65sPPhHT3MPERBDDsZpdfVFbAAQS5dIo4ADLPFPygSsBXd7Duv4ZRN2eDn"
                  />
                </div>
                <span className="text-sm text-text-secondary-light dark:text-gray-400">Coach Juan</span>
                <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600"></span>
                <span className="text-sm text-text-secondary-light dark:text-gray-400">50 min</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-white/10 h-1.5 rounded-full overflow-hidden mb-1">
                <div className="bg-primary h-full rounded-full" style={{ width: '40%' }}></div>
              </div>
              <p className="text-xs text-text-secondary-light dark:text-gray-400 text-right">
                12/20 cupos restantes
              </p>
            </div>
            <button className="mt-4 w-full bg-primary hover:bg-primary/90 text-black font-bold py-2.5 rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
              Apuntarse
              <span className="material-symbols-outlined text-[18px]">add_circle</span>
            </button>
          </div>
        </article>
      </main>
    </div>
  );
};

export default Booking;