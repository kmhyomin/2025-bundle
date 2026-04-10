$('.gnb>li').mouseenter(function(){
    $('.sub').stop().slideDown()
    $('.slideBack').stop().slideDown()
})
$('.gnb>li').mouseleave(function(){
    $('.sub').stop().slideUp()
    $('.slideBack').stop().slideUp()
})

$('.close').click(function(){
    $('.popUp').hide()
})
$('.open').click(function(){
    $('.popUp').show()
})

$('.nMenu').click(function(){
    $('.news').show()
    $('.gallery').hide()
    $('.nMenu').addClass('clicked');
    $('.gMenu').removeClass('clicked');
})
$('.gMenu').click(function(){
    $('.gallery').show()
    $('.news').hide()
    $('.gMenu').addClass('.clicked');
    $('.gMenMenunu').removeClass('.clicked');
})