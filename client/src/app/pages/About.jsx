// import React from "react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// const stats = [
//   { label: "Expos Hosted", value: "50+" },
//   { label: "Verified Exhibitors", value: "1,200+" },
//   { label: "Registered Attendees", value: "25,000+" },
//   { label: "Partner Cities", value: "12" },
// ];

// const features = [
//   {
//     title: "For Organizers",
//     description:
//       "Create expos, allocate booths on interactive floor plans, build schedules, and track real-time analytics from one dashboard.",
//   },
//   {
//     title: "For Exhibitors",
//     description:
//       "Apply online, reserve preferred booths, upload company profiles and catalogs, and connect with organizers and neighboring brands.",
//   },
//   {
//     title: "For Attendees",
//     description:
//       "Discover upcoming expos, search exhibitors by category, bookmark sessions, and get real-time schedule updates.",
//   },
// ];

// const About = () => {
//   return (
//     <section id="about" className="py-16 md:py-24 bg-muted/30">
//       <div className="container mx-auto px-4 space-y-14">
//         {/* Heading */}
//         <div className="max-w-2xl mx-auto text-center space-y-3">
//           <h2 className="text-3xl font-bold tracking-tight">
//             Why Choose EventSphere?
//           </h2>
//           <p className="text-muted-foreground">
//             Traditional expos rely on manual registrations and scattered
//             communication. EventSphere brings organizers, exhibitors, and
//             attendees together in one seamless platform.
//           </p>
//         </div>

//         {/* Stats Strip */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
//           {stats.map((item) => (
//             <Card key={item.label} className="text-center">
//               <CardContent className="pt-6">
//                 <div className="text-3xl font-bold tracking-tight">
//                   {item.value}
//                 </div>
//                 <p className="text-sm text-muted-foreground mt-1">
//                   {item.label}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>

//         {/* Role-based Feature Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {features.map((feature) => (
//             <Card key={feature.title}>
//               <CardHeader>
//                 <CardTitle className="text-lg">{feature.title}</CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   {feature.description}
//                 </p>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;


// import React, { useState } from "react";
// import { Card, CardContent } from "@/components/ui/card";

// const stats = [
//   { label: "Expos Hosted", value: "50+" },
//   { label: "Verified Exhibitors", value: "1,200+" },
//   { label: "Registered Attendees", value: "25,000+" },
//   { label: "Partner Cities", value: "12" },
// ];

// const features = [
//   {
//     title: "For Organizers",
//     tag: "Manage Expos",
//     description:
//       "Create expos, allocate booths on interactive floor plans, build schedules, and track real-time analytics from one dashboard.",
//   },
//   {
//     title: "For Exhibitors",
//     tag: "Reserve Booths",
//     description:
//       "Apply online, reserve preferred booths, upload company profiles and catalogs, and connect with organizers and neighboring brands.",
//   },
//   {
//     title: "For Attendees",
//     tag: "Explore Events",
//     description:
//       "Discover upcoming expos, search exhibitors by category, bookmark sessions, and get real-time schedule updates.",
//   },
// ];

// const About = () => {
//   const [activeStat, setActiveStat] = useState(null);
//   const [activeCard, setActiveCard] = useState(null);

//   return (
//     <section
//       id="about"
//       className="pt-2 pb-16 md:pt-4 md:pb-24 bg-zinc-50 dark:bg-[#191919] overflow-x-hidden"
//     >
//       <style>{`
//         .feature-border {
//           transform: rotate(10deg);
//         }

//         .stat-card:hover,
//         .stat-card.is-active {
//           transform: translateY(-5px);
//           border-color: #71717a;
//           box-shadow: 0 10px 24px rgba(0, 0, 0, 0.08);
//         }

//         .dark .stat-card:hover,
//         .dark .stat-card.is-active {
//           background: linear-gradient(180deg, #242423 0%, #242423 45%, #323230 100%);
//           border-color: rgba(255, 255, 255, 0.22);
//           box-shadow: 0 12px 28px rgba(0, 0, 0, 0.5);
//         }

//         .stat-card:hover .stat-shade,
//         .stat-card.is-active .stat-shade {
//           opacity: 1;
//         }

//         .stat-card:hover .stat-value,
//         .stat-card.is-active .stat-value {
//           transform: scale(1.04);
//         }

//         @media (hover: hover) and (pointer: fine) {
//           .feature-card:hover {
//             border-radius: 0;
//             transform: translateY(-4px);
//             box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
//           }

//           @media (min-width: 768px) {
//             .feature-card:hover {
//               transform: scale(1.03);
//             }
//           }

//           .feature-card:hover .feature-border {
//             inset: 14px;
//             opacity: 1;
//             transform: rotate(0deg);
//           }

//           .feature-card:hover .feature-desc {
//             max-height: 160px;
//             opacity: 1;
//             margin-top: 12px;
//           }

//           .feature-card:hover .feature-tag {
//             opacity: 1;
//             letter-spacing: 3px;
//           }
//         }

//         .feature-card.is-open {
//           border-radius: 0;
//           transform: translateY(-4px);
//           box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
//         }

//         .feature-card.is-open .feature-border {
//           inset: 14px;
//           opacity: 1;
//           transform: rotate(0deg);
//         }

//         .feature-card.is-open .feature-desc {
//           max-height: 160px;
//           opacity: 1;
//           margin-top: 12px;
//         }

//         .feature-card.is-open .feature-tag {
//           opacity: 1;
//           letter-spacing: 3px;
//         }
//       `}</style>

//       <div className="container mx-auto px-5 sm:px-6 md:px-8 space-y-12">
//         <div className="max-w-2xl mx-auto text-center space-y-3">
//           <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-[#ecebe4]">
//             Why Choose EventSphere?
//           </h2>
//           <p className="text-zinc-600 dark:text-[#9e9d96]">
//             Traditional expos rely on manual registrations and scattered
//             communication. EventSphere brings organizers, exhibitors, and
//             attendees together in one seamless platform.
//           </p>
//         </div>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
//           {stats.map((item, index) => {
//             const isStatActive = activeStat === index;
//             return (
//               <Card
//                 key={item.label}
//                 onClick={() => setActiveStat(isStatActive ? null : index)}
//                 className={`stat-card ${isStatActive ? "is-active" : ""} cursor-pointer relative overflow-hidden py-0 text-center bg-gradient-to-b from-white to-zinc-100 dark:from-[#262625] dark:to-[#1d1d1c] border-zinc-300 dark:border-[#343432] shadow-sm transition-all duration-300`}
//               >
//                 <div className="stat-shade pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-300/65 via-zinc-200/15 to-transparent dark:from-white/[0.13] dark:via-white/[0.03] dark:to-transparent opacity-0 transition-opacity duration-300" />

//                 <CardContent className="relative z-10 py-5 sm:py-7 px-3 flex flex-col items-center justify-center">
//                   <div className="stat-value text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white transition-transform duration-300">
//                     {item.value}
//                   </div>
//                   <p className="text-xs sm:text-sm text-zinc-600 dark:text-[#9e9d96] mt-1">
//                     {item.label}
//                   </p>
//                 </CardContent>
//               </Card>
//             );
//           })}
//         </div>

//         {/* Feature Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
//           {features.map((feature, index) => {
//             const isOpen = activeCard === index;
//             return (
//               <div
//                 key={feature.title}
//                 onClick={() => setActiveCard(isOpen ? null : index)}
//                 className={`feature-card ${isOpen ? "is-open" : ""} cursor-pointer relative h-[230px] p-8 rounded-xl border border-zinc-300 dark:border-[#323230] bg-gradient-to-br from-white to-zinc-100 dark:from-[#252524] dark:to-[#1c1c1b] flex flex-col items-center justify-center text-center overflow-hidden shadow-sm transition-all duration-700 ease-in-out`}
//               >
//                 <div className="feature-border pointer-events-none absolute inset-0 border border-zinc-600 dark:border-zinc-300 opacity-0 transition-all duration-700 ease-in-out" />

//                 <div className="relative z-10 w-full">
//                   <h3 className="text-xl font-bold text-zinc-900 dark:text-[#ecebe4]">
//                     {feature.title}
//                   </h3>

//                   <p className="feature-desc max-h-0 opacity-0 overflow-hidden text-sm text-zinc-600 dark:text-[#9e9d96] leading-relaxed transition-all duration-700 ease-in-out delay-150">
//                     {feature.description}
//                   </p>
//                 </div>

//                 <span className="feature-tag pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-2 bg-zinc-100 dark:bg-[#1c1c1b] text-[9px] font-semibold uppercase tracking-[7px] text-zinc-700 dark:text-zinc-300 opacity-0 whitespace-nowrap transition-all duration-700 ease-in-out delay-150">
//                   {feature.tag}
//                 </span>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;





import React from "react";
import { Calendar, Store, Ticket } from "lucide-react";

const stats = [
  { value: "50+", label: "Expos Hosted" },
  { value: "1,200+", label: "Verified Exhibitors" },
  { value: "25,000+", label: "Registered Attendees" },
  { value: "12", label: "Partner Cities" },
];

const roles = [
  {
    title: "For Organizers",
    desc: "Plan large-scale expos, manage floor plans, and automate registrations in one dashboard.",
    icon: Calendar,
  },
  {
    title: "For Exhibitors",
    desc: "Reserve prime booths, showcase your brand catalog, and capture high-intent leads.",
    icon: Store,
  },
  {
    title: "For Attendees",
    desc: "Discover industry events, book sessions, and network directly with top exhibitors.",
    icon: Ticket,
  },
];

const About = () => {
  return (
    <section className="w-full bg-[#f4fbf8] dark:bg-[#040E0C] text-slate-900 dark:text-white py-20 sm:py-24 px-4 sm:px-8 border-b border-emerald-950/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Built For Scale
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Why Choose EventSphere?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Traditional expos rely on manual spreadsheets and scattered communication. EventSphere brings everyone together in one seamless ecosystem.
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-emerald-950/10 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-6 text-center shadow-xs hover:-translate-y-1.5 hover:border-emerald-500/40 dark:hover:border-emerald-400/40 hover:bg-emerald-50/70 dark:hover:bg-emerald-500/[0.05] hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] transition-all duration-300"
            >
              <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-300 dark:to-teal-300 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </div>
              <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <div
                key={role.title}
                className="group rounded-2xl border border-emerald-950/10 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-7 shadow-xs hover:-translate-y-2 hover:border-emerald-500/40 dark:hover:border-emerald-400/40 hover:bg-emerald-50/70 dark:hover:bg-emerald-500/[0.05] hover:shadow-[0_0_35px_rgba(16,185,129,0.1)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl border border-emerald-500/25 dark:border-emerald-400/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-emerald-500 dark:group-hover:bg-emerald-400 group-hover:text-white dark:group-hover:text-slate-950 transition-all duration-300">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-200 mb-2 transition-colors">
                  {role.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 leading-relaxed transition-colors">
                  {role.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
