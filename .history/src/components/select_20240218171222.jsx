
export function Select({title, options}) {
  return (
    <div>
      <select defau>
      <option value="" disabled hidden>
        {title}
      </option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

