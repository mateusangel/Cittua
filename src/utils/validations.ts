export const cnpjValidation = (value: any) => {
	value = value.replace(/[^\d]+/g,'');

	if (value.length < 14 || value.length > 14) {
		return true;
	}

	if (
		value === '00000000000000' || value === '11111111111111' || value === '22222222222222' ||
		value === '33333333333333' || value === '44444444444444' || value === '55555555555555' ||
		value === '66666666666666' || value === '77777777777777' || value === '88888888888888' ||
		value === '99999999999999'
	) {
		return true;
	}

	let size = value.length - 2;
	let numbers = value.substring(0,size);
	const digits = value.substring(size);

	let sum = 0;

	let factor = size - 7;

	for (let i = size; i >= 1; i--) {
		sum += numbers.charAt(size - i) * factor--;
		if (factor < 2) {
			factor = 9;
		}
	}

	let result = sum % 11 < 2 ? 0 : 11 - sum % 11;

	if (result != digits.charAt(0)) {
		return true
	}

	size = size + 1;
	numbers = value.substring(0,size);
	sum = 0;
	factor = size - 7;
	for (let i = size; i>= 1; i--) {
		sum += numbers.charAt(size - i) * factor--;
		if (factor < 2) {
			factor = 9;
		}
	}

	result = sum % 11 < 2 ? 0 : 11 - sum % 11;

	if (result != digits.charAt(1)) {
		return true
	}

	return false

}