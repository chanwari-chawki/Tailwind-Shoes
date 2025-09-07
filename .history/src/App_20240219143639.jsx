import Card from "./components/Card";
import { Nav } from "./components/Nav";
import { ShoeDetail } from "./components/ShoeDetail";
SHOES_LIST

export function App() {
  return (
    <div className="animate-fadeIn p-10 xl:px-24">
      {/* <Nav/>
      <ShoeDetail /> */}
      <Card/>
    </div>
  )
}