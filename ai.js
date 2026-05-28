function runAICommand(input, loadModule, output) {

    input = input.toLowerCase();

    if (input.includes("geometry")) {
        loadModule("geometry");
        output.innerHTML = "AI → Geometry engine executed";
    }

    else if (input.includes("geology")) {
        loadModule("geology");
        output.innerHTML = "AI → Geological model executed";
    }

    else if (input.includes("block")) {
        loadModule("blockmodel");
        output.innerHTML = "AI → Block model executed";
    }

    else if (input.includes("simulate")) {
        loadModule("simulation");
        output.innerHTML = "AI → Simulation running";
    }

    else if (input.includes("engineering")) {
        loadModule("engineering");
        output.innerHTML = "AI → Mine design executed";
    }

    else if (input.includes("economics")) {
        loadModule("economics");
        output.innerHTML = "AI → Economic model running";
    }

    else {
        output.innerHTML = "AI → Command not recognized";
    }
}