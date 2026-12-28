const start = document.getElementById("start");
const stop = document.getElementById("stop");
const message = document.getElementById("alert");
let recorder;

start.addEventListener("click", async () => {
	let stream;
	try {
		stream = await navigator.mediaDevices.getDisplayMedia({ audio: true, video: true });
	} catch (error) {
		message.textContent = "Recording didn't start. Your browser may not support it, or sharing was cancelled.";
		return;
	}

	const chunks = [];
	recorder = new MediaRecorder(stream);
	recorder.ondataavailable = e => chunks.push(e.data);
	recorder.onstop = () => {
		stream.getTracks().forEach(track => track.stop()); // turns off screen sharing
		start.disabled = false;
		stop.disabled = true;
		message.textContent = "Stopped recording";
		save(new Blob(chunks, { type: "video/webm" }));
	};
	recorder.start(200); // collect the video every 200ms

	start.disabled = true;
	stop.disabled = false;
	message.textContent = "Recording";
});

stop.addEventListener("click", () => recorder.stop());

function save(video) {
	const link = document.createElement("a");
	link.href = URL.createObjectURL(video);
	link.download = (prompt("Name this recording", "recording") || "recording") + ".webm";
	link.click();
	setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}
