
(function(){
  'use strict';

  /* 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', function(){
    var open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? '收起导航' : '展开导航');
  });
  mainNav.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      if(window.innerWidth < 1024){
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
        navToggle.setAttribute('aria-label','展开导航');
      }
    });
  });

  /* Toast */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* 搜索与标签筛选 */
  var searchInput = document.getElementById('workSearch');
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('#workGrid .card');
  var emptyNote = document.getElementById('emptyNote');
  var activeCat = 'all';

  function applyFilter(){
    var kw = searchInput.value.trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var cat = card.getAttribute('data-cat');
      var text = (card.getAttribute('data-key') + ' ' + card.textContent).toLowerCase();
      var catOk = (activeCat === 'all' || cat === activeCat);
      var kwOk = (kw === '' || text.indexOf(kw) !== -1);
      if(catOk && kwOk){
        card.style.display = '';
        visible++;
      } else {
        card.style.display = 'none';
      }
    });
    emptyNote.classList.toggle('show', visible === 0);
  }

  searchInput.addEventListener('input', applyFilter);
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.classList.remove('active'); });
      chip.classList.add('active');
      activeCat = chip.getAttribute('data-cat');
      applyFilter();
    });
  });

  /* 点赞 */
  document.querySelectorAll('.heart-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var liked = btn.classList.toggle('liked');
      btn.setAttribute('aria-pressed', liked ? 'true' : 'false');
      var icon = btn.querySelector('.heart-icon');
      var countEl = btn.querySelector('.heart-count');
      var count = parseInt(countEl.textContent, 10) || 0;
      if(liked){
        countEl.textContent = count + 1;
        icon.textContent = '♥';
        showToast('已为这一话留下记号');
      } else {
        countEl.textContent = Math.max(0, count - 1);
        icon.textContent = '♡';
        showToast('已取消记号');
      }
    });
  });

  /* 收藏 */
  var favBtn = document.getElementById('favBtn');
  favBtn.addEventListener('click', function(){
    var on = favBtn.classList.toggle('active');
    favBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    favBtn.querySelector('span[aria-hidden="true"]').textContent = on ? '★' : '☆';
    favBtn.querySelector('span:last-child').textContent = on ? '已收藏本页' : '收藏本页';
    showToast(on ? '已收藏，欢迎随时回来' : '已取消收藏');
  });

  /* 复制链接 */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    var done = function(){ showToast('页面链接已复制'); };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(done).catch(function(){
        fallbackCopy(url); done();
      });
    } else {
      fallbackCopy(url); done();
    }
  });
  function fallbackCopy(text){
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly','');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch(e){}
    document.body.removeChild(ta);
  }

  /* 分享提示 */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', function(){
    var url = window.location.href;
    if(navigator.share){
      navigator.share({ title:'妖精漫画51', text:'妖精漫画51的原创连载与设定', url:url })
        .then(function(){ showToast('分享已发出'); })
        .catch(function(){});
    } else {
      showToast('请复制地址栏链接，分享给朋友');
    }
  });

  /* FAQ 折叠 */
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click', function(){
      var item = q.parentElement;
      var open = item.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* 回到顶部 */
  var toTop = document.getElementById('toTop');
  var onScroll = function(){
    if(window.scrollY > 420){
      toTop.classList.add('show');
    } else {
      toTop.classList.remove('show');
    }
  };
  window.addEventListener('scroll', onScroll, { passive:true });
  onScroll();
  toTop.addEventListener('click', function(){
    window.scrollTo({ top:0, behavior:'smooth' });
  });

  /* 键盘：Esc 关闭移动导航 */
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && mainNav.classList.contains('open')){
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
      navToggle.setAttribute('aria-label','展开导航');
      navToggle.focus();
    }
  });
})();
