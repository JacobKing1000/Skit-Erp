.class public final Lin/ac/skit/erpplus/MainActivity$onCreate$6;
.super Landroid/webkit/WebChromeClient;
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
        "\u00003\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0010\u000b\n\u0000\n\u0002\u0018\u0002\n\u0002\u0008\u0002\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0002\u0010\u0011\n\u0002\u0018\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000*\u0001\u0000\u0008\n\u0018\u00002\u00020\u0001J\u0012\u0010\u0002\u001a\u00020\u00032\u0008\u0010\u0004\u001a\u0004\u0018\u00010\u0005H\u0016J2\u0010\u0006\u001a\u00020\u00032\u0008\u0010\u0007\u001a\u0004\u0018\u00010\u00082\u0014\u0010\t\u001a\u0010\u0012\n\u0012\u0008\u0012\u0004\u0012\u00020\u000c0\u000b\u0018\u00010\n2\u0008\u0010\r\u001a\u0004\u0018\u00010\u000eH\u0016\u00a8\u0006\u000f"
    }
    d2 = {
        "in/ac/skit/erpplus/MainActivity$onCreate$6",
        "Landroid/webkit/WebChromeClient;",
        "onConsoleMessage",
        "",
        "consoleMessage",
        "Landroid/webkit/ConsoleMessage;",
        "onShowFileChooser",
        "view",
        "Landroid/webkit/WebView;",
        "filePathCallback",
        "Landroid/webkit/ValueCallback;",
        "",
        "Landroid/net/Uri;",
        "fileChooserParams",
        "Landroid/webkit/WebChromeClient$FileChooserParams;",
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
.method constructor <init>(Lin/ac/skit/erpplus/MainActivity;)V
    .registers 2
    .param p1, "$receiver"    # Lin/ac/skit/erpplus/MainActivity;

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$6;->this$0:Lin/ac/skit/erpplus/MainActivity;

    .line 405
    invoke-direct {p0}, Landroid/webkit/WebChromeClient;-><init>()V

    return-void
.end method


# virtual methods
.method public onConsoleMessage(Landroid/webkit/ConsoleMessage;)Z
    .registers 4
    .param p1, "consoleMessage"    # Landroid/webkit/ConsoleMessage;

    .line 407
    if-eqz p1, :cond_7

    invoke-virtual {p1}, Landroid/webkit/ConsoleMessage;->messageLevel()Landroid/webkit/ConsoleMessage$MessageLevel;

    move-result-object v0

    goto :goto_8

    :cond_7
    const/4 v0, 0x0

    :goto_8
    sget-object v1, Landroid/webkit/ConsoleMessage$MessageLevel;->ERROR:Landroid/webkit/ConsoleMessage$MessageLevel;

    if-ne v0, v1, :cond_15

    .line 408
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$6;->this$0:Lin/ac/skit/erpplus/MainActivity;

    invoke-virtual {p1}, Landroid/webkit/ConsoleMessage;->message()Ljava/lang/String;

    move-result-object v1

    invoke-static {v0, v1}, Lin/ac/skit/erpplus/MainActivity;->access$setLastJsError$p(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;)V

    .line 410
    :cond_15
    invoke-super {p0, p1}, Landroid/webkit/WebChromeClient;->onConsoleMessage(Landroid/webkit/ConsoleMessage;)Z

    move-result v0

    return v0
.end method

.method public onShowFileChooser(Landroid/webkit/WebView;Landroid/webkit/ValueCallback;Landroid/webkit/WebChromeClient$FileChooserParams;)Z
    .registers 8
    .param p1, "view"    # Landroid/webkit/WebView;
    .param p2, "filePathCallback"    # Landroid/webkit/ValueCallback;
    .param p3, "fileChooserParams"    # Landroid/webkit/WebChromeClient$FileChooserParams;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/webkit/WebView;",
            "Landroid/webkit/ValueCallback<",
            "[",
            "Landroid/net/Uri;",
            ">;",
            "Landroid/webkit/WebChromeClient$FileChooserParams;",
            ")Z"
        }
    .end annotation

    .line 418
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$6;->this$0:Lin/ac/skit/erpplus/MainActivity;

    # getter for: Lin/ac/skit/erpplus/MainActivity;->fileUploadCallback:Landroid/webkit/ValueCallback;
    invoke-static {v0}, Lin/ac/skit/erpplus/MainActivity;->access$getFileUploadCallback$p(Lin/ac/skit/erpplus/MainActivity;)Landroid/webkit/ValueCallback;

    move-result-object v0

    const/4 v1, 0x0

    if-eqz v0, :cond_c

    invoke-interface {v0, v1}, Landroid/webkit/ValueCallback;->onReceiveValue(Ljava/lang/Object;)V

    .line 419
    :cond_c
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$6;->this$0:Lin/ac/skit/erpplus/MainActivity;

    invoke-static {v0, p2}, Lin/ac/skit/erpplus/MainActivity;->access$setFileUploadCallback$p(Lin/ac/skit/erpplus/MainActivity;Landroid/webkit/ValueCallback;)V

    .line 420
    if-eqz p3, :cond_17

    invoke-virtual {p3}, Landroid/webkit/WebChromeClient$FileChooserParams;->createIntent()Landroid/content/Intent;

    move-result-object v1

    :cond_17
    if-nez v1, :cond_29

    new-instance v1, Landroid/content/Intent;

    const-string v0, "android.intent.action.GET_CONTENT"

    invoke-direct {v1, v0}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    move-object v0, v1

    .local v0, "$this$onShowFileChooser_u24lambda_u240":Landroid/content/Intent;
    const/4 v2, 0x0

    .line 421
    .local v2, "$i$a$-apply-MainActivity$onCreate$6$onShowFileChooser$intent$1":I
    const-string v3, "*/*"

    invoke-virtual {v0, v3}, Landroid/content/Intent;->setType(Ljava/lang/String;)Landroid/content/Intent;

    .line 422
    nop

    .line 420
    .end local v0    # "$this$onShowFileChooser_u24lambda_u240":Landroid/content/Intent;
    .end local v2    # "$i$a$-apply-MainActivity$onCreate$6$onShowFileChooser$intent$1":I
    nop

    :cond_29
    move-object v0, v1

    .line 423
    .local v0, "intent":Landroid/content/Intent;
    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$6;->this$0:Lin/ac/skit/erpplus/MainActivity;

    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity$onCreate$6;->this$0:Lin/ac/skit/erpplus/MainActivity;

    # getter for: Lin/ac/skit/erpplus/MainActivity;->fileChooserRequest:I
    invoke-static {v2}, Lin/ac/skit/erpplus/MainActivity;->access$getFileChooserRequest$p(Lin/ac/skit/erpplus/MainActivity;)I

    move-result v2

    invoke-virtual {v1, v0, v2}, Lin/ac/skit/erpplus/MainActivity;->startActivityForResult(Landroid/content/Intent;I)V

    .line 424
    const/4 v1, 0x1

    return v1
.end method
