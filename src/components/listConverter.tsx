import { ValuteM } from "../type"

interface ListConverterProps {
	selectedValute: ValuteM | null;
	onChangeValue: (value: number) => void;
	value: number;
	total: string;
}

export const ListConverter = ({
	selectedValute,
	onChangeValue,
	value,
	total }: ListConverterProps) => {
	return (
		<div className="ListConverter_block">
			<h2>{selectedValute ? selectedValute.Name : 'Выберите валюту'}</h2>
			<input
				value={value}
				onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChangeValue(+e.target.value)}
				type="number"
				placeholder="Введите сумму...."></input>
			<p className="total">ИТОГО: {total} </p>
		</div>
	)
}