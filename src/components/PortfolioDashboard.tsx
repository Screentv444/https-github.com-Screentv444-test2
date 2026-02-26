import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { motion } from 'motion/react';
import { TrendingUp, Users, Building2, DollarSign } from 'lucide-react';
import { ThemeType } from '../types';

const DATA = [
  { name: 'Cambridge', value: 45, revenue: 12.5, occupancy: 98 },
  { name: 'San Diego', value: 30, revenue: 8.2, occupancy: 94 },
  { name: 'San Francisco', value: 15, revenue: 4.1, occupancy: 91 },
  { name: 'Seattle', value: 10, revenue: 2.8, occupancy: 96 },
];

const COLORS = ['#06b6d4', '#8b5cf6', '#10b981', '#f43f5e'];

interface PortfolioDashboardProps {
  theme: ThemeType;
}

export const PortfolioDashboard: React.FC<PortfolioDashboardProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`w-full p-6 rounded-3xl border transition-all duration-500 ${
        isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200 shadow-xl'
      }`}
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>Portfolio Overview</h3>
          <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Real-time performance metrics across key markets</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${isDark ? 'bg-bmr-primary/20 text-bmr-primary' : 'bg-bmr-primary/10 text-bmr-primary'}`}>
          Live Data
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Assets', value: '142', icon: Building2, color: 'text-blue-500' },
          { label: 'Occupancy', value: '94.8%', icon: Users, color: 'text-emerald-500' },
          { label: 'Annual Revenue', value: '$27.6M', icon: DollarSign, color: 'text-amber-500' },
          { label: 'Growth', value: '+12.4%', icon: TrendingUp, color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className={`p-4 rounded-2xl border ${isDark ? 'bg-white/5 border-white/5' : 'bg-slate-50 border-slate-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{stat.label}</span>
            </div>
            <p className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Revenue by Market */}
        <div className="h-64">
          <h4 className={`text-xs font-bold mb-4 uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Revenue by Market ($M)</h4>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#ffffff10' : '#00000010'} vertical={false} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 10 }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: isDark ? '#94a3b8' : '#64748b', fontSize: 10 }} 
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1e293b' : '#ffffff', 
                  border: 'none', 
                  borderRadius: '12px',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
                itemStyle={{ color: isDark ? '#f1f5f9' : '#1e293b', fontSize: '12px' }}
              />
              <Bar dataKey="revenue" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Portfolio Distribution */}
        <div className="h-64">
          <h4 className={`text-xs font-bold mb-4 uppercase tracking-widest ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Asset Distribution (%)</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={DATA}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: isDark ? '#1e293b' : '#ffffff', 
                  border: 'none', 
                  borderRadius: '12px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};
