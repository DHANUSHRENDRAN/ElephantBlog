import Asian from "./components/Asian";
import African from "./components/African";
import Mamooth from "./components/Mamooth";
import Header from "./components/Header";
import AddElephant from "./components/AddElephant";



export default function Home() {
  return (
    <main className="snap-y snap-mandatory h-screen overflow-y-scroll scroll-smooth">
      <div className="snap-start"><Header/></div>
      <div className="snap-start"><Asian/></div>
      <div className="snap-start"><African /></div>
      <div className="snap-start"><Mamooth /></div>
      <div className="snap-start"><AddElephant /></div>
      
    </main>
  );
}
