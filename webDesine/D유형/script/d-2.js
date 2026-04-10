$(".gnb>li").mouseenter(function () {
  $(this).find(".sub>li").stop().slideDown();
});

$(".gnb>li").mouseleave(function () {
  $(this).find(".sub>li").stop().slideUp();
});
