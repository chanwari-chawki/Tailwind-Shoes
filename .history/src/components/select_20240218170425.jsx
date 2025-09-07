
export function Select({title, options}) {
  return (
    <div>
      <select>
        <options ></options>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

