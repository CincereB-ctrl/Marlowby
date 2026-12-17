function hamburger(){
    var menu = document.getElementById("menu-links");
    var picture = document.getElementById("header");

    if(menu.style.display === "block"/* && picture.style.display === "none"*/){
        menu.style.display = "none";
        // picture.style.display = "block";
    } else {
        menu.style.display = "block";
        // picture.style.display = "none";
    }
}