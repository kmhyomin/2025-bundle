$(".gnb>li").mouseenter(function () {
  $(".sub").stop().slideDown();
  $(".slideBack").stop().slideDown();
});
$(".gnb>li").mouseleave(function () {
  $(".sub").stop().slideUp();
  $(".slideBack").stop().slideUp();
});
