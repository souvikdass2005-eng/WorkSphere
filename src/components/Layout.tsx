import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  return (
    <div className="h-screen w-full flex overflow-hidden bg-background text-on-background font-body-md selection:bg-primary selection:text-on-primary">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-0 lg:ml-64 h-full relative overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-surface-container-lowest p-6">
          <div className="max-w-container-max mx-auto h-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
