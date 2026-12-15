
(function () {
  "use strict";

  document.body.className += " js";

  /* FAQ accordion */
  document.getElementById("faq").addEventListener("click", function (e) {
    var q = e.target;
    if (q.className !== "faq-q") { return; }
    var item = q.parentNode.parentNode;
    item.className = item.className.indexOf("open") === -1 ? "faq-item open" : "faq-item";
  });

  var form = document.getElementById("contact-form");
  var nameBox = document.getElementById("c-name");
  var emailBox = document.getElementById("c-email");
  var topicBox = document.getElementById("c-topic");
  var msgBox = document.getElementById("c-message");
  var count = document.getElementById("c-count");
  var MAX = 500;


  function checkName() { return nameBox.value.replace(/\s/g, "").length < 2 ? "Please enter your name (2+ letters)." : ""; }
  function checkEmail() { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailBox.value) ? "" : "Please enter a valid email, e.g. you@example.com."; }
  function checkTopic() { return topicBox.value === "" ? "Please choose a topic." : ""; }
  function checkMessage() { return msgBox.value.replace(/\s/g, "").length < 10 ? "Please write at least 10 characters." : ""; }

  function mark(box, msgId, text) {
    document.getElementById(msgId).innerHTML = text;
    box.className = text ? "bad" : "good";
  }

  nameBox.onkeyup = nameBox.onblur = function () { mark(nameBox, "c-name-msg", checkName()); };
  emailBox.onkeyup = emailBox.onblur = function () { mark(emailBox, "c-email-msg", checkEmail()); };
  topicBox.onchange = function () { mark(topicBox, "c-topic-msg", checkTopic()); };

  msgBox.onkeyup = msgBox.onblur = function () {
    if (msgBox.value.length > MAX) { msgBox.value = msgBox.value.substring(0, MAX); }
    count.innerHTML = msgBox.value.length + " / " + MAX;
    mark(msgBox, "c-message-msg", checkMessage());
  };

  form.onsubmit = function (e) {
    var errors = [checkName(), checkEmail(), checkTopic(), checkMessage()];
    mark(nameBox, "c-name-msg", errors[0]);
    mark(emailBox, "c-email-msg", errors[1]);
    mark(topicBox, "c-topic-msg", errors[2]);
    mark(msgBox, "c-message-msg", errors[3]);
  
    if (e && e.preventDefault) { e.preventDefault(); }
    var ok = errors.join("") === "";
    document.getElementById("c-form-msg").textContent = ok
      ? "Thanks, " + nameBox.value + "! Your message has been sent."
      : "Please fix the highlighted fields.";
    return false;
  };

  
}());