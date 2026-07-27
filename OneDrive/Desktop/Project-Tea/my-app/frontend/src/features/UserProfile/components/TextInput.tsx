interface TextInputProps {

    label: string;

    value: string;

    placeholder?: string;

    disabled?: boolean;

    onChange: (
        value: string,
    ) => void;

}

const TextInput = ({

    label,

    value,

    placeholder,

    disabled = false,

    onChange,

}: TextInputProps) => {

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

                type="text"

                value={value}

                placeholder={placeholder}

                disabled={disabled}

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
                    disabled:cursor-not-allowed
                    disabled:bg-[#131110]
                    disabled:text-zinc-500
                "
            />

        </div>

    );

};

export default TextInput;