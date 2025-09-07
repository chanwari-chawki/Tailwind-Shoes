
import { Nav } from "./components/Nav";
import { NewArrivalsSection } from "./components/NewArrivalsSection";

import { ShoeDetail } from "./components/ShoeDetail";



export function App() {
  return (
    <div className="animate-fadeIn p-10 xl:px-24">
      <Nav/>
      <ShoeDetail />
      <NewArrivalsSection items={SHOES_LIST}/>
    </div>
  )
}