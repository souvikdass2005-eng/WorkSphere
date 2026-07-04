import { Wallet, CheckCircle, Clock, Settings, Download } from 'lucide-react';

export default function PayrollAdmin() {
  return (
    <div className="flex flex-col gap-gutter h-full w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">Run Payroll</h1>
          <p className="font-body-md text-on-surface-variant mt-1">Process and manage employee payroll for the current cycle</p>
        </div>
        <button className="bg-surface-container-high hover:bg-surface-variant transition-colors text-on-surface px-4 py-2 rounded-lg flex items-center gap-2 font-label-md shadow-sm h-10 w-fit border border-outline-variant">
          <Settings className="w-5 h-5" />
          Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="md:col-span-3 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-title-lg text-on-surface">October 2023 Payroll</h2>
              <p className="font-body-md text-on-surface-variant">Pay period: Oct 1 - Oct 31, 2023</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="font-label-md text-on-surface-variant mb-1">Total Estimated Run</p>
              <h3 className="font-display-sm text-on-surface">$124,500.00</h3>
            </div>
            <div>
              <p className="font-label-md text-on-surface-variant mb-1">Employees to Pay</p>
              <h3 className="font-display-sm text-on-surface">24</h3>
            </div>
            <div>
              <p className="font-label-md text-on-surface-variant mb-1">Status</p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-[#fef7e0] text-[#b06000]">
                <Clock className="w-4 h-4" /> Draft
              </span>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-title-md text-on-surface mb-2">Ready to process?</h3>
            <p className="font-body-sm text-on-surface-variant">Review all timesheets and leave deductions before running.</p>
          </div>
          <button className="w-full bg-primary hover:bg-primary-fixed-dim transition-colors text-on-primary py-3 rounded-lg font-label-md mt-4 shadow-sm">
            Review & Run Payroll
          </button>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col flex-1 mt-2">
        <div className="p-6 border-b border-outline-variant flex justify-between items-center">
          <h2 className="font-title-lg text-on-surface">Previous Runs</h2>
        </div>
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="font-label-md text-on-surface-variant px-6 py-4">Payroll Cycle</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Run Date</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Total Amount</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Status</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4 text-right">Reports</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body-md">
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-on-surface">September 2023</td>
                <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">Sep 28, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap">$122,850.00</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">
                    <CheckCircle className="w-3.5 h-3.5" /> Completed
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-primary hover:text-primary-container transition-colors p-2 rounded-full hover:bg-primary/5">
                    <Download className="w-5 h-5" />
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-on-surface">August 2023</td>
                <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">Aug 28, 2023</td>
                <td className="px-6 py-4 whitespace-nowrap">$120,100.00</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">
                    <CheckCircle className="w-3.5 h-3.5" /> Completed
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-primary hover:text-primary-container transition-colors p-2 rounded-full hover:bg-primary/5">
                    <Download className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
