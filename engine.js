function renderEngine(type, canvas) {

    let ctx = canvas.getContext("2d");

    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // GEOMETRY
    if (type === "geometry") {
        ctx.strokeStyle = "#00f5ff";

        for (let i = 0; i < 30; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 25, 0);
            ctx.lineTo(i * 25, canvas.height);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(0, i * 25);
            ctx.lineTo(canvas.width, i * 25);
            ctx.stroke();
        }
    }

    // GEOLOGY
    else if (type === "geology") {
        let layers = ["#1e3a8a", "#065f46", "#92400e", "#7c2d12"];

        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = layers[i % layers.length];
            ctx.fillRect(0, i * 60, canvas.width, 60);
        }
    }

    // BLOCK MODEL
    else if (type === "blockmodel") {
        ctx.fillStyle = "#a855f7";

        for (let x = 0; x < 10; x++) {
            for (let y = 0; y < 8; y++) {
                ctx.fillRect(x * 45, y * 45, 35, 35);
            }
        }
    }

    // PIT DESIGN
    else if (type === "engineering") {
        ctx.strokeStyle = "#f97316";
        ctx.beginPath();
        ctx.moveTo(100, 80);
        ctx.lineTo(250, 220);
        ctx.lineTo(450, 220);
        ctx.lineTo(600, 80);
        ctx.stroke();
    }

    // SIMULATION
    else if (type === "simulation") {
        for (let i = 0; i < 100; i++) {
            ctx.fillStyle = "#22c55e";
            ctx.beginPath();
            ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // ECONOMICS
    else if (type === "economics") {
        ctx.strokeStyle = "#38bdf8";
        ctx.beginPath();
        ctx.moveTo(50, 250);
        ctx.lineTo(150, 180);
        ctx.lineTo(250, 210);
        ctx.lineTo(350, 130);
        ctx.lineTo(450, 160);
        ctx.stroke();
    }
}