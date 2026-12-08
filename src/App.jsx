import Header from './components/Header/Header';
import NewsTicker from './components/NewsTicker/NewsTicker';
import Intro from './components/Intro/Intro';
import ProgrammeOffered from './components/Programme/ProgrammeOffered';
import DepartmentTabs from './components/Department/DepartmentTabs';
import ResearchTabs from './components/Research/ResearchTabs';
import VisionMission from './components/VisionMission/VisionMission';
import Accordion from './components/Accordion/Accordion';
import Insights from './components/Insights/Insights';
import EventsList from './components/Events/EventsList';
import Alumni from './components/Alumni/Alumni';
import DeanContact from './components/Footer/DeanContact';
import Footer from './components/Footer/Footer';
import FloatingWidgets from './components/Floating/FloatingWidgets';
import ReviewBanner from './components/common/ReviewBanner';

import { programmeDetails } from './data/academic';
import { laboratories } from './data/facilities';
import { frontierLectures, professionalActivities, semesterAbroad } from './data/events';
import { certificationCourses, placement, curriculum, journal } from './data/placements';

/** Second accordion group — same order as the official page. */
const activities = [
  { id: 'laboratories', title: 'Laboratories', source: 'C', open: true, blocks: laboratories },
  { id: 'events', title: 'Events', source: 'C', content: <EventsList /> },
  { id: 'frontier-lectures', title: 'Frontier Lecture Series', source: 'C', blocks: frontierLectures },
  { id: 'professional-activities', title: 'Professional Activities', source: 'C', blocks: professionalActivities },
  { id: 'certification-courses', title: 'Certification Courses', source: 'C', blocks: certificationCourses },
  { id: 'semester-abroad', title: 'Semester Abroad Programmes', source: 'C', blocks: semesterAbroad },
  { id: 'placement', title: 'Placement', source: 'C', blocks: placement },
  { id: 'curriculum', title: 'Curriculum', source: 'E', blocks: curriculum },
  { id: 'journal', title: 'Department International Journal', source: 'C', blocks: journal },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <NewsTicker />
      <ReviewBanner />
      <main id="main-content" className="main-container container">
        <Intro />
        <ProgrammeOffered />
        <DepartmentTabs />
        <ResearchTabs />
        <VisionMission />
        <section className="program-details" aria-label="Programme details">
          <Accordion items={programmeDetails} />
        </section>
        <Insights />
        <section className="activities" aria-label="Laboratories and activities">
          <Accordion items={activities} />
        </section>
        <Alumni />
        <DeanContact />
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}
