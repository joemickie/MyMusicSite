window.onload = function () {
    let text = document.getElementById("movingText");
    let position = window.innerWidth;

    setInterval(function () {
        position -= 2;

        if (position < -text.offsetWidth) {
            position = window.innerWidth;
        }

        text.style.right = position + "px";
    }, 10);
};