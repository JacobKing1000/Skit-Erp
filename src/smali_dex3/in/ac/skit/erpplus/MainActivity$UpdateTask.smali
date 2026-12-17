.class public final Lin/ac/skit/erpplus/MainActivity$UpdateTask;
.super Ljava/lang/Object;
.source "MainActivity.kt"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final activity:Lin/ac/skit/erpplus/MainActivity;

.field public final apkUrl:Ljava/lang/String;

.field public final installOnly:Z

.field public final versionName:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;Ljava/lang/String;Z)V
    .registers 5

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$UpdateTask;->activity:Lin/ac/skit/erpplus/MainActivity;

    iput-object p2, p0, Lin/ac/skit/erpplus/MainActivity$UpdateTask;->apkUrl:Ljava/lang/String;

    iput-object p3, p0, Lin/ac/skit/erpplus/MainActivity$UpdateTask;->versionName:Ljava/lang/String;

    iput-boolean p4, p0, Lin/ac/skit/erpplus/MainActivity$UpdateTask;->installOnly:Z

    return-void
.end method


# virtual methods
.method public final run()V
    .registers 19

    move-object/from16 v1, p0

    iget-object v2, v1, Lin/ac/skit/erpplus/MainActivity$UpdateTask;->activity:Lin/ac/skit/erpplus/MainActivity;

    if-nez v2, :cond_7

    return-void

    :cond_7
    :try_start_0
    new-instance v3, Ljava/io/File;

    invoke-virtual {v2}, Lin/ac/skit/erpplus/MainActivity;->getCacheDir()Ljava/io/File;

    move-result-object v4

    const-string v5, "shared"

    invoke-direct {v3, v4, v5}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    invoke-virtual {v3}, Ljava/io/File;->mkdirs()Z

    new-instance v4, Ljava/io/File;

    const-string v5, "SKIT-ERP-Plus-update.apk"

    invoke-direct {v4, v3, v5}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    iget-boolean v5, v1, Lin/ac/skit/erpplus/MainActivity$UpdateTask;->installOnly:Z

    if-eqz v5, :cond_dl

    invoke-virtual {v4}, Ljava/io/File;->exists()Z

    move-result v5

    if-eqz v5, :cond_dl

    invoke-virtual {v4}, Ljava/io/File;->length()J

    move-result-wide v5

    const-wide/32 v7, 0x186a0

    cmp-long v5, v5, v7

    if-lez v5, :cond_dl

    new-instance v0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;

    const/4 v7, 0x1

    const-string v8, "installing"

    const/16 v9, 0x64

    const-string v10, "Opening installer..."

    move-object v5, v0

    move-object v6, v2

    move-object v11, v4

    invoke-direct/range {v5 .. v11}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;-><init>(Lin/ac/skit/erpplus/MainActivity;ILjava/lang/String;ILjava/lang/String;Ljava/io/File;)V

    invoke-virtual {v2, v0}, Lin/ac/skit/erpplus/MainActivity;->runOnUiThread(Ljava/lang/Runnable;)V

    return-void

    :cond_dl
    const-string v5, "downloading"

    const/4 v6, 0x2

    const-string v7, "Connecting to repository..."

    invoke-static {v2, v5, v6, v7}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    iget-object v5, v1, Lin/ac/skit/erpplus/MainActivity$UpdateTask;->apkUrl:Ljava/lang/String;

    const/4 v6, 0x0

    const/4 v7, 0x0

    :goto_conn
    const/4 v8, 0x6

    if-ge v7, v8, :cond_check_conn

    new-instance v8, Ljava/net/URL;

    invoke-direct {v8, v5}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    invoke-virtual {v8}, Ljava/net/URL;->openConnection()Ljava/net/URLConnection;

    move-result-object v8

    check-cast v8, Ljava/net/HttpURLConnection;

    const/4 v9, 0x1

    invoke-virtual {v8, v9}, Ljava/net/HttpURLConnection;->setInstanceFollowRedirects(Z)V

    const/16 v9, 0x3a98

    invoke-virtual {v8, v9}, Ljava/net/HttpURLConnection;->setConnectTimeout(I)V

    const/16 v9, 0x7530

    invoke-virtual {v8, v9}, Ljava/net/HttpURLConnection;->setReadTimeout(I)V

    const-string v9, "User-Agent"

    const-string v10, "SKIT-ERP-Plus-Updater/1.1"

    invoke-virtual {v8, v9, v10}, Ljava/net/HttpURLConnection;->setRequestProperty(Ljava/lang/String;Ljava/lang/String;)V

    invoke-virtual {v8}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v9

    const/16 v10, 0x12d

    if-eq v9, v10, :cond_redir

    const/16 v10, 0x12e

    if-eq v9, v10, :cond_redir

    const/16 v10, 0x12f

    if-eq v9, v10, :cond_redir

    const/16 v10, 0x133

    if-eq v9, v10, :cond_redir

    const/16 v10, 0x134

    if-ne v9, v10, :cond_got_resp

    :cond_redir
    const-string v9, "Location"

    invoke-virtual {v8, v9}, Ljava/net/HttpURLConnection;->getHeaderField(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v9

    invoke-virtual {v8}, Ljava/net/HttpURLConnection;->disconnect()V

    if-eqz v9, :cond_err_conn

    new-instance v10, Ljava/net/URL;

    new-instance v11, Ljava/net/URL;

    invoke-direct {v11, v5}, Ljava/net/URL;-><init>(Ljava/lang/String;)V

    invoke-direct {v10, v11, v9}, Ljava/net/URL;-><init>(Ljava/net/URL;Ljava/lang/String;)V

    invoke-virtual {v10}, Ljava/net/URL;->toString()Ljava/lang/String;

    move-result-object v5

    add-int/lit8 v7, v7, 0x1

    goto :goto_conn

    :cond_got_resp
    move-object v6, v8

    :cond_check_conn
    if-eqz v6, :cond_err_conn

    invoke-virtual {v6}, Ljava/net/HttpURLConnection;->getResponseCode()I

    move-result v5

    const/16 v7, 0xc8

    if-eq v5, v7, :cond_stream

    new-instance v3, Ljava/lang/StringBuilder;

    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    const-string v4, "Download failed (HTTP "

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    const-string v4, ")"

    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v3

    invoke-virtual {v6}, Ljava/net/HttpURLConnection;->disconnect()V

    const-string v4, "error"

    const/4 v5, 0x0

    invoke-static {v2, v4, v5, v3}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    return-void

    :cond_err_conn
    const-string v3, "error"

    const/4 v4, 0x0

    const-string v5, "Could not connect to update file URL"

    invoke-static {v2, v3, v4, v5}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    return-void

    :cond_stream
    invoke-virtual {v6}, Ljava/net/HttpURLConnection;->getContentLengthLong()J

    move-result-wide v7

    new-instance v5, Ljava/io/File;

    const-string v9, "SKIT-ERP-Plus-update.apk.tmp"

    invoke-direct {v5, v3, v9}, Ljava/io/File;-><init>(Ljava/io/File;Ljava/lang/String;)V

    invoke-virtual {v6}, Ljava/net/HttpURLConnection;->getInputStream()Ljava/io/InputStream;

    move-result-object v3

    new-instance v9, Ljava/io/FileOutputStream;

    invoke-direct {v9, v5}, Ljava/io/FileOutputStream;-><init>(Ljava/io/File;)V

    const/16 v10, 0x2000

    new-array v10, v10, [B

    const-wide/16 v11, 0x0

    const/4 v13, -0x1

    :goto_read
    invoke-virtual {v3, v10}, Ljava/io/InputStream;->read([B)I

    move-result v14

    if-ltz v14, :cond_done_read

    const/4 v15, 0x0

    invoke-virtual {v9, v10, v15, v14}, Ljava/io/FileOutputStream;->write([BII)V

    int-to-long v14, v14

    add-long/2addr v11, v14

    const-wide/16 v14, 0x0

    cmp-long v16, v7, v14

    if-lez v16, :cond_read_indet

    const-wide/16 v14, 0x64

    mul-long/2addr v14, v11

    div-long/2addr v14, v7

    long-to-int v14, v14

    sub-int v15, v14, v13

    const/4 v0, 0x5

    if-ge v15, v0, :cond_prog

    const/16 v0, 0x64

    if-ne v14, v0, :cond_read_cont

    :cond_prog
    move v13, v14

    const-string v0, "downloading"

    const-string v15, "Downloading APK..."

    invoke-static {v2, v0, v14, v15}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    goto :goto_read

    :cond_read_indet
    const/4 v0, -0x1

    if-ne v13, v0, :cond_read_cont

    const/16 v13, 0x32

    const-string v0, "downloading"

    const-string v14, "Downloading update..."

    invoke-static {v2, v0, v13, v14}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    :cond_read_cont
    goto :goto_read

    :cond_done_read
    invoke-virtual {v9}, Ljava/io/FileOutputStream;->flush()V

    invoke-virtual {v9}, Ljava/io/FileOutputStream;->close()V

    invoke-virtual {v3}, Ljava/io/InputStream;->close()V

    invoke-virtual {v6}, Ljava/net/HttpURLConnection;->disconnect()V

    const-wide/32 v14, 0x186a0

    cmp-long v0, v11, v14

    if-gez v0, :cond_check_pk

    invoke-virtual {v5}, Ljava/io/File;->delete()Z

    const-string v0, "error"

    const/4 v3, 0x0

    const-string v4, "Downloaded file is too small or invalid"

    invoke-static {v2, v0, v3, v4}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    return-void

    :cond_check_pk
    new-instance v0, Ljava/io/FileInputStream;

    invoke-direct {v0, v5}, Ljava/io/FileInputStream;-><init>(Ljava/io/File;)V

    invoke-virtual {v0}, Ljava/io/FileInputStream;->read()I

    move-result v3

    invoke-virtual {v0}, Ljava/io/FileInputStream;->read()I

    move-result v6

    invoke-virtual {v0}, Ljava/io/FileInputStream;->close()V

    const/16 v7, 0x50

    if-ne v3, v7, :cond_bad_pk

    const/16 v7, 0x4b

    if-eq v6, v7, :cond_rename

    :cond_bad_pk
    invoke-virtual {v5}, Ljava/io/File;->delete()Z

    const-string v0, "error"

    const/4 v3, 0x0

    const-string v4, "Downloaded file is not a valid APK package"

    invoke-static {v2, v0, v3, v4}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    return-void

    :cond_rename
    invoke-virtual {v4}, Ljava/io/File;->exists()Z

    move-result v0

    if-eqz v0, :cond_do_mv

    invoke-virtual {v4}, Ljava/io/File;->delete()Z

    :cond_do_mv
    invoke-virtual {v5, v4}, Ljava/io/File;->renameTo(Ljava/io/File;)Z

    const-string v0, "installing"

    const/16 v3, 0x64

    const-string v5, "Starting Android installer..."

    invoke-static {v2, v0, v3, v5}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    new-instance v0, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;

    const/4 v7, 0x1

    const-string v8, "installing"

    const/16 v9, 0x64

    const-string v10, "Starting installer..."

    move-object v5, v0

    move-object v6, v2

    move-object v11, v4

    invoke-direct/range {v5 .. v11}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;-><init>(Lin/ac/skit/erpplus/MainActivity;ILjava/lang/String;ILjava/lang/String;Ljava/io/File;)V

    invoke-virtual {v2, v0}, Lin/ac/skit/erpplus/MainActivity;->runOnUiThread(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catch_all

    goto :goto_ret

    :catch_all
    move-exception v0

    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    move-result-object v3

    if-nez v3, :cond_msg

    const-string v3, "Update download failed"

    :cond_msg
    const-string v4, "error"

    const/4 v5, 0x0

    invoke-static {v2, v4, v5, v3}, Lin/ac/skit/erpplus/MainActivity$UpdateUiTask;->notifyJs(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;ILjava/lang/String;)V

    :goto_ret
    return-void
.end method
