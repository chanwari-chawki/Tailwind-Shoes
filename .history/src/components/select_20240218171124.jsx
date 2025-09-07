
export function Select({title, options}) {
  return (
    <div>
      <select>
      <option value="" disa>
        {title}
      </option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

