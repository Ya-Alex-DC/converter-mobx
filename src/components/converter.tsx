import classes from 'classnames'
import { observer } from "mobx-react-lite";
import { converterStore as store } from "../store/converterStore";

const defaultCurrencies = ['RUB', 'USD', 'EUR', 'BYN']

interface ConverterProps {
	currency: {
		from: string;
		to: string;
	};
	price: {
		from: number;
		to: number;
	};
	onChangeCurrency: (v: Partial<{ from: string; to: string }>) => void;
	onChangeFrom: (v: number) => void;
	onChangeTo: (v: number) => void;
}

export const Converter = observer(({ currency, price, onChangeCurrency, onChangeFrom, onChangeTo }: ConverterProps) => {

	const left = price.from === 0 ? "" : String(price.from);
	const right = price.to === 0 ? "" : String(price.to);

	return (
		<div className="converter_block">
			<h1>КОНВЕРТЕР</h1>
			<div className="block_1">
				<div className="block_2">
					<ul className="converter_list">
						{
							defaultCurrencies.map((cur) => (
								<li
									key={cur}
									className={classes('list_elem1', {
										active: currency.from === cur
									})}

									onClick={() => onChangeCurrency({ from: cur })}>
									{cur}</li>
							))
						}
					</ul>
					<input className={classes("converter_input", {
						active_input: store.active === "from",
					})}
						onChange={(e) => {
							const raw = e.target.value;
							const parsed = raw === "" ? 0 : Number(raw);
							onChangeFrom(parsed);
						}}
						type="number"
						value={left}
						placeholder="0"></input>
				</div>

				<div className="block_2">
					<ul className="converter_list">
						{
							defaultCurrencies.map((cur) => (
								<li className={classes('list_elem1', {
									active: currency.to === cur
								})}
									onClick={() => onChangeCurrency({ to: cur })}
									key={cur}>
									{cur}
								</li>
							))
						}
					</ul>
					<input className={classes("converter_input", {
						active_input: store.active === "to",
					})}
						onChange={(e) => {
							const raw = e.target.value;
							const parsed = raw === "" ? 0 : Number(raw);
							onChangeTo(parsed);
						}}
						type="number"
						value={right}
						placeholder="0"></input>
				</div>
			</div>

		</div>
	)
})