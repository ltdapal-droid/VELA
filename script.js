(function() {
    var ua = navigator.userAgent || navigator.vendor || window.opera;
    var isInstagram = (ua.indexOf('Instagram') > -1);

    if (isInstagram) {
      var currentUrl = window.location.href;
      var cleanUrl = currentUrl.replace(/^https?:\/\//, '');

      // 1. Для Android: принудительно открываем Google Chrome
      if (/android/i.test(ua)) {
        window.location.href = 'intent://' + cleanUrl + '#Intent;scheme=https;package=com.android.chrome;end';
      } 
      // 2. Для iPhone / iPad: пробуем открыть Chrome, затем Safari
      else if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) {
        window.location.href = 'googlechromes://' + cleanUrl;
        
        setTimeout(function() {
          window.location.href = 'x-safari-https://' + cleanUrl;
        }, 300);
      }

      // 3. Запасной план: если через 1.5 сек пользователь всё ещё в Instagram, показываем инструкцию
      setTimeout(function() {
        var overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.92);color:#fff;z-index:999999;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;font-family:sans-serif;box-sizing:border-box;';
        overlay.innerHTML = '<div style="font-size:40px;position:absolute;top:15px;right:25px;">↗️</div>' +
                            '<h2 style="margin-bottom:15px;font-size:22px;">Откройте сайт в браузере</h2>' +
                            '<p style="font-size:16px;line-height:1.5;color:#ccc;max-width:300px;">Нажмите на <b>три точки (⋯)</b> в правом верхнем углу и выберите <b>«Открыть в браузере»</b>, чтобы сайт работал корректно.</p>';
        document.body.appendChild(overlay);
      }, 1500);
    }
  })();

const burger = document.querySelector('.burger');
const panel = document.querySelector('.burger-panel');
console.log(panel.getBoundingClientRect());

const overley = document.querySelector('.burger-overley')
const close = document.querySelector('.burger-close')

burger.onclick = function () {
    panel.classList.add('active')
    overley.classList.add('active')
}

function closeBurger() {
    panel.classList.remove('active')
    overley.classList.remove('active')
}

close.onclick = closeBurger
overley.onclick = closeBurger
