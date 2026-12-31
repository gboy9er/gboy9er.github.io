
(function(){
  "use strict";

  /* 移动端导航折叠 */
  var navToggle = document.querySelector('.nav-toggle');
  var navList = document.getElementById('navList');
  function closeNav(){
    navList.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
  }
  navToggle.addEventListener('click',function(){
    var open = navList.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navList.addEventListener('click',function(e){
    if(e.target.tagName === 'A'){
      closeNav();
    }
  });
  document.addEventListener('keydown',function(e){
    if(e.key === 'Escape'){ closeNav(); closeModal(); }
  });
  window.addEventListener('resize',function(){
    if(window.innerWidth >= 860){ closeNav(); }
  });

  /* Toast */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); },2200);
  }

  /* 标签筛选 */
  var tags = Array.prototype.slice.call(document.querySelectorAll('.tag'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#flavorGrid .card'));
  var noResult = document.getElementById('noResult');
  function applyFilter(cat){
    var visible = 0;
    cards.forEach(function(card){
      var match = (cat === 'all') || (card.getAttribute('data-cat') === cat);
      card.classList.toggle('hidden', !match);
      if(match){ visible++; }
    });
    noResult.classList.toggle('show', visible === 0);
  }
  tags.forEach(function(tag){
    tag.addEventListener('click',function(){
      tags.forEach(function(t){ t.setAttribute('aria-pressed','false'); });
      tag.setAttribute('aria-pressed','true');
      applyFilter(tag.getAttribute('data-filter'));
    });
  });

  /* 点赞 */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var baseLike = 128;
  likeBtn.addEventListener('click',function(){
    var pressed = likeBtn.getAttribute('aria-pressed') === 'true';
    likeBtn.setAttribute('aria-pressed', pressed ? 'false' : 'true');
    likeCount.textContent = pressed ? baseLike : baseLike + 1;
    showToast(pressed ? '已取消点赞' : '感谢点赞，已记录');
  });

  /* 收藏切换 */
  var favBtn = document.getElementById('favBtn');
  var favText = document.getElementById('favText');
  favBtn.addEventListener('click',function(){
    var pressed = favBtn.getAttribute('aria-pressed') === 'true';
    favBtn.setAttribute('aria-pressed', pressed ? 'false' : 'true');
    favText.textContent = pressed ? '收藏本页' : '已收藏';
    favBtn.querySelector('span').textContent = pressed ? '☆' : '★';
    showToast(pressed ? '已取消收藏' : '已收藏本页');
  });

  /* 复制链接 */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click',function(){
    var url = window.location.href;
    function done(){ showToast('链接已复制到剪贴板'); }
    function fail(){ showToast('当前环境不支持自动复制，请手动复制地址栏'); }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(done).catch(fail);
    }else{
      try{
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? done() : fail();
      }catch(err){ fail(); }
    }
  });

  /* 分享提示 */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click',function(){
    if(navigator.share){
      navigator.share({
        title: document.title,
        text: '豆花三区91网：把一碗豆花的风味与故事讲清楚',
        url: window.location.href
      }).then(function(){
        showToast('已调起系统分享');
      }).catch(function(){});
    }else{
      showToast('可复制本页链接后分享给朋友');
    }
  });

  /* FAQ 折叠 */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function(item){
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click',function(){
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* 编辑信息弹窗 */
  var modal = document.getElementById('modal');
  var authorBtn = document.getElementById('authorBtn');
  var modalClose = document.getElementById('modalClose');
  function closeModal(){
    modal.classList.remove('show');
  }
  authorBtn.addEventListener('click',function(){
    modal.classList.add('show');
    modalClose.focus();
  });
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click',function(e){
    if(e.target === modal){ closeModal(); }
  });

  /* 回到顶部 */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll',function(){
    toTop.classList.toggle('show', window.scrollY > 520);
  },{passive:true});
  toTop.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:'smooth'});
  });

  /* 导航高亮 */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id], section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a'));
  function highlight(){
    var pos = window.scrollY + 120;
    var current = '';
    sections.forEach(function(sec){
      if(sec.offsetTop <= pos){ current = sec.id; }
    });
    navLinks.forEach(function(link){
      var href = link.getAttribute('href') || '';
      link.classList.toggle('is-active', href === '#' + current);
    });
  }
  window.addEventListener('scroll', highlight, {passive:true});
  highlight();
})();
