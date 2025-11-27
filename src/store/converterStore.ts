import { makeAutoObservable } from "mobx";
import { ValuteM } from "../type";

export type Dir = "from" | "to";

class ConverterStore {
	currency = {
		from: "RUB",
		to: "USD",
	};

	price = {
		from: 0,
		to: 0,
	};

	active: Dir = "from";

	valute: ValuteM[] = [];

	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	setValute(list: ValuteM[]) {
		this.valute = list;
	}

	getRate(code: string) {
		if (code === "RUB") return 1;
		const found = this.valute.find((v) => v.CharCode === code);
		return found ? found.Value : 1;
	}

	get converted() {
		const fromRate = this.getRate(this.currency.from);
		const toRate = this.getRate(this.currency.to);

		if (this.active === "from") {
			return Number(((this.price.from * fromRate) / toRate).toFixed(2));
		}
		return Number(((this.price.to * toRate) / fromRate).toFixed(2));
	}

	update(
		part: Partial<typeof this.currency> | Partial<typeof this.price>,
		type: "currency" | "price",
		dir?: Dir) {
		if (type === "currency") {
			Object.assign(this.currency, part);

			if (this.active === "from") {
				this.price.to = this.converted;
			} else {
				this.price.from = this.converted;
			}
			return;
		}

		if (type === "price") {
			if (dir) this.active = dir;

			Object.assign(this.price, part);

			if (this.active === "from") {
				this.price.to = this.converted;
			} else {
				this.price.from = this.converted;
			}
		}
	}
}

export const converterStore = new ConverterStore();
