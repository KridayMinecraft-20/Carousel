var MyIndex = 0
carousel();


function carousel() {
    var i;
    var x = document.getElementsByClassName(container)
    for (i = 0; i < x.length; i++){
        x[i].style.display = "none";
    }

    MyIndex++
    if (MyIndex > x.length) {MyIndex = 1}
    x[MyIndex-1].style.display = "block"
    setTimeout(carousel,3000)
}