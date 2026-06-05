import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StorySection from "./components/StorySection";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
// import { storySections } from "./data/content";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <Hero />

        <section className="story-stack section">
          <div className="container">
            <StorySection
              align="left"
              title={
                <>
                  Tomorrow should
                  <br />
                  be better than <span className="hl-green">today</span>
                </>
              }
              description="We are a team of strategists, designers, communicators, researchers. Together, we believe that progress only happens when you refuse to play things safe."
              image="/images/hero-main.jpg"
              shape="diamond"
              reverse={false}
            />

            <StorySection
              align="right"
              title={
                <>
                  See how we can
                  <br />
                  help you <span className="hl-green">progress</span>
                </>
              }
              description="We add a layer of fearless insights and action that allows change makers to accelerate their progress in areas such as brand, design, digital, comms and social research."
              image="/images/team-6.jpg"
              shape="triangle"
              reverse={true}
            />
          </div>
        </section>

        <Services />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}