
function Card({item}) {
  return (
    <div className={`${item.className}`}>
      <div>
     <div>{item.title}</div>
     <div>SHOP NOW +</div>
     </div>
     <div>{item.src}</div>
    </div>
  )
}

export default Card