import { Calendar, Plus, Clock, CheckCircle, XCircle } from 'lucide-react';

export default function Leave() {
  return (
    <div className="flex flex-col gap-gutter h-full w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">Leave Management</h1>
          <p className="font-body-md text-on-surface-variant mt-1">Request time off and view leave balances</p>
        </div>
        <button className="bg-primary hover:bg-primary-fixed-dim transition-colors text-on-primary px-6 py-2 rounded-lg flex items-center gap-2 font-label-md shadow-sm h-10 w-fit">
          <Plus className="w-5 h-5" />
          Request Leave
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-title-md text-on-surface">Annual Leave</h3>
            <div className="w-8 h-8 rounded-full bg-primary-container text-primary flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-display-md text-on-surface">14</span>
            <span className="font-body-md text-on-surface-variant mb-1">/ 20 Days</span>
          </div>
          <div className="w-full bg-surface-variant h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-primary h-full" style={{ width: '70%' }}></div>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-title-md text-on-surface">Sick Leave</h3>
            <div className="w-8 h-8 rounded-full bg-tertiary-container text-tertiary-container flex items-center justify-center">
              <Calendar className="w-4 h-4 text-on-tertiary-container" />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-display-md text-on-surface">8</span>
            <span className="font-body-md text-on-surface-variant mb-1">/ 10 Days</span>
          </div>
          <div className="w-full bg-surface-variant h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-tertiary-container h-full" style={{ width: '80%' }}></div>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-title-md text-on-surface">Unpaid Leave</h3>
            <div className="w-8 h-8 rounded-full bg-error-container text-error flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-display-md text-on-surface">0</span>
            <span className="font-body-md text-on-surface-variant mb-1">Days Used</span>
          </div>
          <div className="w-full bg-surface-variant h-2 rounded-full mt-4 overflow-hidden">
            <div className="bg-error h-full" style={{ width: '0%' }}></div>
          </div>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col flex-1 mt-2">
        <div className="p-6 border-b border-outline-variant">
          <h2 className="font-title-lg text-on-surface">Recent Requests</h2>
        </div>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="font-label-md text-on-surface-variant px-6 py-4">Leave Type</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Duration</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Applied On</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Reason</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body-md">
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-on-surface">Annual Leave</td>
                <td className="px-6 py-4 whitespace-nowrap">Dec 22, 2023 - Jan 2, 2024</td>
                <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">Nov 15, 2023</td>
                <td className="px-6 py-4">Holiday trip with family</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">
                    <CheckCircle className="w-3.5 h-3.5" /> Approved
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-on-surface">Sick Leave</td>
                <td className="px-6 py-4 whitespace-nowrap">Oct 5, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">Oct 5, 2023</td>
                <td className="px-6 py-4">Flu and fever</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">
                    <CheckCircle className="w-3.5 h-3.5" /> Approved
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-on-surface">Annual Leave</td>
                <td className="px-6 py-4 whitespace-nowrap">Nov 10, 2023 - Nov 12, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">Oct 12, 2023</td>
                <td className="px-6 py-4">Personal errands</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#fef7e0] text-[#b06000]">
                    <Clock className="w-3.5 h-3.5" /> Pending
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
