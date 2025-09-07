
export function Select({title, options}) {
  return (
    <div>
      <select defaultValue={""} className="w-24 appearance-none border border-gray-300 ">
      <option value="" disabled hidden>
        {title}
      </option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </div>
  )
}

