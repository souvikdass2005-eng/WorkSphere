import { Users, Plus, Shield, Search, Edit, Trash2 } from 'lucide-react';

export default function UserManagement() {
  return (
    <div className="flex flex-col gap-gutter h-full w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">User Management</h1>
          <p className="font-body-md text-on-surface-variant mt-1">Manage system access, roles, and permissions</p>
        </div>
        <button className="bg-primary hover:bg-primary-fixed-dim transition-colors text-on-primary px-6 py-2 rounded-lg flex items-center gap-2 font-label-md shadow-sm h-10 w-fit">
          <Plus className="w-5 h-5" />
          Add User
        </button>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center shadow-sm">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search users..."
            className="w-full pl-10 pr-4 py-2 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface"
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select className="flex-1 md:w-48 py-2 px-3 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface appearance-none">
            <option value="">All Roles</option>
            <option value="admin">Administrator</option>
            <option value="hr">HR Manager</option>
            <option value="manager">Department Manager</option>
            <option value="employee">Employee</option>
          </select>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col flex-1">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="font-label-md text-on-surface-variant px-6 py-4">User</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Role</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Linked Employee</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Last Login</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4">Status</th>
                <th className="font-label-md text-on-surface-variant px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body-md">
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-semibold text-on-surface">Admin User</div>
                  <div className="text-on-surface-variant text-[12px]">admin@worksphere.com</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-primary-container text-on-primary-container border border-primary-container">
                    <Shield className="w-3 h-3" /> Administrator
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">-</td>
                <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">Just now</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">Active</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-primary hover:text-primary-container transition-colors p-1"><Edit className="w-5 h-5" /></button>
                </td>
              </tr>
              <tr className="hover:bg-surface transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="font-semibold text-on-surface">Sarah Jenkins</div>
                  <div className="text-on-surface-variant text-[12px]">sarah.j@worksphere.com</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-surface-container-highest text-on-surface">
                    Employee
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-primary hover:underline cursor-pointer">WS-1042</td>
                <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">2 hours ago</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#e6f4ea] text-[#137333]">Active</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <button className="text-primary hover:text-primary-container transition-colors p-1"><Edit className="w-5 h-5" /></button>
                  <button className="text-error hover:text-error-container transition-colors p-1 ml-2"><Trash2 className="w-5 h-5" /></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
