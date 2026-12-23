import { useState } from "react";
import { useScrollDirection } from "./hooks/useScrollDirection";
import { Header } from "./components/Header";
import { Terminal } from "./components/Terminal";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Trajectory } from "./components/Trajectory";
import { Skills } from "./components/Skills";
import { Certifications } from "./components/Certifications";
import { Projects } from "./components/Projects";
import { Talks } from "./components/Talks";
import { Presentation } from "./components/Presentation";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";
import { ChatWidget } from "./components/ChatWidget";

export default function App() {
  const { hidden, showBackToTop } = useScrollDirection();
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <>
      <Header
        hidden={terminalOpen ? false : hidden}
        terminalOpen={terminalOpen}
        onToggleTerminal={() => setTerminalOpen((open) => !open)}
      />
      <div inert={terminalOpen}>
        <main>
          <Hero />
          <About />
          <Trajectory />
          <Skills />
          <Certifications />
          <Projects />
          <Talks />
          <Presentation />
          <Contact />
        </main>
        <Footer />
        <ChatWidget visible={!terminalOpen} />
        <BackToTop visible={!terminalOpen && showBackToTop} />
      </div>
      {terminalOpen && <Terminal onExit={() => setTerminalOpen(false)} />}
    </>
  );
}
