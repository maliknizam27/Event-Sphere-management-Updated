
// import { Button } from "@/components/ui/button"
// import {
//     Field,
//     FieldDescription,
//     FieldGroup,
//     FieldLabel,
//     FieldLegend,
//     FieldSeparator,
//     FieldSet,
// } from "@/components/ui/field"
// import { Input } from "@/components/ui/input"

// const RegisterAttendee = () => {

//     const handleSubmit = (e) => {
//         e.preventDefault()

//     }

//     return (
//         <>
//             <div className="w-full max-w-md mx-auto py-30">

//                 <form onSubmit={handleSubmit}>

//                     <FieldGroup>

//                         <FieldSet>

//                             <FieldLegend className="text-xl font-bold">
//                                 Register as Attendee
//                             </FieldLegend>

//                             <FieldDescription>
//                                 Create your account to explore and register for upcoming expos.
//                             </FieldDescription>

//                             <FieldGroup>

//                                 {/* Full Name */}
//                                 <Field>
//                                     <FieldLabel htmlFor="name">
//                                         Full Name
//                                     </FieldLabel>

//                                     <Input
//                                         id="name"
//                                         name="name"
//                                         placeholder="Enter your full name"
//                                         required
//                                     />
//                                 </Field>

//                                 {/* Email */}
//                                 <Field>
//                                     <FieldLabel htmlFor="email">
//                                         Email Address
//                                     </FieldLabel>

//                                     <Input
//                                         id="email"
//                                         name="email"
//                                         type="email"
//                                         placeholder="example@gmail.com"
//                                         required
//                                     />
//                                 </Field>

//                                 {/* Password */}
//                                 <Field>
//                                     <FieldLabel htmlFor="password">
//                                         Password
//                                     </FieldLabel>

//                                     <Input
//                                         id="password"
//                                         name="password"
//                                         type="password"
//                                         placeholder="Create your password"
//                                         required
//                                     />
//                                 </Field>

//                                 {/* Confirm Password */}
//                                 <Field>
//                                     <FieldLabel htmlFor="confirmPassword">
//                                         Confirm Password
//                                     </FieldLabel>

//                                     <Input
//                                         id="confirmPassword"
//                                         name="confirmPassword"
//                                         type="password"
//                                         placeholder="Confirm your password"
//                                         required
//                                     />
//                                 </Field>

//                             </FieldGroup>

//                         </FieldSet>

//                         <FieldSeparator />

//                         <Field orientation="horizontal" className="justify-end">

//                             <Button type="reset" variant="outline">
//                                 Cancel
//                             </Button>

//                             <Button type="submit">
//                                 Register
//                             </Button>

//                         </Field>

//                     </FieldGroup>

//                 </form>

//             </div>
//         </>
//     )
// }

// export default RegisterAttendee

import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { label: "Expos Hosted", value: "50+" },
  { label: "Verified Exhibitors", value: "1,200+" },
  { label: "Registered Attendees", value: "25,000+" },
  { label: "Partner Cities", value: "12" },
];

const features = [
  {
    title: "For Organizers",
    tag: "Manage Expos",
    description:
      "Create expos, allocate booths on interactive floor plans, build schedules, and track real-time analytics from one dashboard.",
  },
  {
    title: "For Exhibitors",
    tag: "Reserve Booths",
    description:
      "Apply online, reserve preferred booths, upload company profiles and catalogs, and connect with organizers and neighboring brands.",
  },
  {
    title: "For Attendees",
    tag: "Explore Events",
    description:
      "Discover upcoming expos, search exhibitors by category, bookmark sessions, and get real-time schedule updates.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-zinc-50 dark:bg-[#191919]">
      <div className="container mx-auto px-3 md:px-6 space-y-14">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-[#ecebe4]">
            Why Choose EventSphere?
          </h2>
          <p className="text-zinc-600 dark:text-[#9e9d96]">
            Traditional expos rely on manual registrations and scattered
            communication. EventSphere brings organizers, exhibitors, and
            attendees together in one seamless platform.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item) => (
            <Card
              key={item.label}
              className="py-0 text-center bg-gradient-to-b from-white to-zinc-100 dark:from-[#262625] dark:to-[#1d1d1c] border-zinc-300 dark:border-[#343432] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-400 dark:hover:border-zinc-500"
            >
              <CardContent className="py-7 flex flex-col items-center justify-center">
                <div className="text-3xl font-bold text-zinc-900 dark:text-white">
                  {item.value}
                </div>
                <p className="text-sm text-zinc-600 dark:text-[#9e9d96] mt-1">
                  {item.label}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative min-h-[230px] p-8 rounded-xl border border-zinc-300 dark:border-[#323230] bg-gradient-to-br from-white to-zinc-100 dark:from-[#252524] dark:to-[#1c1c1b] flex flex-col items-center justify-center text-center overflow-hidden shadow-sm transition-all duration-500 hover:rounded-none hover:scale-[1.03] hover:shadow-lg"
            >
              <div className="pointer-events-none absolute inset-0 border border-zinc-600 dark:border-zinc-300 opacity-0 rotate-6 transition-all duration-500 group-hover:inset-3.5 group-hover:opacity-100 group-hover:rotate-0" />

              <div className="relative z-10 w-full">
                <h3 className="text-xl font-bold text-zinc-900 dark:text-[#ecebe4]">
                  {feature.title}
                </h3>

                <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,margin] duration-500 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-3">
                  <p className="min-h-0 overflow-hidden text-sm text-zinc-600 dark:text-[#9e9d96] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-2 bg-zinc-100 dark:bg-[#1c1c1b] text-[9px] font-semibold uppercase tracking-[6px] text-zinc-700 dark:text-zinc-300 opacity-0 whitespace-nowrap transition-all duration-500 group-hover:opacity-100 group-hover:tracking-[3px]">
                {feature.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;