export default function Clients() {
  const partners = [
    {
      name: "Microsoft",
      logo: (
        <svg className="h-7 text-slate-400 group-hover:text-slate-900 transition-colors" viewBox="0 0 120 120" fill="currentColor">
          <rect x="10" y="10" width="46" height="46" fill="#F25022" />
          <rect x="64" y="10" width="46" height="46" fill="#7FBA00" />
          <rect x="10" y="64" width="46" height="46" fill="#00A4EF" />
          <rect x="64" y="64" width="46" height="46" fill="#FFB900" />
        </svg>
      ),
    },
    {
      name: "Google",
      logo: (
        <svg className="h-7 text-slate-400 group-hover:text-slate-900 transition-colors" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.746-.08-1.3-.176-1.854H12.24z" />
        </svg>
      ),
    },
    {
      name: "Amazon",
      logo: (
        <svg className="h-6 text-slate-400 group-hover:text-slate-900 transition-colors" viewBox="0 0 24 24" fill="currentColor">
          <path d="M15.42 12.87c-.77-.18-1.74-.32-2.91-.42-1.92-.15-3.32-.47-4.18-.94-.85-.47-1.28-1.22-1.28-2.22 0-1 .47-1.8 1.4-2.39C9.39 6.3 10.72 6 12.44 6c1.66 0 2.97.28 3.93.84a3 3 0 0 1 1.45 2.58h3.33a6 6 0 0 0-2.83-4.9c-1.63-1.07-3.83-1.6-6.61-1.6-2.92 0-5.18.57-6.8 1.7C3.31 5.76 2.5 7.37 2.5 9.47c0 2 1 3.5 3 4.54 1.5.78 3.65 1.22 6.44 1.34 1.25.06 2.19.16 2.82.3.62.15.93.44.93.88 0 .42-.44.75-1.33.97-.89.22-2.12.33-3.69.33-1.89 0-3.39-.24-4.5-.72a3.52 3.52 0 0 1-2-2.65H1.33A6.29 6.29 0 0 0 4 19.5c1.88 1 4.5 1.5 7.83 1.5 2.94 0 5.2-.56 6.8-1.67 1.6-1.1 2.4-2.63 2.4-4.58 0-1.83-.8-3.17-2.4-4.02-1.12-.6-2.92-1.05-5.21-1.36z" />
          <path d="M1.38 22.38c6 3.6 15.2 3.6 21.2 0 .5-.3.8 0 .5.4-3.3 3.6-11.7 5.4-16.7 5.4a19.2 19.2 0 0 1-5.5-1.2c-.5-.3-.2-.7.5-.6z" />
        </svg>
      ),
    },
    {
      name: "IBM",
      logo: (
        <svg className="h-6 text-slate-400 group-hover:text-slate-900 transition-colors" viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 2h24v2H0V2zm0 3h24v1.5H0V5zm0 2.5h24v1H0v-1zm0 2h24v1.5H0V9.5zm0 2.5h24v1H0v-1zm0 2h24v1.5H0V14zm0 2.5h24v1H0v-1zm0 2h24v1.5H0V18.5z" />
        </svg>
      ),
    },
    {
      name: "Intel",
      logo: (
        <svg className="h-6 text-slate-400 group-hover:text-slate-900 transition-colors" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.8 12c0-5.96-4.84-10.8-10.8-10.8S1.2 6.04 1.2 12s4.84 10.8 10.8 10.8 10.8-4.84 10.8-10.8zm-11.4 7.2c-3.97 0-7.2-3.23-7.2-7.2s3.23-7.2 7.2-7.2 7.2 3.23 7.2 7.2-3.23 7.2-7.2 7.2zM9 9.6h1.2v4.8H9V9.6zm3.6.8H15v1.2h-2.4v1.2H15v1.2h-3.6V10.4z" />
        </svg>
      ),
    },
    {
      name: "Salesforce",
      logo: (
        <svg className="h-7 text-slate-400 group-hover:text-slate-900 transition-colors" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.89 10.74c-.06-.3-.15-.6-.28-.88-.54-1.22-1.78-2.07-3.22-2.07-.64 0-1.24.17-1.76.47-.65-.96-1.76-1.59-3.02-1.59-1.42 0-2.64.81-3.22 2-.28-.15-.6-.24-.95-.24-1.85 0-3.35 1.5-3.35 3.35 0 .28.04.56.12.82A4.27 4.27 0 0 0 1 16.27c0 2.36 1.91 4.27 4.27 4.27h12.5A4.23 4.23 0 0 0 22 16.31c0-2.15-1.59-3.92-3.68-4.22-.1-.5-.25-1-.43-1.35z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="clients" className="py-16 bg-slate-50 border-y border-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          <div className="lg:w-1/3 text-center lg:text-left space-y-3">
            <h2 className="text-xs font-bold text-brand-blue uppercase tracking-widest">
              Our Proven Partnerships
            </h2>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Successful Collaborations With the Industry's Best
            </p>
            <p className="text-sm text-slate-500 max-w-sm">
              We partner with global technology giants and leading enterprises to deliver top-tier, industry-recognized upskilling initiatives.
            </p>
          </div>

          <div className="lg:w-2/3 w-full">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="group flex items-center justify-center p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-slate-200 transition-all duration-300"
                >
                  <div className="flex flex-col items-center space-y-2">
                    {partner.logo}
                    <span className="text-xs font-bold text-slate-400 group-hover:text-slate-700 transition-colors uppercase tracking-wider">
                      {partner.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
