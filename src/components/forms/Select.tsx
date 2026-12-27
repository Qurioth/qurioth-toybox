const Select = (props: {
  label: string;
  selectList: string[];
  value: string;
  onChangeSelectBox: (selectItem: string) => void;
}) => {
  const { label, selectList, value, onChangeSelectBox } = props;

  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-zinc-600 dark:text-zinc-300">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChangeSelectBox(event.target.value)}
        className="block w-full min-w-40 rounded-lg border border-zinc-300 bg-white py-2 pl-3 pr-9 text-sm text-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-200"
      >
        {selectList.map((selectItem) => (
          <option key={selectItem} value={selectItem}>
            {selectItem}
          </option>
        ))}
      </select>
    </label>
  );
};

export default Select;
