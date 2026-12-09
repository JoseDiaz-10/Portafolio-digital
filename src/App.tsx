import { Hero } from "./components/organisms/Hero";
import { Projects } from "./components/organisms/Projects";
import { Experience } from "./components/organisms/Experience";
import { Capabilities } from "./components/organisms/Capabilities";
import { Contact } from "./components/organisms/Contact";

function App() {
  return (
    <>
      <Hero />
      <main>
        <Projects />
        <Experience />
        <Capabilities />
      </main>
      <Contact />
    </>
  );
}

export default App;
