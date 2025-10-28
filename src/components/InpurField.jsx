export const InputField = ({ label, placeholder, name, value, onChange }) => {
  return (
    <div className="flex flex-col gap-3 w-full">
      <label htmlFor={name} className="text-[#274C5B] font-semibold ml-1.5">
        {label} <sup>*</sup>
      </label>
      <input
        id={name}
        name={name}
        required
        type="text"
        className="w-full bg-white border-none outline-none p-4 shadow text-[#274C5B] rounded-xl"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};