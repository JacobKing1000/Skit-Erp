.class public final Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;
.super Ljava/lang/Object;
.source "MainActivity.kt"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final activity:Lin/ac/skit/erpplus/MainActivity;

.field public final apkFile:Ljava/io/File;

.field public final mode:I

.field public final msg:Ljava/lang/String;

.field public final progress:I

.field public final status:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;ILjava/lang/String;ILjava/lang/String;Ljava/io/File;)V
    .registers 7

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->activity:Lin/ac/skit/erpplus/MainActivity;

    iput p2, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->mode:I

    iput-object p3, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->status:Ljava/lang/String;

    iput p4, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->progress:I

    iput-object p5, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->msg:Ljava/lang/String;

    iput-object p6, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->apkFile:Ljava/io/File;

    return-void
.end method

.method private static sanitizeJs(Ljava/lang/String;)Ljava/lang/String;
    .registers 4

    if-nez p0, :cond_5

    const-string v0, ""

    return-object v0

    :cond_5
    const-string v0, "\\"

    const-string v1, "\\\\"

    invoke-virtual {p0, v0, v1}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object v0

    const-string v1, "'"

    const-string v2, "\\'"

    invoke-virtual {v0, v1, v2}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object v0

    const-string v1, "\n"

    const-string v2, " "

    invoke-virtual {v0, v1, v2}, Ljava/lang/String;->replace(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object v0

    return-object v0
.end method

.method public static notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V
    .registers 12

    if-nez p0, :cond_3

    return-void

    :cond_3
    new-instance v7, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;

    const/4 v2, 0x0

    const/4 v6, 0x0

    move-object v0, v7

    move-object v1, p0

    move-object v3, p1

    move v4, p2

    move-object v5, p3

    invoke-direct/range {v0 .. v6}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;-><init>(Lin/ac/skit/erpplus/MainActivity;ILjava/lang/String;ILjava/lang/String;Ljava/io/File;)V

    invoke-virtual {p0, v7}, Lin/ac/skit/erpplus/MainActivity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void
.end method


# virtual methods
.method public final run()V
    .registers 6

    :try_start_0
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->activity:Lin/ac/skit/erpplus/MainActivity;

    if-nez v0, :cond_5

    return-void

    :cond_5
    iget v1, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->mode:I

    const/4 v2, 0x1

    if-ne v1, v2, :cond_emit_js

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->apkFile:Ljava/io/File;

    if-eqz v1, :cond_no_file

    invoke-virtual {v1}, Ljava/io/File;->exists()Z

    move-result v2

    if-nez v2, :cond_chk_perm

    :cond_no_file
    const-string v1, "error"

    const/4 v2, 0x0

    const-string v3, "Update APK file missing"

    invoke-static {v0, v1, v2, v3}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    return-void

    :cond_chk_perm
    sget v2, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v3, 0x1a

    if-lt v2, v3, :cond_install_now

    invoke-virtual {v0}, Lin/ac/skit/erpplus/MainActivity;->getPackageManager()Landroid/content/pm/PackageManager;

    move-result-object v2

    invoke-virtual {v2}, Landroid/content/pm/PackageManager;->canRequestPackageInstalls()Z

    move-result v2

    if-nez v2, :cond_install_now

    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "package:"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v0}, Lin/ac/skit/erpplus/MainActivity;->getPackageName()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    invoke-static {v2}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object v2

    new-instance v3, Landroid/content/Intent;

    const-string v4, "android.settings.MANAGE_UNKNOWN_APP_SOURCES"

    invoke-direct {v3, v4, v2}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    const/high16 v2, 0x10000000

    invoke-virtual {v3, v2}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    invoke-virtual {v0, v3}, Lin/ac/skit/erpplus/MainActivity;->startActivity(Landroid/content/Intent;)V

    const-string v2, "Allow Install unknown apps for SKIT ERP++, then tap Install again"

    const/4 v3, 0x1

    invoke-static {v0, v2, v3}, Landroid/widget/Toast;->makeText(Landroid/content/Context;Ljava/lang/CharSequence;I)Landroid/widget/Toast;

    move-result-object v2

    invoke-virtual {v2}, Landroid/widget/Toast;->show()V

    const-string v2, "permission"

    const/16 v3, 0x64

    const-string v4, "Permission needed: enable Install unknown apps, then tap Install Update"

    invoke-static {v0, v2, v3, v4}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    return-void

    :cond_install_now
    const-string v2, "in.ac.skit.erpplus.fileprovider"

    invoke-static {v0, v2, v1}, Landroidx/core/content/FileProvider;->getUriForFile(Landroid/content/Context;Ljava/lang/String;Ljava/io/File;)Landroid/net/Uri;

    move-result-object v1

    new-instance v2, Landroid/content/Intent;

    const-string v3, "android.intent.action.VIEW"

    invoke-direct {v2, v3}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V

    const-string v3, "application/vnd.android.package-archive"

    invoke-virtual {v2, v1, v3}, Landroid/content/Intent;->setDataAndType(Landroid/net/Uri;Ljava/lang/String;)Landroid/content/Intent;

    const v3, 0x10000001

    invoke-virtual {v2, v3}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;

    invoke-virtual {v0, v2}, Lin/ac/skit/erpplus/MainActivity;->startActivity(Landroid/content/Intent;)V

    const-string v2, "ready"

    const/16 v3, 0x64

    const-string v4, "Installer opened"

    invoke-static {v0, v2, v3, v4}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    return-void

    :cond_emit_js
    iget-object v1, v0, Lin/ac/skit/erpplus/MainActivity;->webView:Landroid/webkit/WebView;

    if-nez v1, :cond_build_js

    return-void

    :cond_build_js
    new-instance v2, Ljava/lang/StringBuilder;

    invoke-direct {v2}, Ljava/lang/StringBuilder;-><init>()V

    const-string v3, "window.__SKIT_UPDATE_STATE__&&window.__SKIT_UPDATE_STATE__(\'"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    iget-object v3, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->status:Ljava/lang/String;

    invoke-static {v3}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->sanitizeJs(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v3, "\',"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    iget v3, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->progress:I

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string v3, ",\'"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    iget-object v3, p0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->msg:Ljava/lang/String;

    invoke-static {v3}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->sanitizeJs(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    const-string v3, "\');"

    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v2

    const/4 v3, 0x0

    invoke-virtual {v1, v2, v3}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catch_all

    :catch_all
    return-void
.end method
