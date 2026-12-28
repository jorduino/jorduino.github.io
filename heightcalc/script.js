const number = input => parseFloat(input.value) || 0;

// Total inches from a feet input and an inches input
const height = (feet, inches) => number(feet) * 12 + number(inches);

// 591 becomes 49 ft 3 in
function format(inches) {
	const sign = inches < 0 ? "-" : "";
	const total = Math.round(Math.abs(inches) * 100) / 100;
	const feet = Math.floor(total / 12);
	return `${sign}${feet} ft ${+(total - feet * 12).toFixed(2)} in`;
}

function calc() {
	const normalRoof = height(normalRoofFeetIn, normalRoofInchIn);
	const normalAux = height(normalAuxFeetIn, normalAuxInchIn);
	const offsetRoof = height(offsetRoofFeetIn, offsetRoofInchIn);
	const offset = offsetRoof - normalRoof;

	normalDiffOut.textContent = format(normalAux - normalRoof);
	offsetOut.textContent = format(offset);
	offsetAuxOut.textContent = format(normalAux + offset);
}

document.addEventListener("input", calc);
calc();
