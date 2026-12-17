.class public final Lin/ac/skit/erpplus/MainActivity$GoogleTask;
.super Ljava/lang/Object;
.source "MainActivity.kt"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final action:I

.field public final activity:Lin/ac/skit/erpplus/MainActivity;

.field public final bottomPx:I

.field public final isDark:Z

.field public final service:Ljava/lang/String;

.field public final themeCss:Ljava/lang/String;

.field public final topPx:I

.field public final url:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;ILjava/lang/String;Ljava/lang/String;IIZLjava/lang/String;)V
    .registers 9

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->activity:Lin/ac/skit/erpplus/MainActivity;

    iput p2, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->action:I

    iput-object p3, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->service:Ljava/lang/String;

    iput-object p4, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->url:Ljava/lang/String;

    iput p5, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->topPx:I

    iput p6, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->bottomPx:I

    iput-boolean p7, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->isDark:Z

    iput-object p8, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->themeCss:Ljava/lang/String;

    return-void
.end method

.method private static getActiveWv(Lin/ac/skit/erpplus/MainActivity;)Landroid/webkit/WebView;
    .registers 3

    if-nez p0, :cond_4

    const/4 v0, 0x0

    return-object v0

    :cond_4
    const-string v0, "classroom"

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity;->googleActiveService:Ljava/lang/String;

    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_11

    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity;->classroomWebView:Landroid/webkit/WebView;

    return-object v0

    :cond_11
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity;->gmailWebView:Landroid/webkit/WebView;

    return-object v0
.end method

.method private static ensureServiceWebView(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;II)Landroid/webkit/WebView;
    .registers 11

    const-string v0, "classroom"

    invoke-virtual {v0, p1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_b

    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity;->classroomWebView:Landroid/webkit/WebView;

    goto :goto_d

    :cond_b
    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity;->gmailWebView:Landroid/webkit/WebView;

    :goto_d
    if-nez v2, :cond_86

    new-instance v2, Landroid/webkit/WebView;

    invoke-direct {v2, p0}, Landroid/webkit/WebView;-><init>(Landroid/content/Context;)V

    if-eqz v1, :cond_19

    iput-object v2, p0, Lin/ac/skit/erpplus/MainActivity;->classroomWebView:Landroid/webkit/WebView;

    goto :goto_1b

    :cond_19
    iput-object v2, p0, Lin/ac/skit/erpplus/MainActivity;->gmailWebView:Landroid/webkit/WebView;

    :goto_1b
    invoke-virtual {v2}, Landroid/webkit/WebView;->getSettings()Landroid/webkit/WebSettings;

    move-result-object v3

    const/4 v4, 0x1

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setJavaScriptEnabled(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setDomStorageEnabled(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setDatabaseEnabled(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setAllowFileAccess(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setAllowContentAccess(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setLoadWithOverviewMode(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setUseWideViewPort(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setSupportZoom(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setBuiltInZoomControls(Z)V

    const/4 v5, 0x0

    invoke-virtual {v3, v5}, Landroid/webkit/WebSettings;->setDisplayZoomControls(Z)V

    invoke-virtual {v3, v5}, Landroid/webkit/WebSettings;->setMixedContentMode(I)V

    invoke-virtual {v3, v5}, Landroid/webkit/WebSettings;->setMediaPlaybackRequiresUserGesture(Z)V

    invoke-virtual {v3, v4}, Landroid/webkit/WebSettings;->setJavaScriptCanOpenWindowsAutomatically(Z)V

    invoke-virtual {v3, v5}, Landroid/webkit/WebSettings;->setSupportMultipleWindows(Z)V

    if-eqz v1, :cond_gmail_ua

    const-string v6, "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36"

    invoke-virtual {v3, v6}, Landroid/webkit/WebSettings;->setUserAgentString(Ljava/lang/String;)V

    const/16 v6, 0x52

    invoke-virtual {v2, v6}, Landroid/webkit/WebView;->setInitialScale(I)V

    goto :goto_cookies

    :cond_gmail_ua
    const-string v6, "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"

    invoke-virtual {v3, v6}, Landroid/webkit/WebSettings;->setUserAgentString(Ljava/lang/String;)V

    const/16 v6, 0x46

    invoke-virtual {v2, v6}, Landroid/webkit/WebView;->setInitialScale(I)V

    :goto_cookies
    invoke-static {}, Landroid/webkit/CookieManager;->getInstance()Landroid/webkit/CookieManager;

    move-result-object v3

    invoke-virtual {v3, v4}, Landroid/webkit/CookieManager;->setAcceptCookie(Z)V

    invoke-virtual {v3, v2, v4}, Landroid/webkit/CookieManager;->setAcceptThirdPartyCookies(Landroid/webkit/WebView;Z)V

    new-instance v3, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda5;

    invoke-direct {v3, p0}, Lin/ac/skit/erpplus/MainActivity$$ExternalSyntheticLambda5;-><init>(Lin/ac/skit/erpplus/MainActivity;)V

    invoke-virtual {v2, v3}, Landroid/webkit/WebView;->setDownloadListener(Landroid/webkit/DownloadListener;)V

    new-instance v3, Lin/ac/skit/erpplus/MainActivity$onCreate$6;

    invoke-direct {v3, p0}, Lin/ac/skit/erpplus/MainActivity$onCreate$6;-><init>(Lin/ac/skit/erpplus/MainActivity;)V

    invoke-virtual {v2, v3}, Landroid/webkit/WebView;->setWebChromeClient(Landroid/webkit/WebChromeClient;)V

    new-instance v3, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;

    invoke-direct {v3, p0, p1}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;-><init>(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;)V

    invoke-virtual {v2, v3}, Landroid/webkit/WebView;->setWebViewClient(Landroid/webkit/WebViewClient;)V

    iget-object v3, p0, Lin/ac/skit/erpplus/MainActivity;->rootContainer:Landroid/widget/FrameLayout;

    if-eqz v3, :cond_86

    new-instance v4, Landroid/widget/FrameLayout$LayoutParams;

    const/4 v5, -0x1

    invoke-direct {v4, v5, v5}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    iput p2, v4, Landroid/widget/FrameLayout$LayoutParams;->topMargin:I

    iput p3, v4, Landroid/widget/FrameLayout$LayoutParams;->bottomMargin:I

    iget-object v5, p0, Lin/ac/skit/erpplus/MainActivity;->splashOverlay:Landroid/widget/LinearLayout;

    if-eqz v5, :cond_82

    invoke-virtual {v3, v5}, Landroid/widget/FrameLayout;->indexOfChild(Landroid/view/View;)I

    move-result v5

    if-ltz v5, :cond_82

    invoke-virtual {v3, v2, v5, v4}, Landroid/widget/FrameLayout;->addView(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V

    goto :goto_86

    :cond_82
    invoke-virtual {v3, v2, v4}, Landroid/widget/FrameLayout;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    :cond_86
    :goto_86
    :goto_update
    invoke-virtual {v2}, Landroid/webkit/WebView;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    move-result-object v3

    instance-of v4, v3, Landroid/widget/FrameLayout$LayoutParams;

    if-eqz v4, :cond_9d

    check-cast v3, Landroid/widget/FrameLayout$LayoutParams;

    iget v4, v3, Landroid/widget/FrameLayout$LayoutParams;->topMargin:I

    if-ne v4, p2, :cond_96

    iget v4, v3, Landroid/widget/FrameLayout$LayoutParams;->bottomMargin:I

    if-eq v4, p3, :cond_9d

    :cond_96
    iput p2, v3, Landroid/widget/FrameLayout$LayoutParams;->topMargin:I

    iput p3, v3, Landroid/widget/FrameLayout$LayoutParams;->bottomMargin:I

    invoke-virtual {v2, v3}, Landroid/webkit/WebView;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    :cond_9d
    return-object v2
.end method


# virtual methods
.method public final run()V
    .registers 6

    :try_start_0
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->activity:Lin/ac/skit/erpplus/MainActivity;

    iget v1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->action:I

    const/4 v2, 0x1

    const/16 v3, 0x8

    if-ne v1, v2, :cond_check_theme

    iget-object v1, v0, Lin/ac/skit/erpplus/MainActivity;->gmailWebView:Landroid/webkit/WebView;

    if-eqz v1, :cond_h2

    invoke-virtual {v1, v3}, Landroid/webkit/WebView;->setVisibility(I)V

    :cond_h2
    iget-object v1, v0, Lin/ac/skit/erpplus/MainActivity;->classroomWebView:Landroid/webkit/WebView;

    if-eqz v1, :cond_ret

    invoke-virtual {v1, v3}, Landroid/webkit/WebView;->setVisibility(I)V

    goto :goto_ret

    :cond_check_theme
    const/4 v2, 0x2

    if-ne v1, v2, :cond_check_nav

    iget-boolean v1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->isDark:Z

    iput-boolean v1, v0, Lin/ac/skit/erpplus/MainActivity;->googleIsDark:Z

    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->themeCss:Ljava/lang/String;

    iput-object v2, v0, Lin/ac/skit/erpplus/MainActivity;->googleThemeCss:Ljava/lang/String;

    iget-object v3, v0, Lin/ac/skit/erpplus/MainActivity;->gmailWebView:Landroid/webkit/WebView;

    if-eqz v3, :cond_t2

    invoke-static {v3, v2, v1}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->injectThemeStatic(Landroid/webkit/WebView;Ljava/lang/String;Z)V

    :cond_t2
    iget-object v3, v0, Lin/ac/skit/erpplus/MainActivity;->classroomWebView:Landroid/webkit/WebView;

    if-eqz v3, :cond_ret

    invoke-static {v3, v2, v1}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->injectThemeStatic(Landroid/webkit/WebView;Ljava/lang/String;Z)V

    goto :goto_ret

    :cond_check_nav
    const/4 v2, 0x3

    if-ne v1, v2, :cond_show

    invoke-static {v0}, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->getActiveWv(Lin/ac/skit/erpplus/MainActivity;)Landroid/webkit/WebView;

    move-result-object v1

    if-eqz v1, :cond_ret

    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->service:Ljava/lang/String;

    const-string v3, "back"

    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_nav_reload

    invoke-virtual {v1}, Landroid/webkit/WebView;->canGoBack()Z

    move-result v2

    if-eqz v2, :cond_sync_only

    invoke-virtual {v1}, Landroid/webkit/WebView;->goBack()V

    :cond_sync_only
    iget-object v2, v0, Lin/ac/skit/erpplus/MainActivity;->googleActiveService:Ljava/lang/String;

    invoke-static {v0, v2, v1}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->syncNavStatic(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;Landroid/webkit/WebView;)V

    goto :goto_ret

    :cond_nav_reload
    const-string v3, "reload"

    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_nav_home

    invoke-virtual {v1}, Landroid/webkit/WebView;->reload()V

    goto :goto_ret

    :cond_nav_home
    const-string v3, "home"

    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_nav_zin

    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->url:Ljava/lang/String;

    if-eqz v2, :cond_ret

    invoke-virtual {v1, v2}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    goto :goto_ret

    :cond_nav_zin
    const-string v3, "zoom_in"

    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v3

    if-eqz v3, :cond_nav_zout

    invoke-virtual {v1}, Landroid/webkit/WebView;->zoomIn()Z

    goto :goto_ret

    :cond_nav_zout
    const-string v3, "zoom_out"

    invoke-virtual {v3, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v2

    if-eqz v2, :cond_ret

    invoke-virtual {v1}, Landroid/webkit/WebView;->zoomOut()Z

    goto :goto_ret

    :cond_show
    iget-boolean v1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->isDark:Z

    iput-boolean v1, v0, Lin/ac/skit/erpplus/MainActivity;->googleIsDark:Z

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->themeCss:Ljava/lang/String;

    if-eqz v1, :cond_s1

    iput-object v1, v0, Lin/ac/skit/erpplus/MainActivity;->googleThemeCss:Ljava/lang/String;

    :cond_s1
    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->service:Ljava/lang/String;

    if-eqz v1, :cond_ret

    iput-object v1, v0, Lin/ac/skit/erpplus/MainActivity;->googleActiveService:Ljava/lang/String;

    iget v2, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->topPx:I

    iget v4, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->bottomPx:I

    invoke-static {v0, v1, v2, v4}, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->ensureServiceWebView(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;II)Landroid/webkit/WebView;

    move-result-object v2

    const-string v4, "classroom"

    invoke-virtual {v4, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v4

    if-eqz v4, :cond_hide_class

    iget-object v4, v0, Lin/ac/skit/erpplus/MainActivity;->gmailWebView:Landroid/webkit/WebView;

    if-eqz v4, :cond_vis

    invoke-virtual {v4, v3}, Landroid/webkit/WebView;->setVisibility(I)V

    goto :goto_vis

    :cond_hide_class
    iget-object v4, v0, Lin/ac/skit/erpplus/MainActivity;->classroomWebView:Landroid/webkit/WebView;

    if-eqz v4, :cond_vis

    invoke-virtual {v4, v3}, Landroid/webkit/WebView;->setVisibility(I)V

    :cond_vis
    :goto_vis
    const/4 v3, 0x0

    invoke-virtual {v2, v3}, Landroid/webkit/WebView;->setVisibility(I)V

    invoke-virtual {v2}, Landroid/webkit/WebView;->getUrl()Ljava/lang/String;

    move-result-object v3

    if-nez v3, :cond_theme_sync

    iget-object v3, p0, Lin/ac/skit/erpplus/MainActivity$GoogleTask;->url:Ljava/lang/String;

    if-eqz v3, :cond_theme_sync

    invoke-virtual {v2, v3}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    :cond_theme_sync
    iget-object v3, v0, Lin/ac/skit/erpplus/MainActivity;->googleThemeCss:Ljava/lang/String;

    iget-boolean v4, v0, Lin/ac/skit/erpplus/MainActivity;->googleIsDark:Z

    invoke-static {v2, v3, v4}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->injectThemeStatic(Landroid/webkit/WebView;Ljava/lang/String;Z)V

    invoke-static {v0, v1, v2}, Lin/ac/skit/erpplus/MainActivity$GoogleWebViewClient;->syncNavStatic(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;Landroid/webkit/WebView;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catch_all

    goto :goto_ret

    :catch_all
    move-exception v0

    :cond_ret
    :goto_ret
    return-void
.end method
