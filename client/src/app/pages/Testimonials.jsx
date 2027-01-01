// import React from "react";
// import { Card, CardContent } from "@/components/ui/card";

// const testimonials = [
//   {
//     id: 1,
//     name: "Ahmed Siddiqui",
//     role: "Exhibitor • TechNova Solutions",
//     quote:
//       "Selecting our booth on the floor plan and managing product catalogs in one portal saved our team days of back-and-forth emails.",
//   },
//   {
//     id: 2,
//     name: "Sara Khan",
//     role: "Attendee • Product Manager",
//     quote:
//       "Bookmarking sessions and finding exhibitors by category made navigating a huge trade show completely effortless.",
//   },
//   {
//     id: 3,
//     name: "Bilal Qureshi",
//     role: "Exhibitor • Apex Cloud",
//     quote:
//       "Direct communication with the organizer team helped us get extra power outlets and setup confirmed within hours.",
//   },
// ];

// const Testimonials = () => {
//   return (
//     <section id="testimonials" className="py-16 md:py-24">
//       <div className="container mx-auto px-4 space-y-10">
//         <div className="max-w-2xl mx-auto text-center space-y-2">
//           <h2 className="text-3xl font-bold tracking-tight">
//             What People Say
//           </h2>
//           <p className="text-muted-foreground">
//             Feedback from exhibitors and attendees who experienced EventSphere.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {testimonials.map((item) => (
//             <Card key={item.id}>
//               <CardContent className="pt-6 space-y-4">
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   &ldquo;{item.quote}&rdquo;
//                 </p>
//                 <div className="border-t pt-3">
//                   <div className="font-semibold text-sm">{item.name}</div>
//                   <div className="text-xs text-muted-foreground">
//                     {item.role}
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;
import React from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Selecting our booth on the floor plan and managing product catalogs in one place saved our team days of back-and-forth emails.",
    name: "Ahmed Siddiqui",
    role: "Exhibitor • TechNova Solutions",
  },
  {
    quote:
      "Bookmarking sessions and finding exhibitors by category made navigating a huge trade show completely effortless.",
    name: "Sara Khan",
    role: "Attendee • Product Manager",
  },
  {
    quote:
      "Direct communication with the organizing team helped us get extra power outlets and setup confirmed within hours.",
    name: "Bilal Qureshi",
    role: "Exhibitor • Apex Cloud",
  },
];

const Testimonials = () => {
  return (
    <section className="w-full bg-[#f4fbf8] dark:bg-[#040E0C] text-slate-900 dark:text-white py-20 sm:py-24 px-4 sm:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Trusted By Leaders
          </span>
          <h2 className="mt-2 text-6xl sm:text-6xl font-bold text-slate-900 dark:text-white">
            What People Say
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Feedback from exhibitors and attendees who experienced EventSphere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="group flex flex-col justify-between rounded-2xl border border-emerald-950/10 dark:border-white/[0.08] bg-white dark:bg-white/[0.02] p-7 shadow-xs hover:-translate-y-1.5 hover:border-emerald-500/40 dark:hover:border-emerald-400/40 hover:bg-emerald-50/70 dark:hover:bg-emerald-500/[0.05] hover:shadow-[0_0_30px_rgba(16,185,129,0.09)] transition-all duration-300"
            >
              <div>
                <Quote
                  size={22}
                  className="text-emerald-500/60 dark:text-emerald-400/60 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors mb-4"
                />
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  "{item.quote}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-emerald-950/10 dark:border-white/10">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400/80 mt-0.5">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
