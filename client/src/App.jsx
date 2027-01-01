// import React from 'react'
// import { Route, Routes } from 'react-router-dom'
// import Preloader from './components/Preloader.jsx'
// import ThemeSwitcher from './components/ThemeSwitcher'
// import AppLayout from './layout/AppLayout'
// import DashboardLayout from './layout/DashboardLayout'
// import LandingScreen from './app/pages/LandingScreen'
// import Home from './app/pages/portal/Home'
// import About from './app/pages/About'
// import RegisterExhibitor from './app/pages/RegisterExhibitor'
// import RegisterAttendee from './app/pages/RegisterAttendee'
// import Login from './app/pages/Login'
// import Contact from './app/pages/Contact'

// import ExpoManagement from './app/pages/portal/ExpoManagement'
// import FloorPlan from './app/pages/portal/FloorPlan'
// import BoothManagement from './app/pages/portal/BoothManagement'
// import Exhibitors from './app/pages/portal/Exhibitors'
// import Applications from './app/pages/portal/Applications'
// import ScheduleBuilder from './app/pages/portal/ScheduleBuilder'
// import Attendees from './app/pages/portal/Attendees'
// import AnalyticsReports from './app/pages/portal/AnalyticsReports'
// import Feedback from './app/pages/portal/Feedback'
// import Documentation from './app/pages/portal/Documentation'
// import AdminSettings from './app/pages/portal/AdminSettings'

// import BoothSelection from './app/pages/portal/exibitor/BoothSelection'
// import Communication from './app/pages/portal/exibitor/Communication'
// import CompanyDocuments from './app/pages/portal/exibitor/CompanyDocuments'
// import CompanyProfile from './app/pages/portal/exibitor/CompanyProfile'
// import ExhibitorSettings from './app/pages/portal/exibitor/ExhibitorSettings'
// import ExpoApplications from './app/pages/portal/exibitor/ExpoApplications'
// import ExhibitorFloorPlan from './app/pages/portal/exibitor/FloorPlan'

// const App = () => {
//   return (
//     <>
//       <Preloader />
//       <ThemeSwitcher />
//       <Routes>
//         <Route path='/' element={<AppLayout />}>
//           <Route index element={<LandingScreen />} />
//           <Route path='about' element={<About />} />
//           <Route path='contact' element={<Contact />} />
//           <Route path='registerExhibitor' element={<RegisterExhibitor />} />
//           <Route path='registerAttendee' element={<RegisterAttendee />} />
//           <Route path='login' element={<Login />} />
//         </Route>

//         <Route path='/portal' element={<DashboardLayout />}>
//           <Route index element={<Home />} />
//           <Route path='expos' element={<ExpoManagement />} />
//           <Route path='floor-plan' element={<FloorPlan />} />
//           <Route path='booths' element={<BoothManagement />} />
//           <Route path='exhibitors' element={<Exhibitors />} />
//           <Route path='applications' element={<Applications />} />
//           <Route path='schedule' element={<ScheduleBuilder />} />
//           <Route path='attendees' element={<Attendees />} />
//           <Route path='analytics' element={<AnalyticsReports />} />
//           <Route path='feedback' element={<Feedback />} />
//           <Route path='documentation' element={<Documentation />} />
//           <Route path='settings' element={<AdminSettings />} />

//           <Route path='exhibitor'>
//             <Route index element={<CompanyProfile />} />
//             <Route path='profile' element={<CompanyProfile />} />
//             <Route path='applications' element={<ExpoApplications />} />
//             <Route path='booth-selection' element={<BoothSelection />} />
//             <Route path='floor-plan' element={<ExhibitorFloorPlan />} />
//             <Route path='communication' element={<Communication />} />
//             <Route path='documents' element={<CompanyDocuments />} />
//             <Route path='settings' element={<ExhibitorSettings />} />
//           </Route>
//         </Route>
//       </Routes>
//     </>
//   )
// }

// export default App






import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
 import Preloader from './components/Preloader.jsx'
import ThemeSwitcher from './components/ThemeSwitcher'
import AppLayout from './layout/AppLayout'
import DashboardLayout from './layout/DashboardLayout'
import LandingScreen from './app/pages/LandingScreen'
import Home from './app/pages/portal/Home'
import About from './app/pages/About'
import RegisterExhibitor from './app/pages/RegisterExhibitor'
import RegisterAttendee from './app/pages/RegisterAttendee'
import Login from './app/pages/Login'
import Contact from './app/pages/Contact'

import ExpoManagement from './app/pages/portal/ExpoManagement'
import FloorPlan from './app/pages/portal/FloorPlan'
import BoothManagement from './app/pages/portal/BoothManagement'
import Exhibitors from './app/pages/portal/Exhibitors'
import Applications from './app/pages/portal/Applications'
import ScheduleBuilder from './app/pages/portal/ScheduleBuilder'
import Attendees from './app/pages/portal/Attendees'
import AnalyticsReports from './app/pages/portal/AnalyticsReports'
import Feedback from './app/pages/portal/Feedback'
import Documentation from './app/pages/portal/Documentation'
import AdminSettings from './app/pages/portal/AdminSettings'

import BoothSelection from './app/pages/portal/exibitor/BoothSelection'
import Communication from './app/pages/portal/exibitor/Communication'
import CompanyDocuments from './app/pages/portal/exibitor/CompanyDocuments'
import CompanyProfile from './app/pages/portal/exibitor/CompanyProfile'
import ExhibitorSettings from './app/pages/portal/exibitor/ExhibitorSettings'
import ExpoApplications from './app/pages/portal/exibitor/ExpoApplications'
import ExhibitorFloorPlan from './app/pages/portal/exibitor/FloorPlan'

const App = () => {
  return (
    <>
      <Preloader />
      <ThemeSwitcher />
      <Routes>
        <Route path='/' element={<AppLayout />}>
          <Route index element={<LandingScreen />} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
          <Route path='registerExhibitor' element={<RegisterExhibitor />} />
          <Route path='registerAttendee' element={<RegisterAttendee />} />
          <Route path='register' element={<Navigate to='/registerExhibitor' replace />} />
          <Route path='expos' element={<Navigate to='/portal/expos' replace />} />
          <Route path='login' element={<Login />} />
          <Route path='*' element={<Navigate to='/' replace />} />
        </Route>

        <Route path='/portal' element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path='expos' element={<ExpoManagement />} />
          <Route path='floor-plan' element={<FloorPlan />} />
          <Route path='booths' element={<BoothManagement />} />
          <Route path='exhibitors' element={<Exhibitors />} />
          <Route path='applications' element={<Applications />} />
          <Route path='schedule' element={<ScheduleBuilder />} />
          <Route path='attendees' element={<Attendees />} />
          <Route path='analytics' element={<AnalyticsReports />} />
          <Route path='feedback' element={<Feedback />} />
          <Route path='documentation' element={<Documentation />} />
          <Route path='settings' element={<AdminSettings />} />

          <Route path='exhibitor'>
            <Route index element={<CompanyProfile />} />
            <Route path='profile' element={<CompanyProfile />} />
            <Route path='applications' element={<ExpoApplications />} />
            <Route path='booth-selection' element={<BoothSelection />} />
            <Route path='floor-plan' element={<ExhibitorFloorPlan />} />
            <Route path='communication' element={<Communication />} />
            <Route path='documents' element={<CompanyDocuments />} />
            <Route path='settings' element={<ExhibitorSettings />} />
          </Route>
        </Route>
      </Routes>
    </>
  )
}

export default App
