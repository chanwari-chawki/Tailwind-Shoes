
export function Select({title, options}) {
  return (
    <div>
      <select>
      <option value="" disab>
        {title}
      </option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

