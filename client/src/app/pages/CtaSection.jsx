// import React from "react";
// import { Link } from "react-router-dom";

// const CtaSection = () => {
//   return (
//     <section className="py-12 md:py-16 bg-zinc-50 dark:bg-[#191919] px-5 sm:px-6 md:px-8">
//       <div className="max-w-4xl mx-auto rounded-2xl border border-zinc-300/90 dark:border-[#30302e] bg-gradient-to-b from-white to-zinc-100/80 dark:from-[#222221] dark:to-[#1c1c1b] px-6 py-12 md:py-14 text-center space-y-5 shadow-sm">
//         <h2 className="text-2xl sm:text-3xl font-bold tracking-tight max-w-2xl mx-auto text-zinc-900 dark:text-[#ecebe4]">
//           Ready to Join Your Next Big Expo?
//         </h2>

//         <p className="text-sm sm:text-base text-zinc-600 dark:text-[#9e9d96] max-w-xl mx-auto leading-relaxed">
//           Whether you want to showcase your brand or attend industry-leading
//           sessions, create your free EventSphere account today.
//         </p>

//         <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
//           <Link
//             to="/registerAttendee"
//             className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold bg-zinc-900 hover:bg-[#6b1d2f] text-white dark:bg-[#ecebe4] dark:hover:bg-[#d97757] dark:text-zinc-950 transition-colors"
//           >
//             Register as Attendee
//           </Link>

//           <Link
//             to="/registerExhibitor"
//             className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold border border-zinc-300 dark:border-[#363532] bg-white/80 dark:bg-[#191919] text-zinc-900 dark:text-[#ecebe4] hover:border-zinc-500 dark:hover:border-zinc-400 transition-colors"
//           >
//             Become an Exhibitor
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CtaSection;





// import React from "react";
// import { Button } from "@/components/ui/button";
// import { Link } from "react-router-dom";

// const CtaSection = () => {
//   return (
//     <section className="py-16 md:py-24 bg-primary text-primary-foreground">
//       <div className="container mx-auto px-4 text-center space-y-6">
//         <h2 className="text-3xl font-bold tracking-tight max-w-2xl mx-auto">
//           Ready to Join Your Next Big Expo?
//         </h2>
//         <p className="text-primary-foreground/80 max-w-xl mx-auto">
//           Whether you want to showcase your brand or attend industry-leading
//           sessions, create your free EventSphere account today.
//         </p>
//         <div className="flex flex-wrap items-center justify-center gap-3">
//           <Button
//             variant="secondary"
//             size="lg"
//             nativeButton={false}
//             render={<Link to="/registerAttendee" />}
//           >
//             Register as Attendee
//           </Button>
//           <Button
//             variant="outline"
//             size="lg"
//             className="bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
//             nativeButton={false}
//             render={<Link to="/registerExhibitor" />}
//           >
//             Become an Exhibitor
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CtaSection;


import React from "react";
import { Link } from "react-router-dom";

const CtaSection = () => {
  return (
    <section className="w-full bg-[#040E0C] px-4 sm:px-8 pt-20 pb-6">
      <div className="max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061C18] via-[#0A2E27] to-[#040E0C] border border-emerald-400/25 px-6 py-14 sm:px-12 text-center text-white shadow-2xl">
        <div className="pointer-events-none absolute -top-20 right-10 h-60 w-60 rounded-full bg-emerald-400/15 blur-3xl" />

        <h2 className="relative text-2xl sm:text-4xl font-bold text-white">
          Ready to Join Your Next Big Expo?
        </h2>
        <p className="relative mt-3 max-w-xl mx-auto text-sm sm:text-base text-slate-300/85">
          Whether you want to showcase your brand or attend industry-leading sessions, create your free EventSphere account today.
        </p>

        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/registerAttendee"
            className="rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)] hover:-translate-y-0.5 transition-all duration-300"
          >
            Register as Attendee
          </Link>
          <Link
            to="/registerExhibitor"
            className="rounded-full border border-emerald-400/30 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white hover:border-emerald-400/60 hover:bg-emerald-500/10 hover:-translate-y-0.5 transition-all duration-300"
          >
            Become an Exhibitor
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
