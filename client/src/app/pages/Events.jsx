import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const expos = [
  {
    id: "01",
    category: "AI & Cloud Computing",
    date: "Feb 18, 2027",
    seats: "5,000+ Seats",
    title: "TechConnect Expo 2027: Enterprise AI & Floor Showcase",
    desc: "Explore next-gen cloud infrastructure, book exhibitor booths on interactive floor plans, and attend live keynote sessions in Lahore Expo Centre.",
    image: "https://images.openai.com/static-rsc-4/_pSgr6_iRYQDCVOun0Gd8qUkJ3j2Pb4n6AHbU2l_Cum_o6FlHaA390btNQL8TSWyMKCOEkiekuDtA1S2SmwEb8MlhCNg9giV0MNhZVp-R046epBVvyOrFHLqSv76YemuojnyFb0qUfsEeFQ808bZNavlm1SaoEWDM1HtFPn2U5p1kzphOj8KF1KHnsvSc-sD?purpose=fullsize",
  },
  {
    id: "02",
    category: "Renewable Energy",
    date: "Mar 10, 2027",
    seats: "3,200+ Seats",
    title: "GreenEnergy Trade Show & Sustainable Tech Summit",
    desc: "Connect with clean-energy innovators, solar manufacturers, and policy leaders at Karachi Expo Centre with direct B2B matchmaking.",
    image: "https://images.openai.com/static-rsc-4/NQNt3pVJOP32W5jAhd6F8B34Y4toA2tGJHybi9laP5CZPlld3ZQk0EmGuelXUEKTeZcX42G1VY8EkzEEskFsINFv9PVHdsTIGMJ7YSZcyE9E8uG7uUg2cw4BdwPtDJ8oJw-h2wpIAl3O0V8NSXU9uKQUAaXVe0Z54PedC_pJcB0Y0hBls6GGSoGows9B_cUC?purpose=fullsize",
  },
  {
    id: "03",
    category: "Digital Commerce",
    date: "Apr 05, 2027",
    seats: "2,500+ Seats",
    title: "Retail & E-Commerce Growth Summit 2027",
    desc: "Discover omnichannel retail tools, logistics partners, and payment ecosystems at Islamabad Convention Center.",
    image: "https://images.openai.com/static-rsc-4/2gJrnRVn-L1LGnTEC0ZR3tyvlmdvL1XenHt-wbILhe5R70RDqq_5qnTLCo44eK6LCdXHN1FETxn0o3VlHtUa2-xr2CkRybbFweLa8hFFi3smkM01JTfcLHN856aGuuZ1TCd0BbnwX44HCGvy2U5MBKmk7TC31wXIsKjINzGxniQjmmht3XagTWfgKewp5UvH?purpose=fullsize",
  },
];

const Events = () => {
  return (
    <section className="w-full bg-[#f4fbf8] dark:bg-[#040E0C] text-slate-900 dark:text-white py-20 sm:py-24 px-4 sm:px-8 border-b border-emerald-950/10 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Featured Schedule
            </span>
            <h2 className="mt-1.5 text-2xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Upcoming Expos & Events
            </h2>
          </div>
          <Link
            to="/portal/expos"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
          >
            View all expos <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="space-y-4">
          {expos.map((expo) => (
            <Link
              key={expo.id}
              to="/registerExhibitor"
              className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 rounded-2xl border border-emerald-950/5 dark:border-transparent bg-white/60 dark:bg-transparent p-5 sm:p-7 hover:border-emerald-500/40 dark:hover:border-emerald-400/35 hover:bg-white dark:hover:bg-emerald-500/[0.05] hover:shadow-[0_0_30px_rgba(16,185,129,0.09)] transition-all duration-300"
            >
              <span className="text-sm font-mono font-semibold text-slate-400 dark:text-slate-500 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300 shrink-0">
                {expo.id}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-2">
                  <span className="text-emerald-600 dark:text-emerald-400">{expo.category}</span>
                  <span className="text-slate-400 dark:text-slate-600">•</span>
                  <span className="text-slate-500 dark:text-slate-400">{expo.date}</span>
                  <span className="text-slate-400 dark:text-slate-600">•</span>
                  <span className="text-slate-500 dark:text-slate-400">{expo.seats}</span>
                </div>

                <h3 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-200 transition-colors leading-snug">
                  {expo.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors leading-relaxed line-clamp-2">
                  {expo.desc}
                </p>
              </div>

              <div className="w-full sm:w-44 h-36 sm:h-28 rounded-xl overflow-hidden border border-emerald-950/10 dark:border-white/10 group-hover:border-emerald-500/40 dark:group-hover:border-emerald-400/35 shrink-0">
                <img
                  src={expo.image}
                  alt={expo.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;


// import React from "react";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";

// const events = [
//   {
//     id: 1,
//     title: "TechConnect Expo 2027",
//     theme: "AI & Cloud Computing",
//     date: "Feb 15, 2027",
//     location: "Karachi Expo Centre, Hall 1",
//     booths: "42/50 Booths Booked",
//     status: "Upcoming",
//   },
//   {
//     id: 2,
//     title: "GreenEnergy Trade Show",
//     theme: "Renewable Energy",
//     date: "Mar 10, 2027",
//     location: "Lahore International Expo",
//     booths: "30/40 Booths Booked",
//     status: "Registration Open",
//   },
//   {
//     id: 3,
//     title: "Retail & E-Commerce Summit",
//     theme: "Digital Commerce",
//     date: "Apr 05, 2027",
//     location: "Islamabad Convention Centre",
//     booths: "25/35 Booths Booked",
//     status: "Upcoming",
//   },
// ];

// const Events = () => {
//   return (
//     <section id="events" className="py-16 md:py-24">
//       <div className="container mx-auto px-4 space-y-10">
//         {/* Heading */}
//         <div className="flex flex-wrap items-end justify-between gap-4">
//           <div className="space-y-2">
//             <h2 className="text-3xl font-bold tracking-tight">
//               Upcoming Expos & Events
//             </h2>
//             <p className="text-muted-foreground">
//               Explore trade shows, conferences, and networking opportunities.
//             </p>
//           </div>
//           <Button variant="outline">View All Expos</Button>
//         </div>

//         {/* Event Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {events.map((event) => (
//             <Card key={event.id} className="flex flex-col">
//               <CardHeader>
//                 <div className="flex items-center justify-between gap-2 mb-2">
//                   <Badge variant="secondary">{event.theme}</Badge>
//                   <Badge variant="outline">{event.status}</Badge>
//                 </div>
//                 <CardTitle className="text-xl">{event.title}</CardTitle>
//                 <CardDescription>{event.location}</CardDescription>
//               </CardHeader>
//               <CardContent className="flex-1 space-y-1.5 text-sm text-muted-foreground">
//                 <div>
//                   <span className="font-medium text-foreground">Date:</span>{" "}
//                   {event.date}
//                 </div>
//                 <div>
//                   <span className="font-medium text-foreground">Capacity:</span>{" "}
//                   {event.booths}
//                 </div>
//               </CardContent>
//               <CardFooter className="gap-2">
//                 <Button className="flex-1">Register</Button>
//                 <Button variant="outline" className="flex-1">
//                   Details
//                 </Button>
//               </CardFooter>
//             </Card>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Events;