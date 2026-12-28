const number = input => Number(input.value.replace(/[^0-9.-]/g, "")) || 0;
const money = x => (x < 0 ? "-$" : "$") + Math.abs(x).toFixed(2);

function calc() {
	let mrc = number(planIn) + number(eipIn);
	let normal = mrc - number(discountIn);
	let increase = number(currentIn) - normal;
	let otc = number(lateIn) + number(restIn) + number(promoIn) - number(otaIn) + number(intlIn) + number(midcycleIn);

	mrcOut.textContent = money(mrc);
	normalOut.textContent = money(normal);
	increaseOut.textContent = money(increase);
	otcOut.textContent = money(otc);
}

document.addEventListener("input", calc);
calc();
