import { Clock, CalendarDays, CheckCircle, XCircle } from 'lucide-react';

export default function Attendance() {
  return (
    <div className="flex flex-col gap-gutter h-full w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">Attendance & Time Tracking</h1>
          <p className="font-body-md text-on-surface-variant mt-1">Log your daily hours and track your schedule</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        <div className="lg:col-span-1 flex flex-col gap-gutter">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
            <h2 className="font-title-lg text-on-surface mb-2">Today's Shift</h2>
            <p className="font-body-md text-on-surface-variant mb-6">09:00 AM - 05:00 PM</p>
            
            <div className="w-48 h-48 rounded-full border-8 border-surface-container-high flex items-center justify-center mb-8 relative">
              <div className="absolute inset-0 rounded-full border-8 border-primary" style={{ clipPath: 'polygon(50% 50%, 50% 0, 100% 0, 100% 50%, 100% 100%, 50% 100%)' }}></div>
              <div className="flex flex-col items-center z-10">
                <span className="font-display-md text-on-surface">4h 12m</span>
                <span className="font-label-md text-on-surface-variant">Active</span>
              </div>
            </div>
            
            <div className="flex gap-4 w-full">
              <button className="flex-1 bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md py-3 rounded-lg transition-colors border border-outline-variant">Take Break</button>
              <button className="flex-1 bg-error hover:bg-[#a62828] text-white font-label-md py-3 rounded-lg transition-colors">Clock Out</button>
            </div>
            <div className="mt-4 text-sm text-on-surface-variant flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-[#137333]" /> Clocked in at 08:58 AM
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-gutter">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex-1">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-title-lg text-on-surface">Weekly Timesheet</h2>
              <button className="text-primary font-label-md hover:underline flex items-center gap-2">
                <CalendarDays className="w-4 h-4" /> This Week
              </button>
            </div>
            
            <div className="space-y-4">
              {[
                { day: 'Mon', date: 'Oct 09', in: '09:02 AM', out: '05:15 PM', total: '8h 13m', status: 'Present' },
                { day: 'Tue', date: 'Oct 10', in: '08:55 AM', out: '05:05 PM', total: '8h 10m', status: 'Present' },
                { day: 'Wed', date: 'Oct 11', in: '09:10 AM', out: '05:30 PM', total: '8h 20m', status: 'Present' },
                { day: 'Thu', date: 'Oct 12', in: '08:58 AM', out: 'Active', total: '4h 12m', status: 'Active' },
                { day: 'Fri', date: 'Oct 13', in: '--', out: '--', total: '--', status: 'Upcoming' },
              ].map((record, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-outline-variant rounded-lg bg-surface hover:bg-surface-container-lowest transition-colors">
                  <div className="flex items-center gap-4 w-32">
                    <div className="font-title-md text-on-surface">{record.day}</div>
                    <div className="font-body-sm text-on-surface-variant">{record.date}</div>
                  </div>
                  <div className="flex-1 flex justify-around items-center">
                    <div className="flex flex-col items-center">
                      <span className="font-label-sm text-on-surface-variant mb-1">Clock In</span>
                      <span className="font-body-md text-on-surface font-medium">{record.in}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="font-label-sm text-on-surface-variant mb-1">Clock Out</span>
                      <span className="font-body-md text-on-surface font-medium">{record.out}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="font-label-sm text-on-surface-variant mb-1">Total Hrs</span>
                      <span className="font-body-md text-primary font-medium">{record.total}</span>
                    </div>
                  </div>
                  <div className="w-24 text-right">
                    {record.status === 'Present' && <span className="inline-flex items-center px-2 py-1 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">Present</span>}
                    {record.status === 'Active' && <span className="inline-flex items-center px-2 py-1 rounded-full text-[12px] font-medium bg-tertiary-container text-on-tertiary-container">Active</span>}
                    {record.status === 'Upcoming' && <span className="inline-flex items-center px-2 py-1 rounded-full text-[12px] font-medium bg-surface-variant text-on-surface-variant">Upcoming</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
