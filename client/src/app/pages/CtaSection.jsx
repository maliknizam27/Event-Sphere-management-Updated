import React from "react";
import { Link } from "react-router-dom";

const CtaSection = () => {
  return (
    <section className="py-12 md:py-16 bg-zinc-50 dark:bg-[#191919] px-5 sm:px-6 md:px-8">
      <div className="max-w-4xl mx-auto rounded-2xl border border-zinc-300/90 dark:border-[#30302e] bg-gradient-to-b from-white to-zinc-100/80 dark:from-[#222221] dark:to-[#1c1c1b] px-6 py-12 md:py-14 text-center space-y-5 shadow-sm">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight max-w-2xl mx-auto text-zinc-900 dark:text-[#ecebe4]">
          Ready to Join Your Next Big Expo?
        </h2>

        <p className="text-sm sm:text-base text-zinc-600 dark:text-[#9e9d96] max-w-xl mx-auto leading-relaxed">
          Whether you want to showcase your brand or attend industry-leading
          sessions, create your free EventSphere account today.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/registerAttendee"
            className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold bg-zinc-900 hover:bg-[#6b1d2f] text-white dark:bg-[#ecebe4] dark:hover:bg-[#d97757] dark:text-zinc-950 transition-colors"
          >
            Register as Attendee
          </Link>

          <Link
            to="/registerExhibitor"
            className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold border border-zinc-300 dark:border-[#363532] bg-white/80 dark:bg-[#191919] text-zinc-900 dark:text-[#ecebe4] hover:border-zinc-500 dark:hover:border-zinc-400 transition-colors"
          >
            Become an Exhibitor
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;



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