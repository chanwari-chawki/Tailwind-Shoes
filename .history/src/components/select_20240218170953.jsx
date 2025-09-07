
export function Select({title, options}) {
  return (
    <div>
      <select>
      <
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

