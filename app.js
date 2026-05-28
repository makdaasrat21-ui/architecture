function loadModule(name) {

    document.getElementById("viewportTitle").innerText =
        "NGMEP Module: " + name.toUpperCase();

    let canvas = document.getElementById("engineCanvas");

    renderEngine(name, canvas);

}

function runAI() {

    let input = document.getElementById("aiInput").value;
    let output = document.getElementById("aiOutput");

    runAICommand(input, loadModule, output);

}