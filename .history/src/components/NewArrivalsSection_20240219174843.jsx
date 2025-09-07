import {Card} from "./Card"

export function NewArrivalsSection({items}) {
  return (
    <div className="flex-center mt-20">
     <div className="bg-[url('./assets/lines.png')] bg-center text-4xl font-extrabold">NEW ARRIVALS
     </div>
     {/* <div className="mt-10 grid grid-cols-1 gap-y-24 md:grid-cols-2 lg:grid-cols-3"> */}
      {items.map((item) => (
      <Card key={item.id} item={item}/>
      ))}
     </div>
    </div>
  )
}
