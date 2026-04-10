$(".gnb>li").mouseenter(function () {
  $(".sub").stop().slideDown();
  $(".slideBack").stop().slideDown();
});
$(".gnb>li").mouseleave(function () {
  $(".sub").stop().slideUp();
  $(".slideBack").stop().slideUp();
});
$(".close").click(function () {
  $(".popUp").hide();
});

$(".open").click(function () {
  $(".popUp").show();
});
