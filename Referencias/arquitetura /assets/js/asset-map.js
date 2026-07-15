(function(){
var ASSET_MAP = {"https://relay-estate.aura.build/": "assets/58785df205c48785_file.html", "https://relay-estate.aura.build/assets/index-BONycJQT.css": "assets/9cdcd1e5d15c8895_index-BONycJQT.css", "https://cdn.jsdelivr.net/npm/iconify-icon@2.1.0/dist/iconify-icon.min.js": "assets/758d94838db0cafd_iconify-icon.min.js", "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap": "assets/f32c4a47e91d6996_css2.css", "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap": "assets/f03d5177d82d71e3_css2.css", "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap": "assets/4bcb63d746dc1754_css2.css", "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=IBM+Plex+Serif:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500;600;700&display=swap": "assets/d12728c695d9fa3b_css2.css", "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;900&family=Instrument+Serif:wght@400;500;600;700&family=Merriweather:wght@300;400;700;900&family=Bricolage+Grotesque:wght@300;400;500;600;700&display=swap": "assets/04e082577ae710a5_css2.css", "https://fonts.googleapis.com/css2?family=PT+Serif:wght@400;700&family=Geist+Mono:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap": "assets/247761d376265140_css2.css", "https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&family=Work+Sans:wght@300;400;500;600;700;800&display=swap": "assets/c77cac3cc91e6e23_css2.css", "https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Archivo+Black&family=League+Gothic&family=Fredoka:wght@300;400;500;600;700&display=swap": "assets/287afa9f5a5cb953_css2.css", "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Aboreto&family=Gloock&family=Marcellus&family=Cardo:wght@400;700&family=Bodoni+Moda:opsz,wght@6..96,400..900&display=swap": "assets/daa0ec40adc9d9a0_css2.css", "https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&family=Urbanist:wght@300;400;500;600;700;800&family=Sora:wght@300;400;500;600;700;800&display=swap": "assets/a77f86371bc389ee_css2.css", "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..800&family=Google+Sans+Flex:wght@400;500;600;700&family=Oswald:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap": "assets/19612a24da94d441_css2.css", "https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&family=Nunito:wght@300;400;500;600;700;800&display=swap": "assets/356caca7d0e9c746_css2.css", "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Fraunces:opsz,wght@9..144,300..900&family=Lora:wght@400;500;600;700&family=GFS+Didot&family=Libre+Baskerville:wght@400;700&display=swap": "assets/66b1e43fa52a5922_css2.css", "https://fonts.googleapis.com/css2?family=Chewy&family=Foldit:wght@400;500;600;700&family=Oi&family=Honk&family=Nabla&display=swap": "assets/c31766c0818ab1ee_css2.css", "https://relay-estate.aura.build/assets/index-RwcA0pAi.js": "assets/index-RwcA0pAi.js", "https://rawcdn.githack.com/disposable/disposable-email-domains/master/domains.json": "assets/fc8b8205f968f0dc_domains.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&slug=ilike.relay-estate": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_shared_react_project_by_slug": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&custom_domain=ilike.relay-estate.aura.build": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_shared_react_project_by_domain": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&custom_domain=ilike.aura.build": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=*&slug=ilike.relay-estate": "assets/a8eaf5346afdbfa1_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=slug%2Ccreated_at&user_id=eq.66a84ecf-0972-40f3-8a4c-15b11d3aee0a&order=created_at.desc": "assets/3ae70cf8bec212b9_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/public_author_profiles?select=id%2Cfull_name%2Cavatar_url%2Cbio%2Cslug%2Ccreated_at%2Cviews%2Cis_featured%2Cwebsite%2Clocation%2Cis_pro&id=in.%2866a84ecf-0972-40f3-8a4c-15b11d3aee0a%29": "assets/407ce5107bd5738b_public_author_profiles.json", "https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2": "assets/c940764593d0fe5d_UcC73FwrK3iLTeHuS_nVMrMxCp50Sj.woff2", "https://relay-estate.aura.build/logo-aura-gray.svg": "assets/23a9f32ff7d46956_logo-aura-gray.svg", "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Sora:wght@500;600;700;800&display=swap": "assets/8d0401f8bb834a25_css2.css", "https://cdn.tailwindcss.com/3.4.17": "assets/176e894661aa9cdc_3.4.17", "https://unpkg.com/lucide@1.16.0/dist/umd/lucide.min.js": "assets/187a756625c5ce74_lucide.min.js", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b88b71ee-6e8c-4230-b004-094bc0a9f86f_3840w.jpg": "assets/ed2b5385289f167e_b88b71ee-6e8c-4230-b004-094bc0.jpg", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/159f2747-a817-4c4c-b3c6-3cb76fd687fd_1600w.jpg": "assets/41aebcfffdd1ed73_159f2747-a817-4c4c-b3c6-3cb76f.jpg", "https://fonts.gstatic.com/s/sora/v17/xMQ9uFFYT72X5wkB_18qmnndmSdSnh2BAfO5mnuyOo1lfiQwV6-xo6eeIw.woff2": "assets/3902474d3ece89c8_xMQ9uFFYT72X5wkB_18qmnndmSdSnh.woff2", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/363c853e-1ed3-4fd6-b9bf-692f68f58f0b_1600w.jpg?w=800&q=80": "assets/8ae9b3df0a358ad9_363c853e-1ed3-4fd6-b9bf-692f68.jpg", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/71d7ad40-af9f-4af2-baa2-8d7eb0382908_320w.webp": "assets/a536ecae7ef316f5_71d7ad40-af9f-4af2-baa2-8d7eb0.webp", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/f5b115de-1738-4c7b-b50d-5a214d631dd1_1600w.jpg?w=800&q=80": "assets/63647822883892dd_f5b115de-1738-4c7b-b50d-5a214d.jpg", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/18afa835-2089-4735-a843-41e6dead8283_1600w.jpg": "assets/09e62be370df9980_18afa835-2089-4735-a843-41e6de.jpg", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/867d0995-3ba9-4162-ab74-3d309156d96e_1600w.jpg": "assets/0b4ffea16f3eb311_867d0995-3ba9-4162-ab74-3d3091.jpg", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_share_project_context": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://www.google.com/pagead/1p-user-list/17731977471/?random=1779550691235&cv=11&fst=1779548400000&bg=ffffff&guid=ON&async=1&en=gtag.config&gtm=45je65k1v9218448198za200zd9218448198xec&gcd=13l3l3l3l1l1&dma=0&tag_exp=0~115938465~115938469~119034493&u_w=1920&u_h=1080&url=https%3A%2F%2Frelay-estate.aura.build%2F&rcb=17&frm=1&tiba=RelayEstate%20AI%20-%20Real%20Estate%20Lead%20Automation&hn=www.googleadservices.com&npa=0&pscdl=noapi&uaa=x86&uab=64&uafvl=Chromium%3B148.0.7778.96%7CHeadlessChrome%3B148.0.7778.96%7CNot%252FA)Brand%3B99.0.0.0&uamb=0&uam=&uap=macOS&uapv=10_15_7&uaw=0&data=event%3Dgtag.config&rfmt=3&fmt=3&is_vtc=1&cid=CAQS1AEABaugfUg1bAIGT492-xgGlkA_03DEGmOBpwNd-yxCRCYRYrKWo-4N-25c1V1LhgUxDvA61RJxe-uI4DV-40xkCOJDu_hdjFugtmPc7cQOW3hZxzOG7g1vfhFDUjd_v9wVu4DnKUdBZYircTtasiqrnx9C4TM7p5z5wyz2pyOQVWl36tmVsX-eXg7XdbTeotw8nBggFvhboaMsqh0PfPbM2tbUMX9eRfdn6zXRwj5l2EpIE2rUhxOY1kMCBElh5Z7UEJ6gQQoLYtNJCdGj3Qpfkwm9HQ&random=3152267529&rmt_tld=0&ipr=y": "assets/ef1955ae757c8b96_file.gif", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=code%2Cprivate%2Cuser_id%2Cshare_source_code&slug=ilike.aura-assistant": "assets/64cefbdf089f5b52_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_share_page_content": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/preview-images/relay-estate.png": "assets/21875c26ca250f80_relay-estate.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/42b483d1-26b5-4f11-b4a0-a5307a34acf1_3840w.jpg": "assets/c2d0703e45b32e7e_42b483d1-26b5-4f11-b4a0-a5307a.jpg", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=code%2Cprivate%2Cuser_id%2Cshare_source_code&slug=ilike.liora-homecare": "assets/a592c68939282892_shared_code.json", "https://unpkg.com/lucide@latest": "assets/187a756625c5ce74_lucide.min.js", "https://cdn.tailwindcss.com": "assets/176e894661aa9cdc_3.4.17", "https://relay-estate.aura.build/assets/base-80a1f760-NMF4hwAR.js": "assets/base-80a1f760-NMF4hwAR.js", "https://relay-estate.aura.build/assets/DesignSystemPromptPopoverContent-g8ZUoYCP.js": "assets/DesignSystemPromptPopoverContent-g8ZUoYCP.js", "https://relay-estate.aura.build/assets/App.js": "assets/App.js", "https://relay-estate.aura.build/assets/productionTransform-B69cSEas.js": "assets/productionTransform-B69cSEas.js", "https://relay-estate.aura.build/assets/index-C_QeU4vh.js": "assets/index-C_QeU4vh.js", "https://relay-estate.aura.build/assets/index-28Fx9zKg.js": "assets/index-28Fx9zKg.js", "https://relay-estate.aura.build/assets/jszip.min-CrEMmS9Y.js": "assets/jszip.min-CrEMmS9Y.js", "https://relay-estate.aura.build/assets/consoleHook-59e792cb-W10Vaq8M.js": "assets/consoleHook-59e792cb-W10Vaq8M.js", "https://relay-estate.aura.build/assets/index-599aeaf7-B9cJxeZ6.js": "assets/index-599aeaf7-B9cJxeZ6.js"};
// Pre-populate path+query keys: when opened via file://, JS
// resolves '/foo.js' against file://… so we lose the original
// origin. Indexing by pathname+search lets the lookup succeed.
var _add = {};
for (var _k in ASSET_MAP) {
  try { var _u = new URL(_k); _add[_u.pathname + _u.search] = ASSET_MAP[_k]; }
  catch(e){}
}
for (var _k in _add) if (!ASSET_MAP[_k]) ASSET_MAP[_k] = _add[_k];
function resolveLocal(u){
  if (!u || typeof u !== 'string') return null;
  if (u.indexOf('data:') === 0 || u.indexOf('blob:') === 0) return null;
  if (ASSET_MAP[u]) return ASSET_MAP[u];
  try {
    var url = new URL(u, location.href);
    var pq = url.pathname + url.search;
    if (ASSET_MAP[pq]) return ASSET_MAP[pq];
    // The snapshot may be opened from a subdirectory, while
    // ASSET_MAP paths are origin-rooted. Retry with the
    // document's own directory prefix stripped off.
    var dir = location.pathname.replace(/[^/]*$/, '');
    if (dir.length > 1 && pq.indexOf(dir) === 0) {
      var rel = pq.slice(dir.length - 1);
      if (ASSET_MAP[rel]) return ASSET_MAP[rel];
    }
    // Next.js image optimization wrapper — peel the inner CDN URL
    if (/_next\/image$/.test(url.pathname)) {
      var t = url.searchParams.get('url');
      if (t) {
        var dec = decodeURIComponent(t);
        if (ASSET_MAP[dec]) return ASSET_MAP[dec];
        var bare = dec.split('?')[0];
        for (var k in ASSET_MAP) {
          if (k.split('?')[0] === bare) return ASSET_MAP[k];
        }
      }
    }
  } catch(e){}
  return null;
}
function rewriteSrcset(s){
  if (!s || typeof s !== 'string') return s;
  return s.split(',').map(function(it){
    var p = it.trim().split(/\s+/);
    var loc = resolveLocal(p[0]);
    if (loc) p[0] = loc;
    return p.join(' ');
  }).join(', ');
}
// Patch property setters: el.src = '...' / el.href = '...'
// IMPORTANT: skip rewrite when the element has crossOrigin set.
// WebGL textures (UnicornStudio, Three.js, etc.) are loaded via
//   img.crossOrigin = 'anonymous'; img.src = 'https://cdn/...'
// and consumed via gl.texImage2D. file:// resources have no CORS
// headers, so rewriting to local makes WebGL reject the texture
// (Access blocked by CORS policy → black/missing 3D scene).
// Better to keep the original URL: works online, fails offline,
// matches non-patched behaviour.
function patchSetter(klass, prop, transform){
  if (!klass || !klass.prototype) return;
  var desc = Object.getOwnPropertyDescriptor(klass.prototype, prop);
  if (!desc || !desc.set) return;
  Object.defineProperty(klass.prototype, prop, {
    configurable: true,
    get: desc.get,
    set: function(v){
      try {
        if (transform === 'srcset') {
          v = rewriteSrcset(v);
        } else {
          // Captured runtime resource (UnicornStudio texture,
          // etc.) → serve as a data: URI. data: never CORS-
          // taints a WebGL canvas, unlike a file:// texture,
          // so gl.texImage2D still accepts it offline.
          var du = window.__offlineDataUri && window.__offlineDataUri(v);
          if (du) { v = du; }
          else if (!this.crossOrigin) {
            var loc = resolveLocal(v); if (loc) v = loc;
          }
        }
      } catch(e){}
      desc.set.call(this, v);
    }
  });
}
patchSetter(window.HTMLScriptElement, 'src');
patchSetter(window.HTMLLinkElement, 'href');
patchSetter(window.HTMLImageElement, 'src');
patchSetter(window.HTMLImageElement, 'srcset', 'srcset');
patchSetter(window.HTMLSourceElement, 'src');
patchSetter(window.HTMLSourceElement, 'srcset', 'srcset');
patchSetter(window.HTMLMediaElement, 'src');
patchSetter(window.HTMLIFrameElement, 'src');
// Patch setAttribute too — some libs use it instead of property set
var _setAttr = Element.prototype.setAttribute;
Element.prototype.setAttribute = function(name, value){
  try {
    if (typeof value === 'string') {
      if (name === 'src' || name === 'href') {
        var du = window.__offlineDataUri && window.__offlineDataUri(value);
        if (du) { value = du; }
        else if (!this.crossOrigin) {
          var loc = resolveLocal(value); if (loc) value = loc;
        }
      } else if (name === 'srcset' && !this.crossOrigin) {
        value = rewriteSrcset(value);
      }
    }
  } catch(e){}
  return _setAttr.call(this, name, value);
};
// Expose for the late-init script in body
window.__resolveLocal = resolveLocal;
window.__rewriteSrcset = rewriteSrcset;
})();