function calculateFare(distance, rate = 300) {
    document.getElementById("result").innerHTML = `The fare for ${distance} km is: ${distance * rate} units.`;
}