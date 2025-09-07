
export function Select({title, options}) {
  return (
    <div>
      <select>
      <option value="" disabled >
        {title}
      </option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

