import { Wallet, Download, Search, Filter } from 'lucide-react';

export default function Payroll() {
  return (
    <div className="flex flex-col gap-gutter h-full w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">My Payroll</h1>
          <p className="font-body-md text-on-surface-variant mt-1">View your payslips and tax documents</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary to-[#0038a8] rounded-xl p-6 text-on-primary shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="font-label-md text-primary-fixed-dim mb-1">Latest Payslip: September 2023</p>
          <h2 className="font-display-lg">$4,250.00</h2>
          <p className="font-body-md text-primary-fixed mt-2">Paid on Oct 1, 2023 into account ending with 4092</p>
        </div>
        <button className="bg-white hover:bg-surface-container-lowest transition-colors text-primary px-6 py-3 rounded-lg flex items-center gap-2 font-label-md shadow-sm w-full md:w-auto justify-center">
          <Download className="w-5 h-5" />
          Download Payslip
        </button>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-sm mt-2">
        <div className="flex gap-4 w-full md:w-auto">
          <select className="flex-1 md:w-48 py-2 px-3 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface appearance-none">
            <option value="2023">2023</option>
            <option value="2022">2022</option>
          </select>
          <select className="flex-1 md:w-48 py-2 px-3 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface appearance-none">
            <option value="all">All Documents</option>
            <option value="payslip">Payslips</option>
            <option value="tax">Tax Forms</option>
          </select>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col flex-1">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="font-label-md text-on-surface-variant px-6 py-4">Document</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Period</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Net Amount</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body-md">
              {[
                { doc: 'Salary Slip', period: 'September 2023', amount: '$4,250.00' },
                { doc: 'Salary Slip', period: 'August 2023', amount: '$4,250.00' },
                { doc: 'Salary Slip', period: 'July 2023', amount: '$4,250.00' },
                { doc: 'Salary Slip', period: 'June 2023', amount: '$4,500.00 (Includes Bonus)' },
              ].map((item, i) => (
                <tr key={i} className="hover:bg-surface transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-on-surface flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-primary" /> {item.doc}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">{item.period}</td>
                  <td className="px-6 py-4 whitespace-nowrap font-medium">{item.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <button className="text-primary hover:text-primary-container transition-colors p-2 rounded-full hover:bg-primary/5">
                      <Download className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
