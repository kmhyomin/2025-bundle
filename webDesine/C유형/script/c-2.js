$(".gnb>li").mouseenter(function () {
  $(this).find(".sub>li").stop().slideDown();
});
$(".gnb>li").mouseleave(function () {
  $(this).find(".sub>li").stop().slideUp();
});

$(".close").click(function () {
  $(".popUp").hide();
});
$(".open").click(function () {
  $(".popUp").show();
});
