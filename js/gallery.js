(function () {
  "use strict";

  /*Filter buttons*/
  
  var filterBar = document.getElementById("filters");
  var items = document.querySelectorAll("#grid .item");

  filterBar.addEventListener("click", function (e) {
    var btn = e.target;
    if (btn.className.indexOf("filter") === -1) { return; }
    var buttons = filterBar.getElementsByTagName("button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].className = buttons[i] === btn ? "filter on" : "filter";
    }
    /* Show an item if "all" is chosen or the item has the chosen category class. */
    for (var j = 0; j < items.length; j++) {
      var show = btn.value === "all" || items[j].className.indexOf(btn.value) !== -1;
      items[j].className = show ? items[j].className.replace(" hide", "") : (items[j].className.indexOf("hide") === -1 ? items[j].className + " hide" : items[j].className);
    }
  });

  /* Lightbox */
  var box = null, boxImg, boxCap, current = 0, visible = [];

  
  function buildBox() {
    box = document.createElement("div");
    box.id = "lightbox";
    box.innerHTML = '<button type="button" id="lb-close" title="Close">&times;</button>' +
      '<button type="button" id="lb-prev" title="Previous">&#8249;</button>' +
      '<img src="" alt="" /><p></p>' +
      '<button type="button" id="lb-next" title="Next">&#8250;</button>';
    document.body.appendChild(box);
    boxImg = box.getElementsByTagName("img")[0];
    boxCap = box.getElementsByTagName("p")[0];
    box.addEventListener("click", function (e) {
      var id = e.target.id;
      if (id === "lb-prev") { step(-1); }
      else if (id === "lb-next") { step(1); }
      else if (id === "lb-close" || e.target === box) { closeBox(); }
    });
  }

  function listVisible() {
    visible = [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].className.indexOf("hide") === -1) { visible.push(items[i]); }
    }
  }

  function showAt(n) {
    current = (n + visible.length) % visible.length; /* wraps around at both ends */
    var item = visible[current];
    var img = item.getElementsByTagName("img")[0];
    boxImg.src = item.getElementsByTagName("a")[0].href;
    boxImg.alt = img.alt;
    boxCap.innerHTML = item.getElementsByTagName("span")[0].innerHTML;
  }

  function step(d) { showAt(current + d); }
  function closeBox() { if (box) { box.style.display = "none"; } }

  document.getElementById("grid").addEventListener("click", function (e) {
    var link = e.target;
    while (link && link.className !== "thumb") { link = link.parentNode; if (link === document) { return; } }
    e.preventDefault(); /* without JS the link simply opens the full image */
    if (!box) { buildBox(); }
    listVisible();
    box.style.display = "flex";
    showAt(visible.indexOf(link.parentNode));
  });

  document.addEventListener("keydown", function (e) {
    if (!box || box.style.display === "none") { return; }
    if (e.keyCode === 27) { closeBox(); }
    else if (e.keyCode === 37) { step(-1); }
    else if (e.keyCode === 39) { step(1); }
  });

}());