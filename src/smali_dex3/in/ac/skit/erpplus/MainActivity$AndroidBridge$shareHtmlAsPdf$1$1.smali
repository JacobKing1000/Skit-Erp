.class final Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;
.super Lkotlin/jvm/internal/Lambda;
.source "MainActivity.kt"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lin/ac/skit/erpplus/MainActivity$AndroidBridge;->shareHtmlAsPdf(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lkotlin/jvm/internal/Lambda;",
        "Lkotlin/jvm/functions/Function1<",
        "[B",
        "Lkotlin/Unit;",
        ">;"
    }
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000\u000e\n\u0000\n\u0002\u0010\u0002\n\u0000\n\u0002\u0010\u0012\n\u0000\u0010\u0000\u001a\u00020\u00012\u0008\u0010\u0002\u001a\u0004\u0018\u00010\u0003H\n\u00a2\u0006\u0002\u0008\u0004"
    }
    d2 = {
        "<anonymous>",
        "",
        "pdfBytes",
        "",
        "invoke"
    }
    k = 0x3
    mv = {
        0x1,
        0x9,
        0x0
    }
    xi = 0x30
.end annotation


# instance fields
.field final synthetic $cleanName:Ljava/lang/String;

.field final synthetic $htmlDoc:Ljava/lang/String;

.field final synthetic $shareTitle:Ljava/lang/String;

.field final synthetic this$0:Lin/ac/skit/erpplus/MainActivity;


# direct methods
.method constructor <init>(Lin/ac/skit/erpplus/MainActivity;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .registers 6

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->this$0:Lin/ac/skit/erpplus/MainActivity;

    iput-object p2, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->$cleanName:Ljava/lang/String;

    iput-object p3, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->$shareTitle:Ljava/lang/String;

    iput-object p4, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->$htmlDoc:Ljava/lang/String;

    const/4 v0, 0x1

    invoke-direct {p0, v0}, Lkotlin/jvm/internal/Lambda;-><init>(I)V

    return-void
.end method


# virtual methods
.method public bridge synthetic invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .registers 3
    .param p1, "p1"    # Ljava/lang/Object;

    .line 194
    move-object v0, p1

    check-cast v0, [B

    invoke-virtual {p0, v0}, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->invoke([B)V

    sget-object v0, Lkotlin/Unit;->INSTANCE:Lkotlin/Unit;

    return-object v0
.end method

.method public final invoke([B)V
    .registers 7
    .param p1, "pdfBytes"    # [B

    .line 195
    if-eqz p1, :cond_18

    array-length v0, p1

    const/4 v1, 0x1

    if-nez v0, :cond_8

    move v0, v1

    goto :goto_9

    :cond_8
    const/4 v0, 0x0

    :goto_9
    xor-int/2addr v0, v1

    if-eqz v0, :cond_18

    .line 196
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->this$0:Lin/ac/skit/erpplus/MainActivity;

    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->$cleanName:Ljava/lang/String;

    const-string v2, "application/pdf"

    iget-object v3, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->$shareTitle:Ljava/lang/String;

    # invokes: Lin/ac/skit/erpplus/MainActivity;->shareBytesViaFileProvider([BLjava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    invoke-static {v0, p1, v1, v2, v3}, Lin/ac/skit/erpplus/MainActivity;->access$shareBytesViaFileProvider(Lin/ac/skit/erpplus/MainActivity;[BLjava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    goto :goto_4b

    .line 198
    :cond_18
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->$cleanName:Ljava/lang/String;

    const-string v1, ".pdf"

    check-cast v1, Ljava/lang/CharSequence;

    invoke-static {v0, v1}, Lkotlin/text/StringsKt;->removeSuffix(Ljava/lang/String;Ljava/lang/CharSequence;)Ljava/lang/String;

    move-result-object v0

    new-instance v1, Ljava/lang/StringBuilder;

    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    const-string v1, ".html"

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object v0

    .line 199
    .local v0, "htmlName":Ljava/lang/String;
    iget-object v1, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->this$0:Lin/ac/skit/erpplus/MainActivity;

    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->$htmlDoc:Ljava/lang/String;

    sget-object v3, Lkotlin/text/Charsets;->UTF_8:Ljava/nio/charset/Charset;

    invoke-virtual {v2, v3}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    move-result-object v2

    const-string v3, "getBytes(...)"

    invoke-static {v2, v3}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v3, "text/html"

    iget-object v4, p0, Lin/ac/skit/erpplus/MainActivity$AndroidBridge$shareHtmlAsPdf$1$1;->$shareTitle:Ljava/lang/String;

    # invokes: Lin/ac/skit/erpplus/MainActivity;->shareBytesViaFileProvider([BLjava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    invoke-static {v1, v2, v0, v3, v4}, Lin/ac/skit/erpplus/MainActivity;->access$shareBytesViaFileProvider(Lin/ac/skit/erpplus/MainActivity;[BLjava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 201
    .end local v0    # "htmlName":Ljava/lang/String;
    :goto_4b
    return-void
.end method
