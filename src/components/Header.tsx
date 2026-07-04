import { Menu, Search, Bell, CircleHelp, Settings } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex justify-between items-center w-full px-6 h-[80px] sticky top-0 z-40 bg-surface border-b border-outline flex-shrink-0">
      <div className="lg:hidden flex items-center gap-4">
        <button className="text-primary p-2 border border-outline">
          <Menu className="w-6 h-6" />
        </button>
        <span className="font-headline-md text-primary tracking-tighter">WORKSPHERE</span>
      </div>
      
      <div className="hidden lg:flex items-center flex-1 max-w-md bg-surface border border-outline px-4 py-3 focus-within:border-primary transition-all">
        <Search className="text-on-surface-variant mr-3 w-5 h-5" />
        <input
          className="bg-transparent border-none focus:ring-0 font-label-sm w-full p-0 text-on-surface placeholder:text-on-surface-variant outline-none tracking-widest"
          placeholder="SEARCH SYSTEM..."
          type="text"
        />
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <button className="p-3 text-on-surface-variant border border-outline hover:bg-surface-container-low transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary"></span>
        </button>
        <button className="p-3 text-on-surface-variant border border-outline hover:bg-surface-container-low transition-colors hidden sm:block">
          <Settings className="w-5 h-5" />
        </button>
        <div className="ml-4 w-12 h-12 border border-primary overflow-hidden relative group cursor-pointer filter grayscale hover:grayscale-0 transition-all">
          <img
            alt="User profile avatar"
            className="w-full h-full object-cover mix-blend-luminosity group-hover:mix-blend-normal"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnGKhlJV-cq8OxV5bGd9We91b9UG8ub_nan9tQ0OEOR91eRvyaxjMXE0R6KQDpCUQ6S5f82nuSWkjo9MwUDqT9i6z55GT3WWzOpEPQ9vx027_EuyqkrOP8Nw8iGDQfpJXN8dJ59aviLlHQGm2Fbp196Z5rv7SDZ58nnT-vddH-znrR1vqhQkPTA6-lMKobgXZ8u2YppEzHqwog3XE_lKv4pJFGvdQjNCNTZiJbWViU5Ul0VMjoPPSAJ5lLsz41j1lV_9sGN3IznMQ"
          />
        </div>
      </div>
    </header>
  );
}
