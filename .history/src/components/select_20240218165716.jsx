
export function Select({title, options}) {
  return (
    <div>
      <select>
        {options.map((option) => <option></option>)}
      </select>
    </div>
  )
}

