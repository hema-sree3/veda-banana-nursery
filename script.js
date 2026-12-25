function checkPlants() {
  let plantsAvailable = localStorage.getItem("plantsAvailable");
  if (plantsAvailable == "false") {
    document.getElementById("message").innerHTML =
      "❌ Plants are not available now<br>మొక్కలు ప్రస్తుతం అందుబాటులో లేవు<br><br>📞 Please call us: 90525 36303<br>దయచేసి కాల్ చేయండి";
    document.getElementById("message").style.display = "block";
  } else {
    window.location.href = "plant.html";
  }
}