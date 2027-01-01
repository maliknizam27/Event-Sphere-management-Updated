// import React from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// const steps = [
//   {
//     step: "01",
//     title: "Create Your Account",
//     description:
//       "Sign up as an Exhibitor or Attendee in seconds with secure role-based access.",
//   },
//   {
//     step: "02",
//     title: "Book Booths or Sessions",
//     description:
//       "Exhibitors can reserve booths on the floor plan while attendees bookmark sessions and workshops.",
//   },
//   {
//     step: "03",
//     title: "Attend & Connect",
//     description:
//       "Receive real-time schedule updates, message exhibitors directly, and make the most of every expo.",
//   },
// ];

// const HowItWorks = () => {
//   return (
//     <section id="how-it-works" className="py-16 md:py-24 bg-muted/30">
//       <div className="container mx-auto px-4 space-y-10">
//         <div className="max-w-2xl mx-auto text-center space-y-2">
//           <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
//           <p className="text-muted-foreground">
//             Get started with EventSphere in three simple steps.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {steps.map((item) => (
//             <Card key={item.step}>
//               <CardHeader className="pb-2">
//                 <span className="text-3xl font-bold text-primary/40">
//                   {item.step}
//                 </span>
//                 <CardTitle className="text-lg pt-1">{item.title}</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   {item.description}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HowItWorks;

// import React from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// const steps = [
//   {
//     step: "01",
//     title: "Create Your Account",
//     description:
//       "Sign up as an Exhibitor or Attendee in seconds with secure role-based access.",
//   },
//   {
//     step: "02",
//     title: "Book Booths or Sessions",
//     description:
//       "Exhibitors can reserve booths on the floor plan while attendees bookmark sessions and workshops.",
//   },
//   {
//     step: "03",
//     title: "Attend & Connect",
//     description:
//       "Receive real-time schedule updates, message exhibitors directly, and make the most of every expo.",
//   },
// ];

// const HowItWorks = () => {
//   return (
//     <section id="how-it-works" className="py-16 md:py-24 bg-muted/30">
//       <div className="container mx-auto px-3 md:px-6 space-y-10">
//         <div className="max-w-2xl mx-auto text-center space-y-2">
//           <h2 className="text-3xl font-bold tracking-tight">How It Works</h2>
//           <p className="text-muted-foreground">
//             Get started with EventSphere in three simple steps.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {steps.map((item) => (
//             <Card
//               key={item.step}
//               className="gap-2 border border-black/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:bg-gradient-to-t hover:from-black/15 hover:to-white"
//             >
//               <CardHeader className="pb-0">
//                 <span className="text-4xl md:text-5xl font-bold text-black">
//                   {item.step}
//                 </span>
//                 <CardTitle className="text-lg pt-2">{item.title}</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   {item.description}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HowItWorks;
// import React from "react";

// const steps = [
//   {
//     step: "01",
//     title: "Create Your Account",
//     description:
//       "Sign up as an Exhibitor or Attendee in seconds with secure role-based access.",
//   },
//   {
//     step: "02",
//     title: "Book Booths or Sessions",
//     description:
//       "Exhibitors can reserve booths on the floor plan while attendees bookmark sessions and workshops.",
//   },
//   {
//     step: "03",
//     title: "Attend & Connect",
//     description:
//       "Receive real-time schedule updates, message exhibitors directly, and make the most of every expo.",
//   },
// ];

// const HowItWorks = () => {
//   return (
//     <section
//       id="how-it-works"
//       className="pt-6 pb-16 md:pt-8 md:pb-20 bg-muted/10 overflow-x-hidden"
//     >
//       <style>{`
//         .es-snake-card {
//           position: relative;
//           isolation: isolate;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           padding: 2px;
//           border-radius: 25px;
//           overflow: hidden;
//           background-color: #d4d4d8;
//           transition: transform 0.4s cubic-bezier(0.23, 1, 0.23, 1),
//             box-shadow 0.4s cubic-bezier(0.23, 1, 0.23, 1);
//         }

//         .es-snake-card::before {
//           content: "";
//           position: absolute;
//           z-index: 10;
//           width: 120%;
//           aspect-ratio: 1;
//           background: conic-gradient(
//             from 10deg,
//             #810101b6 0deg,
//             #000000 90deg,
//             #d4d4d8 180deg,
//             #d4d4d8 360deg
//           );
//           opacity: 0;
//           animation: es-border-spin 4s linear infinite paused;
//           transition: opacity 0.35s ease;
//         }

//         .es-snake-card:hover::before {
//           opacity: 1;
//           animation-play-state: running;
//         }

//         .es-snake-card:hover {
//           transform: translateY(-4px);
//           box-shadow:
//             0 6px 13px rgba(0, 0, 0, 0.13),
//             0 24px 24px rgba(0, 0, 0, 0.1),
//             0 55px 33px rgba(113, 113, 122, 0.05);
//         }

//         @media (min-width: 768px) {
//           .es-snake-card:hover {
//             transform: scale(1.03);
//           }
//         }

//         @keyframes es-border-spin {
//           0% {
//             transform: rotate(0deg);
//           }
//           100% {
//             transform: rotate(360deg);
//           }
//         }
//       `}</style>

//       <div className="container mx-auto px-5 sm:px-6 md:px-8 space-y-12">
//         <div className="max-w-2xl mx-auto text-center space-y-3">
//           <h2 className="text-[36px] font-bold tracking-tight">
//             How It Works
//           </h2>
//           <p className="text-sm sm:text-base text-muted-foreground">
//             Get started with EventSphere in three simple steps.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
//           {steps.map((item) => (
//             <div key={item.step} className="es-snake-card">
//               <div className="relative z-10 flex h-full min-h-[210px] w-full flex-col justify-start gap-4 rounded-[23px] bg-white dark:bg-[#20201f] p-7 text-left">
//                 <span className="block text-4xl font-bold text-zinc-900 dark:text-[#ecebe4]">
//                   {item.step}
//                 </span>
//                 <h3 className="text-lg font-bold leading-snug text-zinc-900 dark:text-[#ecebe4]">
//                   {item.title}
//                 </h3>
//                 <p className="text-sm leading-relaxed text-zinc-600 dark:text-[#9e9d96]">
//                   {item.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HowItWorks;
import React from "react";

const steps = [
  {
    num: "01",
    title: "Create Your Account",
    desc: "Sign up as an organizer, exhibitor, or attendee in seconds with secure role-based access.",
  },
  {
    num: "02",
    title: "Book Booths or Sessions",
    desc: "Exhibitors reserve booths on the floor plan while attendees bookmark keynotes and workshops.",
  },
  {
    num: "03",
    title: "Attend & Connect",
    desc: "Receive live schedule updates, message exhibitors directly, and make the most of every expo.",
  },
];

const HowItWorks = () => {
  return (
    <section className="w-full bg-[#f4fbf8] dark:bg-[#040E0C] text-slate-900 dark:text-white py-20 sm:py-24 px-4 sm:px-8 border-b border-emerald-950/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Simple Workflow
          </span>
          <h2 className="mt-2 text-6x1 sm:text-6xl font-bold text-slate-900 dark:text-white">
            How It Works
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Get started with EventSphere in three simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="group rounded-2xl border border-emerald-950/10 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-7 shadow-xs hover:-translate-y-1.5 hover:border-emerald-500/40 dark:hover:border-emerald-400/40 hover:bg-emerald-50/70 dark:hover:bg-emerald-500/[0.05] hover:shadow-[0_0_30px_rgba(16,185,129,0.09)] transition-all duration-300"
            >
              <span className="inline-block text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400/80 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 mb-4 transition-colors">
                {step.num}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-200 mb-2.5 transition-colors">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 leading-relaxed transition-colors">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
