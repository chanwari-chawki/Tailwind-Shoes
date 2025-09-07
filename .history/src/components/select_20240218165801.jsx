
export function Select({title, options}) {
  return (
    <div>
      <select>
        {options.map((option) => <option key={opt}></option>)}
      </select>
    </div>
  )
}

