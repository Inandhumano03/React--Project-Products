interface AddressInputProps {

    value: string | null;

    onChange: (
        value: string,
    ) => void;

}

const AddressInput = ({

    value,

    onChange,

}: AddressInputProps) => {

    return (

        <div className="space-y-2">

            <label
                className="
                    text-sm
                    font-medium
                    text-zinc-300
                "
            >
                Address
            </label>

            <textarea

                rows={5}

                value={value ?? ""}

                onChange={(e) =>
                    onChange(e.target.value)
                }

                className="
                    w-full
                    resize-none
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

export default AddressInput;