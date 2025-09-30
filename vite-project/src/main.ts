import './style.css'
import "bootstrap"


function mehetButtonClick(){
  //alert("Test")
  let url : any = document.getElementById("urlInput")?.value
  if(!url){
    url = "https://i.imgur.com/O89vfci.jpeg"
  }
  let picWidth : number= parseInt(document.getElementById("widthInput").value)
  if(!picWidth || picWidth < 0){
    picWidth = 100
  }
  let borderWidth : number = parseInt(document.getElementById("borderWidthInput")?.value)
  if(!borderWidth || borderWidth < 0){
    borderWidth = 0
  }
  let borderColor : any = document.getElementById("borderColorInput")?.value
  //alert(borderColor)
  let picture = document.getElementById("picture") as HTMLImageElement
  picture.src = url
  picture.width = picWidth
  picture.style.border = `${borderWidth}px solid black`
  picture.style.borderColor = borderColor
  

}

function goingDark(){
  //alert("DarkMode")
  document.body.classList.toggle("darkmode")

}

function setUp(){
  let button = document.getElementById("mehetButton")
  button?.addEventListener("click",() =>mehetButtonClick())
  let buttonDarkMode = document.getElementById("darkModeButton")
  buttonDarkMode?.addEventListener("click",() =>goingDark())
  document.body.classList.toggle("darkmode")
}

function main(){
  setUp()
}

main()