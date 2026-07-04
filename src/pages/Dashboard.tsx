import { Users, UserCheck, UserX, Clock, TrendingUp, TrendingDown, Lightbulb, Edit, ChevronRight, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="flex flex-col w-full h-full pb-20">
      {/* Hero Container */}
      <div className="flex flex-col justify-center py-10 lg:py-20">
        <h1 className="font-display-lg text-on-surface">
          THE<br/>
          WORK<br/>
          SPHERE
        </h1>
        <div className="flex gap-10 mt-10">
          <p className="font-body-lg text-on-surface-variant max-w-[400px]">
            Exploring the intersection of generative geometry and human-centered workforce motion design.
          </p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 border-t border-outline pt-5 mb-16">
        <div className="flex flex-col">
          <div className="font-label-sm text-on-surface-variant mb-2">Total Employees</div>
          <div className="font-display-sm text-on-surface">1,240</div>
        </div>
        <div className="flex flex-col">
          <div className="font-label-sm text-on-surface-variant mb-2">Present Today</div>
          <div className="font-display-sm text-on-surface">1,102</div>
        </div>
        <div className="flex flex-col">
          <div className="font-label-sm text-on-surface-variant mb-2">Absent</div>
          <div className="font-display-sm text-on-surface">48</div>
        </div>
        <div className="flex flex-col">
          <div className="font-label-sm text-on-surface-variant mb-2">Pending Requests</div>
          <div className="font-display-sm text-on-surface">12</div>
        </div>
      </div>

      {/* Main Body Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border border-outline relative bg-surface">
        {/* Chart Area */}
        <div className="lg:col-span-2 flex flex-col border-b lg:border-b-0 lg:border-r border-outline">
          <div className="h-[400px] flex flex-col border-b border-outline bg-surface-container-low">
            <div className="p-8 border-b border-outline flex justify-between items-center">
              <h3 className="font-label-md text-on-surface">Attendance Trends</h3>
              <div className="font-label-sm text-on-surface-variant">ITERATION #842-A</div>
            </div>
            <div className="flex-1 p-8 relative flex items-end">
              <div 
                className="w-full h-[80%] border-b-2 border-primary relative opacity-60" 
                style={{ 
                  clipPath: 'polygon(0 80%, 20% 60%, 40% 70%, 60% 40%, 80% 50%, 100% 20%, 100% 100%, 0 100%)', 
                  background: 'linear-gradient(180deg, var(--color-primary) 0%, transparent 100%)' 
                }}
              >
              </div>
            </div>
          </div>

          {/* Pending Leave Table */}
          <div className="flex flex-col bg-surface-container-lowest">
            <div className="p-8 border-b border-outline flex justify-between items-center">
              <h3 className="font-label-md text-on-surface">Pending Leave Requests</h3>
              <button className="text-primary font-label-sm hover:underline uppercase tracking-widest">View All</button>
            </div>
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline bg-surface-container-low">
                    <th className="p-4 pl-8 font-label-sm text-on-surface-variant">Employee Name</th>
                    <th className="p-4 font-label-sm text-on-surface-variant">Leave Type</th>
                    <th className="p-4 font-label-sm text-on-surface-variant">Dates</th>
                    <th className="p-4 pr-8 font-label-sm text-on-surface-variant text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-outline hover:bg-surface-container transition-colors">
                    <td className="p-4 pl-8 font-body-md text-on-surface">John Doe</td>
                    <td className="p-4 font-body-md text-on-surface-variant">Annual</td>
                    <td className="p-4 font-body-md text-on-surface-variant">Oct 12 - Oct 15</td>
                    <td className="p-4 pr-8 text-right">
                      <span className="font-label-sm border border-outline px-3 py-1 rounded-full text-on-surface-variant">PENDING</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container transition-colors">
                    <td className="p-4 pl-8 font-body-md text-on-surface">Alice Smith</td>
                    <td className="p-4 font-body-md text-on-surface-variant">Sick</td>
                    <td className="p-4 font-body-md text-on-surface-variant">Oct 10</td>
                    <td className="p-4 pr-8 text-right">
                      <span className="font-label-sm border border-outline px-3 py-1 rounded-full text-on-surface-variant">PENDING</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="flex flex-col bg-surface-container-low relative">
          <div className="h-[300px] flex items-center justify-center border-b border-outline relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,var(--color-surface-container-highest),var(--color-surface-container-lowest))]"></div>
            <div className="w-[150px] h-[150px] border-2 border-primary rounded-full opacity-50 relative z-10 flex items-center justify-center mix-blend-screen">
               <Bot className="w-12 h-12 text-primary opacity-50" />
            </div>
            <div className="absolute bottom-4 right-4 font-label-sm text-on-surface-variant">AI_082</div>
          </div>
          <div className="p-8 flex flex-col flex-1">
            <div className="flex gap-2 mb-6 flex-wrap">
              <span className="font-label-sm border border-outline px-3 py-1 rounded-full text-on-surface-variant">INSIGHTS</span>
              <span className="font-label-sm border border-outline px-3 py-1 rounded-full text-on-surface-variant">SYSTEM</span>
              <span className="font-label-sm border border-outline px-3 py-1 rounded-full text-on-surface-variant">AI</span>
            </div>
            <p className="font-body-md text-on-surface-variant mb-8 leading-relaxed">
              A curated investigation into how workforce data reacts to seasonal trends, intent, and historical usage patterns. This module defines the core analytics engine for the WorkSphere framework.
            </p>
            <div className="mt-auto bg-primary text-on-primary h-[60px] flex items-center justify-center font-label-md cursor-pointer hover:bg-primary-fixed-dim transition-colors uppercase tracking-[2px] font-bold">
              Initialize Report
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
