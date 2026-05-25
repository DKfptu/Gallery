function upDate(previewPic){

    console.log("Mouse over image");

    console.log("Alt text: " + previewPic.alt);

    console.log("Image source: " + previewPic.src);

    // Đổi nội dung text
    document.getElementById("image").innerHTML = previewPic.alt;

    // Đổi background image
    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

function unDo(){

    // Trả lại background ban đầu
    document.getElementById("image").style.backgroundImage = "url('')";

    // Trả lại text ban đầu
    document.getElementById("image").innerHTML =
        "Di chuột qua một hình ảnh bên dưới để hiển thị ở đây.";
}