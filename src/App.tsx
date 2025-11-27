import { List } from './components/List';
import { ListConverter } from './components/listConverter';
import { Converter } from './components/converter';
import { useEffect } from "react";
import './App.css';
import { currencyStore } from './store/currencyStore';
import { converterStore } from "./store/converterStore";
import { observer } from 'mobx-react-lite';

const App = observer(() => {

	useEffect(() => {
		currencyStore.getValute().then(() => {
			converterStore.setValute(currencyStore.valute);
		});
	}, []);

	return (
		<div className="App">
			<div className='block_main'>
				<List
					valute={currencyStore.valute}
					selectedValute={currencyStore.selectedValute}
					setSelectedValute={(v) => currencyStore.setSelectedValute(v)} />

				<ListConverter
					selectedValute={currencyStore.selectedValute}
					onChangeValue={(v) => currencyStore.setValue(v)}
					value={currencyStore.value}
					total={currencyStore.total} />
			</div>
			<Converter
				currency={converterStore.currency}
				price={converterStore.price}
				onChangeCurrency={(v) => converterStore.update(v, "currency")}
				onChangeFrom={(v) => converterStore.update({ from: v }, "price", "from")}
				onChangeTo={(v) => converterStore.update({ to: v }, "price", "to")}
			/>
		</div>
	);
})

export default App;
