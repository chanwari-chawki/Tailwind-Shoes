
export function Select({title, options}) {
  return (
    <div>
      <select>
      <option value="" d>
        {title}
      </option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

