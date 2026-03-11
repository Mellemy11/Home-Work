const display = document.getElementById('display');
function addValue(value) {
    display.value += value;
}
function clean () { // clean all the input~
    display.value = '';
}
function deleteLast() { // delete the last character
    display.value = display.value.slice(0, -1);
}
function calculate() { // calculate the result it use all the ' *, /, +, - ' operator'
    display.value = eval(display.value);
}