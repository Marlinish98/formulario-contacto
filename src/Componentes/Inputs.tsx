import type { Inputsprox } from "../Interface/Inputsprox";

const Inputs: React.FC<Inputsprox & { multiline?: boolean }> = ({
    label,
    value,
    placeholder,
    className,
    onChange,
    multiline = false
}) => {
    return (
        <div className="flex flex-col">
            {label && <label className="mb-1">{label}</label>}

            {multiline ? (
                <textarea
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => onChange(e.target.value)}
                    className={`text-md font-light text-justify ${className}`}
                />
            ) : (
                <input
                    type="text"
                    value={value}
                    placeholder={placeholder}
                    onChange={(e) => onChange(e.target.value)}
                    className={`text-md font-light text-justify ${className}`}
                />
            )}
        </div>
    );
};

export default Inputs;