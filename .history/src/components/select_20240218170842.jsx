
export function Select({title, options}) {
  return (
    <div>
      <select>
        <options value="" disabled hidden>
          {title}
        </options>
        {options.map((optionf) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

