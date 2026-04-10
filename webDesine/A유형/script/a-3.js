$(".gnb>li").mouseenter(function () {
  $(this).find(".sub>li").stop().slideDown();
});
$(".gnb>li").mouseleave(function () {
  $(this).find(".sub>li").stop().slideUp();
});

$(".menu1").click(function () {
  $(".news").show();
  $(".gallery").hide();
  $(".menu1").addClass("clicked");
  $(".menu2").removeClass("clicked");
});
$(".menu2").click(function () {
  $(".gallery").show();
  $(".news").hide();
  $(".menu2").addClass("clicked");
  $(".menu1").removeClass("clicked");
});

$(".close").click(function () {
  $(".popUp").hide();
});

$(".open").click(function () {
  $(".popUp").show();
});
