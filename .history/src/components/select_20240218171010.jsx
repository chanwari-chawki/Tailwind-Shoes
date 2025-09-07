
export function Select({title, options}) {
  return (
    <div>
      <select>
      <option>
        {titl}
      </option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

