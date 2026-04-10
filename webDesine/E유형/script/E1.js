$(function () {
  $(".gnb>li").mouseenter(function () {
    $(this).find(".sub").stop().slideDown();
  });
  $(".gnb>li").mouseleave(function () {
    $(this).find(".sub").stop().slideUp();
  });
  $(".close").click(function () {
    $(".popUp").hide();
  });
  $(".open").click(function () {
    $(".popUp").show();
  });
});
