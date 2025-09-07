import { Nav } from "./components/Nav";
import { ShoeDetail } from "./components/ShoeDetail";
export function App() {
  return (
    <div className="animate-fade p-10 xl:px-24">
      <Nav/>
      <ShoeDetail />
    </div>
  )
}