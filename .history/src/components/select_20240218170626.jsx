
export function Select({title, options}) {
  return (
    <div>
      <select>
        <options value="" disab>
          {title}
        </options>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

