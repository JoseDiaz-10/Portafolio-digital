import { Nav } from "./components/organisms/Nav";
import { Hero } from "./components/organisms/Hero";
import { Projects } from "./components/organisms/Projects";
import { Experience } from "./components/organisms/Experience";
import { Capabilities } from "./components/organisms/Capabilities";
import { Contact } from "./components/organisms/Contact";
import { Footer } from "./components/organisms/Footer";

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <Projects />
        <Experience />
        <Capabilities />
      </main>
      <Contact />
      <Footer />
    </>
  );
}

export default App;
