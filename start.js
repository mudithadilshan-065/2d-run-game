function key() {
    if (iw == 0) {
        iw = setInterval(idle,90);
    }
}
var iw = 0;
var i = 1;
function idle() {
    var rimg = document.getElementById("i2");
    i = i + 1;

    if (i == 11) {
        i = 1;
    }
    rimg.src = "idle (" + i + ").png";

}