import { makeAutoObservable, runInAction } from 'mobx';
import { ValuteM } from '../type';

class ConverterStore {
	valute: ValuteM[] = [];
	value: number = 0;
	selectedValute: ValuteM | null = null;
	total: string = '';

	constructor() {
		makeAutoObservable(this);
	}

	async getValute() {
		try {
			const res = await fetch("https://www.cbr-xml-daily.ru/daily_json.js")
			const json = await res.json()
			const valArr = Object.values(json.Valute) as ValuteM[];
			runInAction(() => {
				this.valute = valArr
			})
		}
		catch (err) {
			console.warn(err);
			alert("Ошибка");
		}
	}

	setSelectedValute(val: ValuteM) {
		this.selectedValute = val;
		this.calculate();
	}

	setValue(v: number) {
		this.value = v;
		this.calculate();
	}

	calculate() {
		if (!this.selectedValute) {
			this.total = "";
			return;
		}

		const result = this.value * this.selectedValute.Value;
		this.total = new Intl.NumberFormat("ru-RU", {
			style: "currency",
			currency: "RUB",
			maximumFractionDigits: 2,
		}).format(result);
	}
}

export const currencyStore = new ConverterStore()