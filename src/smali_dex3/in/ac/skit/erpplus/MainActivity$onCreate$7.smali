.class public final Lin/ac/skit/erpplus/MainActivity$onCreate$7;
.super Landroid/webkit/WebViewClient;
.source "MainActivity.kt"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lin/ac/skit/erpplus/MainActivity;->onCreate(Landroid/os/Bundle;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000)\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0010\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0010\u000e\n\u0000\n\u0002\u0010\u000b\n\u0000\n\u0002\u0018\u0002\n\u0000*\u0001\u0000\u0008\n\u0018\u00002\u00020\u0001J\u001c\u0010\u0002\u001a\u00020\u00032\u0008\u0010\u0004\u001a\u0004\u0018\u00010\u00052\u0008\u0010\u0006\u001a\u0004\u0018\u00010\u0007H\u0016J\u001c\u0010\u0008\u001a\u00020\t2\u0008\u0010\u0004\u001a\u0004\u0018\u00010\u00052\u0008\u0010\n\u001a\u0004\u0018\u00010\u000bH\u0016\u00a8\u0006\u000c"
    }
    d2 = {
        "in/ac/skit/erpplus/MainActivity$onCreate$7",
        "Landroid/webkit/WebViewClient;",
        "onPageFinished",
        "",
        "view",
        "Landroid/webkit/WebView;",
        "url",
        "",
        "shouldOverrideUrlLoading",
        "",
        "request",
        "Landroid/webkit/WebResourceRequest;",
        "app_debug"
    }
    k = 0x1
    mv = {
        0x1,
        0x9,
        0x0
    }
    xi = 0x30
.end annotation


# instance fields
.field final synthetic this$0:Lin/ac/skit/erpplus/MainActivity;


# direct methods
.method public static synthetic $r8$lambda$NstieapHQN9LRMM06pod6Ax0eyQ(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V
    .registers 3

    invoke-static {p0, p1, p2}, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->onPageFinished$lambda$1(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V

    return-void
.end method

.method public static synthetic $r8$lambda$lZc2j1FEBbje5h0rmMw6B96lGSY(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V
    .registers 3

    invoke-static {p0, p1, p2}, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->onPageFinished$lambda$0(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V

    return-void
.end method

.method constructor <init>(Lin/ac/skit/erpplus/MainActivity;)V
    .registers 2
    .param p1, "$receiver"    # Lin/ac/skit/erpplus/MainActivity;

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    .line 428
    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V

    return-void
.end method

.method private static final onPageFinished$lambda$0(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V
    .registers 4
    .param p0, "this$0"    # Lin/ac/skit/erpplus/MainActivity;
    .param p1, "$view"    # Landroid/webkit/WebView;
    .param p2, "$url"    # Ljava/lang/String;

    const-string v0, "this$0"

    invoke-static {p0, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 447
    if-eqz p1, :cond_d

    invoke-virtual {p1}, Landroid/webkit/WebView;->getUrl()Ljava/lang/String;

    move-result-object v0

    if-nez v0, :cond_e

    :cond_d
    move-object v0, p2

    :cond_e
    # invokes: Lin/ac/skit/erpplus/MainActivity;->tryInjectAppUi(Landroid/webkit/WebView;Ljava/lang/String;)V
    invoke-static {p0, p1, v0}, Lin/ac/skit/erpplus/MainActivity;->access$tryInjectAppUi(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V

    return-void
.end method

.method private static final onPageFinished$lambda$1(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V
    .registers 5
    .param p0, "this$0"    # Lin/ac/skit/erpplus/MainActivity;
    .param p1, "$view"    # Landroid/webkit/WebView;
    .param p2, "$url"    # Ljava/lang/String;

    const-string v0, "this$0"

    invoke-static {p0, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 449
    if-eqz p1, :cond_d

    invoke-virtual {p1}, Landroid/webkit/WebView;->getUrl()Ljava/lang/String;

    move-result-object v0

    if-nez v0, :cond_e

    :cond_d
    move-object v0, p2

    :cond_e
    # invokes: Lin/ac/skit/erpplus/MainActivity;->tryInjectAppUi(Landroid/webkit/WebView;Ljava/lang/String;)V
    invoke-static {p0, p1, v0}, Lin/ac/skit/erpplus/MainActivity;->access$tryInjectAppUi(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V

    .line 450
    # getter for: Lin/ac/skit/erpplus/MainActivity;->splashOverlay:Landroid/widget/LinearLayout;
    invoke-static {p0}, Lin/ac/skit/erpplus/MainActivity;->access$getSplashOverlay$p(Lin/ac/skit/erpplus/MainActivity;)Landroid/widget/LinearLayout;

    move-result-object v0

    if-nez v0, :cond_1d

    const-string v0, "splashOverlay"

    invoke-static {v0}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    const/4 v0, 0x0

    :cond_1d
    const/16 v1, 0x8

    invoke-virtual {v0, v1}, Landroid/widget/LinearLayout;->setVisibility(I)V

    .line 451
    return-void
.end method


# virtual methods
.method public onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V
    .registers 8
    .param p1, "view"    # Landroid/webkit/WebView;
    .param p2, "url"    # Ljava/lang/String;

    .line 440
    invoke-super {p0, p1, p2}, Landroid/webkit/WebViewClient;->onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V

    .line 441
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    # invokes: Lin/ac/skit/erpplus/MainActivity;->shouldSkipUiInjection(Ljava/lang/String;)Z
    invoke-static {v0, p2}, Lin/ac/skit/erpplus/MainActivity;->access$shouldSkipUiInjection(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1e

    .line 442
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    # getter for: Lin/ac/skit/erpplus/MainActivity;->splashOverlay:Landroid/widget/LinearLayout;
    invoke-static {v0}, Lin/ac/skit/erpplus/MainActivity;->access$getSplashOverlay$p(Lin/ac/skit/erpplus/MainActivity;)Landroid/widget/LinearLayout;

    move-result-object v0

    if-nez v0, :cond_19

    const-string v0, "splashOverlay"

    invoke-static {v0}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    const/4 v0, 0x0

    :cond_19
    const/16 v1, 0x8

    invoke-virtual {v0, v1}, Landroid/widget/LinearLayout;->setVisibility(I)V

    .line 444
    :cond_1e
    invoke-static {}, Landroid/webkit/CookieManager;->getInstance()Landroid/webkit/CookieManager;

    move-result-object v0

    invoke-virtual {v0}, Landroid/webkit/CookieManager;->flush()V

    if-eqz p2, :cond_cookie_done

    const-string v0, "/signin/signout"

    invoke-virtual {p2, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-eqz v0, :cond_check_erp

    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    invoke-virtual {v0}, Lin/ac/skit/erpplus/MainActivity;->clearErpSessionCookies()V

    goto :cond_cookie_done

    :cond_check_erp
    const-string v0, "https://erp.skit.ac.in"

    invoke-virtual {p2, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_cookie_done

    const-string v0, "/signin/"

    invoke-virtual {p2, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_cookie_done

    const-string v0, "/reset/"

    invoke-virtual {p2, v0}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-nez v0, :cond_cookie_done

    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    const/4 v1, 0x0

    iput-boolean v1, v0, Lin/ac/skit/erpplus/MainActivity;->erpSignedOut:Z

    invoke-virtual {v0}, Lin/ac/skit/erpplus/MainActivity;->persistErpSessionCookies()V

    :cond_cookie_done
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    const/4 v1, 0x0

    invoke-static {v0, v1}, Lin/ac/skit/erpplus/MainActivity;->access$setInjecting$p(Lin/ac/skit/erpplus/MainActivity;Z)V

    .line 446
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    # invokes: Lin/ac/skit/erpplus/MainActivity;->tryInjectAppUi(Landroid/webkit/WebView;Ljava/lang/String;)V
    invoke-static {v0, p1, p2}, Lin/ac/skit/erpplus/MainActivity;->access$tryInjectAppUi(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V

    .line 447
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    # getter for: Lin/ac/skit/erpplus/MainActivity;->mainHandler:Landroid/os/Handler;
    invoke-static {v0}, Lin/ac/skit/erpplus/MainActivity;->access$getMainHandler$p(Lin/ac/skit/erpplus/MainActivity;)Landroid/os/Handler;

    move-result-object v0

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    new-instance v2, Lin/ac/skit/erpplus/MainActivity$onCreate$7$$ExternalSyntheticLambda0;

    invoke-direct {v2, v1, p1, p2}, Lin/ac/skit/erpplus/MainActivity$onCreate$7$$ExternalSyntheticLambda0;-><init>(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V

    const-wide/16 v3, 0x15e

    invoke-virtual {v0, v2, v3, v4}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 448
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    # getter for: Lin/ac/skit/erpplus/MainActivity;->mainHandler:Landroid/os/Handler;
    invoke-static {v0}, Lin/ac/skit/erpplus/MainActivity;->access$getMainHandler$p(Lin/ac/skit/erpplus/MainActivity;)Landroid/os/Handler;

    move-result-object v0

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    new-instance v2, Lin/ac/skit/erpplus/MainActivity$onCreate$7$$ExternalSyntheticLambda1;

    invoke-direct {v2, v1, p1, p2}, Lin/ac/skit/erpplus/MainActivity$onCreate$7$$ExternalSyntheticLambda1;-><init>(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/WebView;Ljava/lang/String;)V

    .line 451
    nop

    .line 448
    const-wide/16 v3, 0x44c

    invoke-virtual {v0, v2, v3, v4}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 452
    return-void
.end method

.method public shouldOverrideUrlLoading(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Z
    .registers 9
    .param p1, "view"    # Landroid/webkit/WebView;
    .param p2, "request"    # Landroid/webkit/WebResourceRequest;

    .line 430
    const/4 v0, 0x0

    if-eqz p2, :cond_8

    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;

    move-result-object v1

    goto :goto_9

    :cond_8
    move-object v1, v0

    :goto_9
    const/4 v2, 0x0

    if-nez v1, :cond_d

    return v2

    .line 431
    .local v1, "url":Landroid/net/Uri;
    :cond_d
    invoke-virtual {v1}, Landroid/net/Uri;->getHost()Ljava/lang/String;

    move-result-object v3

    if-nez v3, :cond_15

    const-string v3, ""

    :cond_15
    sget-object v4, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    invoke-virtual {v3, v4}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    move-result-object v3

    const-string v4, "toLowerCase(...)"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    .line 432
    .local v3, "host":Ljava/lang/String;
    const-string v4, "erp.skit.ac.in"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->areEqual(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v4

    if-nez v4, :cond_48

    const-string v4, "cloudflare.com"

    invoke-static {v3, v4}, Lkotlin/jvm/internal/Intrinsics;->areEqual(Ljava/lang/Object;Ljava/lang/Object;)Z

    move-result v4

    if-nez v4, :cond_48

    const-string v4, ".cloudflare.com"

    const/4 v5, 0x2

    invoke-static {v3, v4, v2, v5, v0}, Lkotlin/text/StringsKt;->endsWith$default(Ljava/lang/String;Ljava/lang/String;ZILjava/lang/Object;)Z

    move-result v0

    if-eqz v0, :cond_3a

    goto :goto_48

    .line 435
    :cond_3a
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    new-instance v2, Landroid/content/Intent;

    const-string v4, "android.intent.action.VIEW"

    invoke-direct {v2, v4, v1}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    invoke-virtual {v0, v2}, Lin/ac/skit/erpplus/MainActivity;->startActivity(Landroid/content/Intent;)V

    .line 436
    const/4 v0, 0x1

    return v0

    .line 433
    :cond_48
    :goto_48
    invoke-virtual {v1}, Landroid/net/Uri;->toString()Ljava/lang/String;

    move-result-object v0

    if-eqz v0, :cond_ret_false

    const-string v4, "/signin/signout"

    invoke-virtual {v0, v4}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z

    move-result v0

    if-eqz v0, :cond_ret_false

    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$7;->this$0:Lin/ac/skit/erpplus/MainActivity;

    invoke-virtual {v0}, Lin/ac/skit/erpplus/MainActivity;->clearErpSessionCookies()V

    :cond_ret_false
    return v2
.end method
