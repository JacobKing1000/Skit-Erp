.class public final Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;
.super Landroid/webkit/WebViewClient;
.source "MainActivity.kt"


# instance fields
.field public final activity:Lin/ac/skit/erpplus/MainActivity;

.field public final serviceName:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;)V
    .registers 3

    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->activity:Lin/ac/skit/erpplus/MainActivity;

    iput-object p2, p0, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->serviceName:Ljava/lang/String;

    return-void
.end method

.method public static applyNativeDarkStatic(Landroid/webkit/WebView;Z)V
    .registers 5

    if-nez p0, :cond_4

    return-void

    :cond_4
    :try_start_0
    invoke-virtual {p0}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;

    move-result-object v0

    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x21

    if-lt v1, v2, :cond_13

    invoke-virtual {v0, p1}, Landroid/webkit/WebSettings;->setAlgorithmicDarkeningAllowed(Z)V

    goto :cond_ret

    :cond_13
    const/16 v2, 0x1d

    if-lt v1, v2, :cond_ret

    if-eqz p1, :cond_1c

    const/4 v1, 0x2

    goto :goto_1d

    :cond_1c
    const/4 v1, 0x0

    :goto_1d
    invoke-virtual {v0, v1}, Landroid/webkit/WebSettings;->setForceDark(I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catch_all

    :catch_all
    :cond_ret
    return-void
.end method

.method public static injectThemeStatic(Landroid/webkit/WebView;Ljava/lang/String;Z)V
    .registers 6

    if-nez p0, :cond_4

    return-void

    :cond_4
    invoke-static {p0, p2}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->applyNativeDarkStatic(Landroid/webkit/WebView;Z)V

    if-eqz p2, :cond_light_bg

    const v0, -0xf6f4ef

    goto :goto_set_bg

    :cond_light_bg
    const v0, -0x70504

    :goto_set_bg
    invoke-virtual {p0, v0}, Landroid/webkit/WebView;->setBackgroundColor(I)V

    if-nez p1, :cond_b

    return-void

    :cond_b
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    move-result v0

    if-nez v0, :cond_12

    return-void

    :cond_12
    :try_start_0
    const-string v0, "UTF-8"

    invoke-virtual {p1, v0}, Ljava/lang/String;->getBytes(Ljava/lang/String;)[B

    move-result-object v0

    const/4 v1, 0x2

    invoke-static {v0, v1}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    move-result-object v0

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    const-string v2, "(function(b64,dark){try{var b=atob(b64),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);var css=new TextDecoder().decode(u);window.__skitGCss=css;window.__skitGDark=!!dark;var clean=function(){var h=location.hostname||\'\';if(h.indexOf(\'mail.google.com\')>=0||h.indexOf(\'classroom.google.com\')>=0){var vp=document.querySelector(\'meta[name=\"viewport\"]\');var want=h.indexOf(\'mail.google.com\')>=0?\'width=device-width, initial-scale=1.0, minimum-scale=0.5, maximum-scale=2.2, user-scalable=yes\':\'width=520, initial-scale=0.76, minimum-scale=0.45, maximum-scale=2.2, user-scalable=yes\';if(!vp){vp=document.createElement(\'meta\');vp.name=\'viewport\';(document.head||document.documentElement).appendChild(vp);}if(vp.content!==want)vp.content=want;}var sels=document.querySelectorAll(\'a[href*=\"play.google.com/store/apps\"],a[href*=\"intent://\"],[aria-label*=\"Get the Gmail app\"],[aria-label*=\"Get the Classroom app\"],[aria-label*=\"Gmail is better\"],[data-promo-id]\');for(var j=0;j<sels.length;j++){var el=sels[j],box=el;while(box.parentElement&&box.parentElement!==document.body&&box.parentElement.offsetHeight>0&&box.parentElement.offsetHeight<150&&(box.parentElement.innerText||\'\').length<230&&!box.parentElement.querySelector(\'input,#views,[role=\"main\"],[role=\"navigation\"],[role=\"listitem\"]\'))box=box.parentElement;if(box.offsetHeight>0&&box.offsetHeight<170&&(box.innerText||\'\').length<260&&!box.closest(\'[role=\"listitem\"]\'))box.style.setProperty(\'display\',\'none\',\'important\');}var ps=document.querySelectorAll(\'div,section,aside,header,span,p\');for(var k=0;k<ps.length;k++){var p=ps[k];if(p.offsetHeight>0&&p.offsetHeight<155&&p.innerText&&p.innerText.length<240&&!p.closest(\'[role=\"listitem\"]\')&&!p.querySelector(\'input,#views,[role=\"main\"],[role=\"listitem\"]\')){var tx=p.innerText.toLowerCase();if(tx.indexOf(\'better on the app\')>=0||tx.indexOf(\'gmail is better\')>=0||tx.indexOf(\'classroom is better\')>=0||tx.indexOf(\'secure, fast & organized\')>=0||tx.indexOf(\'secure, fast and organized\')>=0||tx.indexOf(\'get the gmail app\')>=0||tx.indexOf(\'use the gmail app\')>=0||tx.indexOf(\'open in the gmail app\')>=0||tx.indexOf(\'try the gmail app\')>=0||tx.indexOf(\'get the classroom app\')>=0||tx.indexOf(\'open in app\')>=0||tx.indexOf(\'no longer supported\')>=0||tx.indexOf(\'supported browser\')>=0||tx.indexOf(\'update your browser\')>=0){var bx=p;while(bx.parentElement&&bx.parentElement!==document.body&&bx.parentElement.offsetHeight>0&&bx.parentElement.offsetHeight<155&&(bx.parentElement.innerText||\'\').length<240&&!bx.parentElement.querySelector(\'input,#views,[role=\"main\"],[role=\"navigation\"],[role=\"listitem\"]\'))bx=bx.parentElement;bx.style.setProperty(\'display\',\'none\',\'important\');}}}};var apply=function(){var h=document.head||document.documentElement;if(!h)return;var m=document.querySelector(\'meta[name=\"color-scheme\"]\');if(!m){m=document.createElement(\'meta\');m.name=\'color-scheme\';h.appendChild(m);}m.content=window.__skitGDark?\'dark\':\'light\';var s=document.getElementById(\'skit-erp-google-theme\');if(!s){s=document.createElement(\'style\');s.id=\'skit-erp-google-theme\';h.appendChild(s);}if(s.textContent!==window.__skitGCss)s.textContent=window.__skitGCss;clean();};apply();setTimeout(clean,450);if(!window.__skitGThemeObs&&typeof MutationObserver!==\'undefined\'&&document.documentElement){var pend=false;window.__skitGThemeObs=new MutationObserver(function(){if(document.head&&!document.getElementById(\'skit-erp-google-theme\'))apply();if(!pend){pend=true;setTimeout(function(){pend=false;clean();},280);}});window.__skitGThemeObs.observe(document.documentElement,{childList:true,subtree:true});}}catch(e){}})(\'"

    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    if-eqz p2, :cond_false_str

    const-string v2, "\',true);"

    goto :goto_append

    :cond_false_str
    const-string v2, "\',false);"

    :goto_append
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    const/4 v1, 0x0

    invoke-virtual {p0, v0, v1}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catch_all

    :catch_all
    return-void
.end method

.method public static syncNavStatic(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;Landroid/webkit/WebView;)V
    .registers 6

    if-eqz p0, :cond_ret

    if-eqz p2, :cond_ret

    if-nez p1, :cond_7

    return-void

    :cond_7
    :try_start_0
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity;->googleActiveService:Ljava/lang/String;

    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-nez v0, :cond_10

    return-void

    :cond_10
    invoke-virtual {p2}, Landroid/webkit/WebView;->canGoBack()Z

    move-result v0

    iput-boolean v0, p0, Lin/ac/skit/erpplus/MainActivity;->googleCanGoBack:Z

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity;->webView:Landroid/webkit/WebView;

    if-eqz v1, :cond_ret

    if-eqz v0, :cond_false

    const-string v2, "window.__SKIT_ON_GOOGLE_STATE__&&window.__SKIT_ON_GOOGLE_STATE__(true);"

    goto :goto_eval

    :cond_false
    const-string v2, "window.__SKIT_ON_GOOGLE_STATE__&&window.__SKIT_ON_GOOGLE_STATE__(false);"

    :goto_eval
    const/4 v0, 0x0

    invoke-virtual {v1, v2, v0}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catch_all

    :catch_all
    :cond_ret
    return-void
.end method

.method private static isAllowedHost(Ljava/lang/String;)Z
    .registers 4

    const/4 v0, 0x0

    if-nez p0, :cond_4

    return v0

    :cond_4
    const-string v1, "google.com"

    invoke-virtual {p0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    const/4 v2, 0x1

    if-eqz v1, :cond_e

    return v2

    :cond_e
    const-string v1, ".google.com"

    invoke-virtual {p0, v1}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_17

    return v2

    :cond_17
    const-string v1, "google.co.in"

    invoke-virtual {p0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_20

    return v2

    :cond_20
    const-string v1, ".google.co.in"

    invoke-virtual {p0, v1}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_29

    return v2

    :cond_29
    const-string v1, ".gstatic.com"

    invoke-virtual {p0, v1}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_32

    return v2

    :cond_32
    const-string v1, ".googleusercontent.com"

    invoke-virtual {p0, v1}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_3b

    return v2

    :cond_3b
    const-string v1, ".ggpht.com"

    invoke-virtual {p0, v1}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_44

    return v2

    :cond_44
    const-string v1, ".googleapis.com"

    invoke-virtual {p0, v1}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_4d

    return v2

    :cond_4d
    const-string v1, ".youtube.com"

    invoke-virtual {p0, v1}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_56

    return v2

    :cond_56
    const-string v1, "youtu.be"

    invoke-virtual {p0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_5f

    return v2

    :cond_5f
    const-string v1, "forms.gle"

    invoke-virtual {p0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_68

    return v2

    :cond_68
    const-string v1, "erp.skit.ac.in"

    invoke-virtual {p0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_71

    return v2

    :cond_71
    const-string v1, ".skit.ac.in"

    invoke-virtual {p0, v1}, Ljava/lang/String;->endsWith(Ljava/lang/String;)Z

    move-result v1

    if-eqz v1, :cond_7a

    return v2

    :cond_7a
    return v0
.end method


# virtual methods
.method public doUpdateVisitedHistory(Landroid/webkit/WebView;Ljava/lang/String;Z)V
    .registers 7

    invoke-super {p0, p1, p2, p3}, Landroid/webkit/WebViewClient;->doUpdateVisitedHistory(Landroid/webkit/WebView;Ljava/lang/String;Z)V

    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->activity:Lin/ac/skit/erpplus/MainActivity;

    iget-object v1, v0, Lin/ac/skit/erpplus/MainActivity;->googleThemeCss:Ljava/lang/String;

    iget-boolean v2, v0, Lin/ac/skit/erpplus/MainActivity;->googleIsDark:Z

    invoke-static {p1, v1, v2}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->injectThemeStatic(Landroid/webkit/WebView;Ljava/lang/String;Z)V

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->serviceName:Ljava/lang/String;

    invoke-static {v0, v1, p1}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->syncNavStatic(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;Landroid/webkit/WebView;)V

    return-void
.end method

.method public onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V
    .registers 6

    invoke-super {p0, p1, p2}, Landroid/webkit/WebViewClient;->onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V

    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->activity:Lin/ac/skit/erpplus/MainActivity;

    iget-object v1, v0, Lin/ac/skit/erpplus/MainActivity;->googleThemeCss:Ljava/lang/String;

    iget-boolean v2, v0, Lin/ac/skit/erpplus/MainActivity;->googleIsDark:Z

    invoke-static {p1, v1, v2}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->injectThemeStatic(Landroid/webkit/WebView;Ljava/lang/String;Z)V

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->serviceName:Ljava/lang/String;

    invoke-static {v0, v1, p1}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->syncNavStatic(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;Landroid/webkit/WebView;)V

    return-void
.end method

.method public shouldOverrideUrlLoading(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Z
    .registers 7

    const/4 v0, 0x0

    if-nez p2, :cond_4

    return v0

    :cond_4
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->isForMainFrame()Z

    move-result v1

    if-nez v1, :cond_b

    return v0

    :cond_b
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;

    move-result-object v1

    if-nez v1, :cond_12

    return v0

    :cond_12
    invoke-virtual {v1}, Landroid/net/Uri;->getScheme()Ljava/lang/String;

    move-result-object v2

    if-nez v2, :cond_1a

    const-string v2, ""

    :cond_1a
    sget-object v3, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    invoke-virtual {v2, v3}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object v2

    const-string v3, "http"

    invoke-virtual {v2, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-nez v3, :cond_31

    const-string v3, "https"

    invoke-virtual {v2, v3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v2

    if-nez v2, :cond_31

    goto :cond_50

    :cond_31
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->isRedirect()Z

    move-result v2

    if-eqz v2, :cond_38

    return v0

    :cond_38
    invoke-virtual {v1}, Landroid/net/Uri;->getHost()Ljava/lang/String;

    move-result-object v2

    if-nez v2, :cond_40

    const-string v2, ""

    :cond_40
    sget-object v3, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    invoke-virtual {v2, v3}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object v2

    invoke-static {v2}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->isAllowedHost(Ljava/lang/String;)Z

    move-result v2

    if-eqz v2, :cond_50

    return v0

    :cond_50
    :try_start_0
    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->activity:Lin/ac/skit/erpplus/MainActivity;

    new-instance v3, Landroid/content/Intent;

    const-string v0, "android.intent.action.VIEW"

    invoke-direct {v3, v0, v1}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    invoke-virtual {v2, v3}, Lin/ac/skit/erpplus/MainActivity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catch_all

    :catch_all
    const/4 v0, 0x1

    return v0
.end method
