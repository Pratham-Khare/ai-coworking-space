/**
 * Public Navbar
 * Used across all public pages
 */

import { Building2 } from "lucide-react";

function Navbar() {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <Building2 size={28} />
          <span className="text-xl font-bold">
            AI Coworking
          </span>
        </div>

        <nav className="flex items-center gap-8">
          <a href="/" className="font-medium">
            Home
          </a>

          <a href="#" className="font-medium">
            Workspaces
          </a>

          <a href="#" className="font-medium">
            Pricing
          </a>
        </nav>

        <div className="flex gap-3">
          <button className="rounded-lg border px-4 py-2">
            Login
          </button>

          <button className="rounded-lg bg-slate-900 px-4 py-2 text-white">
            Register
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;