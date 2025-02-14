export interface InputFieldProps {
    label: string;
    type: string;
    id: string;
    name: string;
    placeholder: string;
    value: string | number;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    maxLength?: number;
}

const InputField: React.FC<InputFieldProps> = ({
    label,
    type,
    id,
    name,
    placeholder,
    value,
    onChange,
    required = false,
    maxLength,
}) => {
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-700">
                {label}
            </label>
            <input
                type={type}
                id={id}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                maxLength={maxLength}
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder={placeholder}
            />
        </div>
    );
};

export default InputField;
