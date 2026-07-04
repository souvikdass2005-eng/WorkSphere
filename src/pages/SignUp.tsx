import { Briefcase, Lock, Mail, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SignUp() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center mx-auto mb-6 shadow-md">
            <Briefcase className="w-8 h-8 text-on-primary" />
          </div>
          <h1 className="font-display-md text-on-surface mb-2">Create an Account</h1>
          <p className="font-body-md text-on-surface-variant">Join WorkSphere today</p>
        </div>

        <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant">
          <form className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="font-label-md text-on-surface">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label-md text-on-surface">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-3 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label-md text-on-surface">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 border border-outline-variant rounded-lg bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-md text-on-surface"
                />
              </div>
            </div>

            <button type="button" className="w-full bg-primary hover:bg-primary-fixed-dim transition-colors text-on-primary py-3 rounded-lg font-label-md mt-4 shadow-sm">
              Sign Up
            </button>
          </form>

          <div className="mt-8 text-center text-body-sm text-on-surface-variant">
            Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Log In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
