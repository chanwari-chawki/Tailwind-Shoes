
function Card({item}) {
  return (
    <div className={`${item.className} transition hover:scale`}>
      <div>
     <div>{item.title}</div>
     <div>SHOP NOW +</div>
     </div>
     <img src={item.src} />
    </div>
  )
}

export default Card