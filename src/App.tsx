import Navigation from "./sections/Navigation";
import Hero from "./sections/Hero";
import CuratedWorks from "./sections/CuratedWorks";
import GalleryExperience from "./sections/GalleryExperience";
import ArtistsStyles from "./sections/ArtistsStyles";
import SchoolCourses from "./sections/SchoolCourses";
import ForTourists from "./sections/ForTourists";
import BookingCTA from "./sections/BookingCTA";
import Footer from "./sections/Footer";

function App() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#050505" }}>
      <Navigation />
      <Hero />
      <CuratedWorks />
      <GalleryExperience />
      <ArtistsStyles />
      <SchoolCourses />
      <ForTourists />
      <BookingCTA />
      <Footer />
    </div>
  );
}

export default App;
