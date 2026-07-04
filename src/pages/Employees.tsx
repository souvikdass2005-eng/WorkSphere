import { Plus, Search, Edit, Eye } from 'lucide-react';

export default function Employees() {
  return (
    <div className="flex flex-col gap-gutter h-full w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">Employee Directory</h1>
          <p className="font-body-md text-on-surface-variant mt-1">Manage and view all employee records</p>
        </div>
        <button className="bg-tertiary-container hover:bg-tertiary transition-colors text-on-tertiary px-6 py-2 rounded-lg flex items-center gap-2 font-label-md shadow-sm h-10 w-fit">
          <Plus className="w-5 h-5" />
          Add Employee
        </button>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-sm">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search by name or ID..."
            className="w-full pl-10 pr-4 py-2 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface"
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select className="flex-1 md:w-48 py-2 px-3 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface appearance-none">
            <option value="">All Departments</option>
            <option value="engineering">Engineering</option>
            <option value="hr">HR</option>
            <option value="sales">Sales</option>
          </select>
          <select className="flex-1 md:w-48 py-2 px-3 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface appearance-none">
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="on-leave">On Leave</option>
          </select>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col flex-1">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="font-label-md text-on-surface-variant px-6 py-4">Profile</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Employee ID</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Department</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Designation</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Status</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body-md">
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img className="w-10 h-10 rounded-full object-cover border border-outline-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPEkxg9SPdv_BzCggTf7fA-9oNwDLTnOaCi7Y_kAsAYrnb6-FqDj7sxydy_ZmaRFwJ2F4bbbSk-zAsysEi2ma9bonVTu9ArfH7SdGyCVj1VPKOPm5xhkn3CgQFnIIGb_BICvu-XgP2S87IQGNPHXiXBT4tNd_AOqWghMhzm0zwEwplUz2IMmzgnie6uY1yxuJSTxvYVCnz1MRdgN3jBNy_p59-B_sJMcgZjoDFoYjTnkfrN7aTtz_DmyrdeeYBLC1de97ztTHxg9E" alt="Sarah Jenkins" />
                    <div>
                      <div className="font-semibold">Sarah Jenkins</div>
                      <div className="text-on-surface-variant text-[12px]">sarah.j@worksphere.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">WS-1042</td>
                <td className="px-6 py-4 whitespace-nowrap">Engineering</td>
                <td className="px-6 py-4 whitespace-nowrap">Senior Frontend Dev</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">Active</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-primary hover:text-primary-container transition-colors p-1"><Edit className="w-5 h-5" /></button>
                  <button className="text-on-surface-variant hover:text-on-surface transition-colors p-1 ml-2"><Eye className="w-5 h-5" /></button>
                </td>
              </tr>
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img className="w-10 h-10 rounded-full object-cover border border-outline-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ5edTgRaBg7yZc-iyobD2osqb7A24xEdHxGP7ZxZl3Wd3T1VFVYtUlGkJya1Mz59UmVA6r0PBRGhO8bg5t-mimkDqST8no-mKHZlyfOt1Gwh5dbEdljJMRX8UEHhJZd7BgAKVr2oOd0SGybAuqJfwKTw7C-l9HegbFeX0LYF9nDgqE4f6tqVhB_IF48qhp0PuK7wR11KGFD8tRb8XKORPHrW_PY8tmmuH3KqA08SawgkpFPjMLDSkM80BUD4Quo38_agyQxs8zGo" alt="Michael Chang" />
                    <div>
                      <div className="font-semibold">Michael Chang</div>
                      <div className="text-on-surface-variant text-[12px]">michael.c@worksphere.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">WS-1088</td>
                <td className="px-6 py-4 whitespace-nowrap">HR</td>
                <td className="px-6 py-4 whitespace-nowrap">Talent Acquisition</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#fef7e0] text-[#b06000]">On Leave</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-primary hover:text-primary-container transition-colors p-1"><Edit className="w-5 h-5" /></button>
                  <button className="text-on-surface-variant hover:text-on-surface transition-colors p-1 ml-2"><Eye className="w-5 h-5" /></button>
                </td>
              </tr>
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img className="w-10 h-10 rounded-full object-cover border border-outline-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTbxHOhyfol7Dc3HmiEg8cYlQqCq1XAHkvFue5g1wQvvo9GPCD0J05-ul5Hj54lkRE1qAGArM7BhdvynBRJo0e8Y016ENyto_pphXQNTI1pef-iBWbYurpkmxTgssaqt8jkNLMExadoG5iZ0j6Se8wfJSD0iyK1YmhXP-mFkc4w-7LhI2ZjrcQhDQTKr6Lf4M5UGzcG-TCsGdCfJdY8tOJV-wdaUP8c2xB9q9Gbd1Pnn8qffNojPQgWOSPRnjLN4XGaSNloFI5gXc" alt="Elena Rodriguez" />
                    <div>
                      <div className="font-semibold">Elena Rodriguez</div>
                      <div className="text-on-surface-variant text-[12px]">elena.r@worksphere.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">WS-0931</td>
                <td className="px-6 py-4 whitespace-nowrap">Sales</td>
                <td className="px-6 py-4 whitespace-nowrap">Regional Director</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">Active</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-primary hover:text-primary-container transition-colors p-1"><Edit className="w-5 h-5" /></button>
                  <button className="text-on-surface-variant hover:text-on-surface transition-colors p-1 ml-2"><Eye className="w-5 h-5" /></button>
                </td>
              </tr>
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img className="w-10 h-10 rounded-full object-cover border border-outline-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM-v11-laAUrwsK-haOZWHtm38gK5Lq2QeWY4U278I78fUiz0n0qIBzB0RyLxiWBU71biZpOxLCBCL19VUXocdEPVG4WBzLtH8Llu4Mp0NcmrgMhtXpenbF54FCHWVgxE5gTaghUcDt3Qp_lj3Um4Zy6lfcPXHlrKg3y6Bf-15zhG_WcPngtRHt6qWFfUwRKWP6fUf5GAKMgxGW_aJ18qX44MZAG2rGN2zH0OtBkgF9HqUk0mPOrItg1KRoXmzyFPeclgc2lx7ywQ" alt="David Kim" />
                    <div>
                      <div className="font-semibold">David Kim</div>
                      <div className="text-on-surface-variant text-[12px]">david.k@worksphere.com</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">WS-1102</td>
                <td className="px-6 py-4 whitespace-nowrap">Engineering</td>
                <td className="px-6 py-4 whitespace-nowrap">Data Scientist</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">Active</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-primary hover:text-primary-container transition-colors p-1"><Edit className="w-5 h-5" /></button>
                  <button className="text-on-surface-variant hover:text-on-surface transition-colors p-1 ml-2"><Eye className="w-5 h-5" /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="bg-surface-container-low px-6 py-3 border-t border-outline-variant flex items-center justify-between">
          <div className="font-body-md text-on-surface-variant">
            Showing 1 to 4 of 24 entries
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface transition-colors text-on-surface-variant font-label-md disabled:opacity-50" disabled>Prev</button>
            <button className="px-3 py-1 border border-outline-variant rounded bg-primary-container text-on-primary-container font-label-md">1</button>
            <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface transition-colors text-on-surface-variant font-label-md">2</button>
            <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface transition-colors text-on-surface-variant font-label-md">3</button>
            <button className="px-3 py-1 border border-outline-variant rounded hover:bg-surface transition-colors text-on-surface-variant font-label-md">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
