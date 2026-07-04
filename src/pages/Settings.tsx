import { User, Lock, Bell, Palette, Globe, Shield } from 'lucide-react';

export default function Settings() {
  return (
    <div className="flex flex-col gap-gutter h-full w-full max-w-5xl mx-auto">
      <div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface">Settings</h1>
        <p className="font-body-md text-on-surface-variant mt-1">Manage your account preferences and application settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-4">
        {/* Settings Navigation */}
        <div className="md:col-span-1 flex flex-col gap-2">
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary-container text-on-primary-container font-label-md transition-colors text-left">
            <User className="w-5 h-5" /> Account
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-container text-on-surface-variant font-label-md transition-colors text-left">
            <Shield className="w-5 h-5" /> Security
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-container text-on-surface-variant font-label-md transition-colors text-left">
            <Bell className="w-5 h-5" /> Notifications
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-container text-on-surface-variant font-label-md transition-colors text-left">
            <Palette className="w-5 h-5" /> Appearance
          </button>
          <button className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-container text-on-surface-variant font-label-md transition-colors text-left">
            <Globe className="w-5 h-5" /> Language & Region
          </button>
        </div>

        {/* Settings Content */}
        <div className="md:col-span-3 flex flex-col gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
            <h2 className="font-title-lg text-on-surface mb-6 border-b border-outline-variant pb-4">Profile Information</h2>
            
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-outline-variant">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnGKhlJV-cq8OxV5bGd9We91b9UG8ub_nan9tQ0OEOR91eRvyaxjMXE0R6KQDpCUQ6S5f82nuSWkjo9MwUDqT9i6z55GT3WWzOpEPQ9vx027_EuyqkrOP8Nw8iGDQfpJXN8dJ59aviLlHQGm2Fbp196Z5rv7SDZ58nnT-vddH-znrR1vqhQkPTA6-lMKobgXZ8u2YppEzHqwog3XE_lKv4pJFGvdQjNCNTZiJbWViU5Ul0VMjoPPSAJ5lLsz41j1lV_9sGN3IznMQ" alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div>
                <button className="bg-surface-container-high hover:bg-surface-variant transition-colors text-on-surface px-4 py-2 rounded-lg font-label-md border border-outline-variant mb-2">Change Photo</button>
                <p className="font-body-sm text-on-surface-variant">JPG, GIF or PNG. Max size of 800K</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-on-surface">First Name</label>
                <input type="text" defaultValue="Admin" className="px-4 py-2 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label-md text-on-surface">Last Name</label>
                <input type="text" defaultValue="User" className="px-4 py-2 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface" />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="font-label-md text-on-surface">Email Address</label>
                <input type="email" defaultValue="admin@worksphere.com" className="px-4 py-2 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface" />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="font-label-md text-on-surface">Bio</label>
                <textarea rows={3} className="px-4 py-2 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface" defaultValue="System Administrator at WorkSphere."></textarea>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end">
              <button className="bg-primary hover:bg-primary-fixed-dim transition-colors text-on-primary px-6 py-2 rounded-lg font-label-md shadow-sm">Save Changes</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
