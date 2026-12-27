const HorizontalCheckBox = (props: {
  label: string;
  checkItemList: string[];
  checkedItemList: string[];
  onChangeCheckBox: (value: string, checked: boolean) => void;
}) => {
  const { label, checkItemList, checkedItemList, onChangeCheckBox } = props;

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-zinc-600 dark:text-zinc-300">
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {checkItemList.map((checkItem) => (
          <label
            key={checkItem}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-800 hover:border-zinc-400 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-200 dark:hover:border-slate-500"
          >
            <input
              type="checkbox"
              checked={checkedItemList.includes(checkItem)}
              className="size-4 rounded border-gray-300 bg-gray-100 text-emerald-700 focus:ring-2 focus:ring-emerald-500 dark:border-gray-500 dark:bg-gray-600"
              onChange={(event) =>
                onChangeCheckBox(checkItem, event.target.checked)
              }
            />
            {checkItem}
          </label>
        ))}
      </div>
    </fieldset>
  );
};

export default HorizontalCheckBox;
