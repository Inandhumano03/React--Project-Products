interface DateInputProps {

    label: string;

    value: string | null;

    onChange: (
        value: string,
    ) => void;

}

const DateInput = ({

    label,

    value,

    onChange,

}: DateInputProps) => {

    return (

        <div className="space-y-2">

            <label
                className="
                    text-sm
                    font-medium
                    text-zinc-300
                "
            >
                {label}
            </label>

            <input

                type="date"

                value={value ?? ""}

                onChange={(e) =>
                    onChange(e.target.value)
                }

                className="
                    w-full
                    rounded-xl
                    border
                    border-white/10
                    bg-[#191614]
                    px-4
                    py-3
                    text-white
                    outline-none
                    transition
                    focus:border-amber-500
                    focus:ring-2
                    focus:ring-amber-500/30
                "
            />

        </div>

    );

};

export default DateInput;