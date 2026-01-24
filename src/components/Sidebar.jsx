import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BrainCircuit, Gamepad2, ScanLine, UserCircle } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { to: '/', icon: LayoutDashboard, label: 'Command Center' },
        { to: '/nexus', icon: BrainCircuit, label: 'Nexus AI' },
        { to: '/arcade', icon: Gamepad2, label: 'STEM Arcade' },
        { to: '/scan', icon: ScanLine, label: 'Neuro-Scan' },
        { to: '/identity', icon: UserCircle, label: 'Identity Matrix' },
    ];

    return (
        <aside className="w-20 lg:w-64 h-screen fixed left-0 top-0 bg-white/5 dark:bg-black/20 backdrop-blur-xl border-r border-white/10 flex flex-col items-center lg:items-start py-8 transition-all duration-300 z-50">
            <div className="mb-12 px-6 flex items-center justify-center lg:justify-start w-full">
                <div className="w-10 h-10 bg-gradient-to-tr from-neon-cyan to-neon-purple rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.5)]">
                    <span className="text-white font-bold text-xl">A</span>
                </div>
                <span className="ml-3 hidden lg:block font-headings text-2xl font-bold text-gray-800 dark:text-white tracking-wider">ASTRA</span>
            </div>

            <nav className="flex-1 w-full flex flex-col gap-2 px-3">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex items-center p-3 rounded-xl transition-all duration-300 group
              ${isActive
                                ? 'bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 text-neon-cyan shadow-[0_0_10px_rgba(0,243,255,0.2)]'
                                : 'text-gray-500 dark:text-gray-400 hover:bg-white/10 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                            }`
                        }
                    >
                        <item.icon className="w-6 h-6 transition-transform group-hover:scale-110" />
                        <span className="ml-3 hidden lg:block font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
