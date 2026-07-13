import { useState } from 'react';
import { HiOutlineArrowLeftOnRectangle, HiOutlineCamera, HiOutlineChartBar, HiOutlineUsers } from 'react-icons/hi2';

export default function Layout({ children }) {
  return (
    <div className="flex h-screen bg-[#0f172a] text-slate-50 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 bg-[#0f172a] flex flex-col shrink-0 z-20">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <div className="flex items-center gap-2 text-blue-500">
            <HiOutlineCamera className="w-8 h-8" />
            <span className="text-xl font-bold tracking-tight text-white">Lector<span className="text-blue-500">UAGRM</span></span>
          </div>
        </div>
        
        <div className="p-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-2">Menú Principal</p>
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
              <HiOutlineChartBar className="w-5 h-5" />
              <span>Dashboard</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-blue-400 bg-blue-500/10 font-medium transition-colors">
              <HiOutlineCamera className="w-5 h-5" />
              <span>Analizar Placa</span>
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors">
              <HiOutlineUsers className="w-5 h-5" />
              <span>Vehículos</span>
            </a>
          </nav>
        </div>
        
        <div className="mt-auto p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-bold text-slate-300">
              OP
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Operador Turno 1</p>
              <p className="text-xs text-slate-500 truncate">operador@uagrm.edu.bo</p>
            </div>
          </div>
          <button className="flex w-full items-center gap-2 px-3 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
            <HiOutlineArrowLeftOnRectangle className="w-5 h-5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Top Navbar */}
        <header className="h-16 flex items-center justify-between px-8 border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-md z-10 shrink-0">
          <h1 className="text-lg font-semibold text-white">Análisis de Placas (ALPR)</h1>
          <div className="flex items-center gap-4">
            <span className="px-2.5 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Sistema Online
            </span>
          </div>
        </header>
        
        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-auto p-8 z-10">
          {children}
        </div>
      </main>
    </div>
  );
}
