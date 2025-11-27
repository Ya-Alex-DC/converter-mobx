export interface ValuteM {
	CharCode: string;
	Value: number;
	Name: string;
}

export interface ConverterState {
  currency: {
    from: string;
    to: string;
  };
  price: {
    from: number;
    to: number | string;
  };
}