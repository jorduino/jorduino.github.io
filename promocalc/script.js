const get = id => document.getElementById(id);
const number = id => Math.max(0, parseFloat(get(id).value.replace(/[^0-9.]/g, "")) || 0);
const money = x => (x < 0 ? "-$" : "$") + Math.abs(x).toFixed(2);

function calc() {
	const price = number("price");
	const months = number("months");
	const promo = Math.min(number("promo"), price); // a deal can't pay more than the phone costs
	const upfront = Math.min(number("upfront"), promo);

	get("leave").max = months;
	const leave = number("leave");

	const payment = price / months;
	const credit = (promo - upfront) / months;

	get("payment").textContent = money(payment);
	get("credit").textContent = money(-credit);
	get("monthly").textContent = money(payment - credit);
	get("stay").textContent = money(price - promo);

	get("leaveText").textContent = leave + (leave == 1 ? " month" : " months");
	get("owe").textContent = money(price - payment * leave);
	get("total").textContent = money(price - upfront - credit * leave);
}

document.addEventListener("input", calc);
calc();
