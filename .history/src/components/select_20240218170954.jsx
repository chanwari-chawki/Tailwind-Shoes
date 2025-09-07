
export function Select({title, options}) {
  return (
    <div>
      <select>
      <opt
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

