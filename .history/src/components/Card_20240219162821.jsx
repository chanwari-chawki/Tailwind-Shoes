
function Card({item}) {
  return (
    <div className={`${item.className}`}>
      <div>
     <div>{item.title}</div>
     <div>SHOP NOW +</div>
     </div>
     <img src={item} />
    </div>
  )
}

export default Card