
export function Select({title, options}) {
  return (
    <div>
      <select>
        <options value="">
          {title}
        </options>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

