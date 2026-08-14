export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-500/10">
                <span className="text-white text-base font-extrabold">M</span>
              </div>
              <span className="text-xl font-bold text-white font-[var(--font-heading)]">
                Mehngai<span className="text-emerald-400 font-extrabold">Check</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Tracking, comparing, and reporting pricing anomalies across Pakistan to help citizens save money and stay informed.
            </p>
            <div className="text-xs text-slate-500">
              Made for Pakistan 🇵🇰
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Quick Actions</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-emerald-400 transition-colors duration-200">
                  Home / Search
                </a>
              </li>
              <li>
                <a href="/submit-price" className="hover:text-emerald-400 transition-colors duration-200">
                  Report a Price
                </a>
              </li>
              <li>
                <a href="/login" className="hover:text-emerald-400 transition-colors duration-200">
                  User Login
                </a>
              </li>
            </ul>
          </div>

          {/* Detailed Platform Disclaimer */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Important Disclaimer</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              MehngaiCheck is a community-driven, crowdsourced platform. All prices are submitted by everyday buyers. 
              The comparison statistics shown here are for reference only and do not constitute official rates. We make no claims of official validation.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-600">
          <p>© {new Date().getFullYear()} MehngaiCheck. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
