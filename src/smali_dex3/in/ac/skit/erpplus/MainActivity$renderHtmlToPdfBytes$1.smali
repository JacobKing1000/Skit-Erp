.class public final Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;
.super Landroid/webkit/WebViewClient;
.source "MainActivity.kt"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lin/ac/skit/erpplus/MainActivity;->renderHtmlToPdfBytes(Ljava/lang/String;Lkotlin/jvm/functions/Function1;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000\u001d\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0010\u0002\n\u0000\n\u0002\u0018\u0002\n\u0000\n\u0002\u0010\u000e\n\u0000*\u0001\u0000\u0008\n\u0018\u00002\u00020\u0001J\u001c\u0010\u0002\u001a\u00020\u00032\u0008\u0010\u0004\u001a\u0004\u0018\u00010\u00052\u0008\u0010\u0006\u001a\u0004\u0018\u00010\u0007H\u0016\u00a8\u0006\u0008"
    }
    d2 = {
        "in/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1",
        "Landroid/webkit/WebViewClient;",
        "onPageFinished",
        "",
        "view",
        "Landroid/webkit/WebView;",
        "url",
        "",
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
.field final synthetic $completed:Lkotlin/jvm/internal/Ref$BooleanRef;

.field final synthetic $offscreen:Landroid/webkit/WebView;

.field final synthetic $onDone:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1<",
            "[B",
            "Lkotlin/Unit;",
            ">;"
        }
    .end annotation
.end field

.field final synthetic $renderW:I

.field final synthetic this$0:Lin/ac/skit/erpplus/MainActivity;


# direct methods
.method public static synthetic $r8$lambda$Zw2MzjWjzxuhBiVNUQ-oIsZTNgo(ILandroid/webkit/WebView;Lin/ac/skit/erpplus/MainActivity;Lkotlin/jvm/functions/Function1;)V
    .registers 4

    invoke-static {p0, p1, p2, p3}, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->onPageFinished$lambda$0(ILandroid/webkit/WebView;Lin/ac/skit/erpplus/MainActivity;Lkotlin/jvm/functions/Function1;)V

    return-void
.end method

.method constructor <init>(Lkotlin/jvm/internal/Ref$BooleanRef;Lin/ac/skit/erpplus/MainActivity;ILandroid/webkit/WebView;Lkotlin/jvm/functions/Function1;)V
    .registers 6
    .param p1, "$completed"    # Lkotlin/jvm/internal/Ref$BooleanRef;
    .param p2, "$receiver"    # Lin/ac/skit/erpplus/MainActivity;
    .param p3, "$renderW"    # I
    .param p4, "$offscreen"    # Landroid/webkit/WebView;
    .param p5, "$onDone"    # Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/internal/Ref$BooleanRef;",
            "Lin/ac/skit/erpplus/MainActivity;",
            "I",
            "Landroid/webkit/WebView;",
            "Lkotlin/jvm/functions/Function1<",
            "-[B",
            "Lkotlin/Unit;",
            ">;)V"
        }
    .end annotation

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$completed:Lkotlin/jvm/internal/Ref$BooleanRef;

    iput-object p2, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->this$0:Lin/ac/skit/erpplus/MainActivity;

    iput p3, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$renderW:I

    iput-object p4, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$offscreen:Landroid/webkit/WebView;

    iput-object p5, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$onDone:Lkotlin/jvm/functions/Function1;

    .line 277
    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V

    return-void
.end method

.method private static final onPageFinished$lambda$0(ILandroid/webkit/WebView;Lin/ac/skit/erpplus/MainActivity;Lkotlin/jvm/functions/Function1;)V
    .registers 21
    .param p0, "$renderW"    # I
    .param p1, "$offscreen"    # Landroid/webkit/WebView;
    .param p2, "this$0"    # Lin/ac/skit/erpplus/MainActivity;
    .param p3, "$onDone"    # Lkotlin/jvm/functions/Function1;

    move/from16 v1, p0

    move-object/from16 v2, p1

    move-object/from16 v3, p3

    const-string v4, "rootContainer"

    const-string v0, "$offscreen"

    invoke-static {v2, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "this$0"

    move-object/from16 v5, p2

    invoke-static {v5, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    const-string v0, "$onDone"

    invoke-static {v3, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullParameter(Ljava/lang/Object;Ljava/lang/String;)V

    .line 282
    nop

    .line 283
    const/high16 v0, 0x40000000    # 2.0f

    :try_start_1c
    invoke-static {v1, v0}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    move-result v0

    .line 284
    .local v0, "widthSpec":I
    const/4 v7, 0x0

    invoke-static {v7, v7}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    move-result v8

    .line 285
    .local v8, "heightSpec":I
    invoke-virtual {v2, v0, v8}, Landroid/webkit/WebView;->measure(II)V

    .line 286
    invoke-virtual/range {p1 .. p1}, Landroid/webkit/WebView;->getMeasuredHeight()I

    move-result v9

    const/16 v10, 0x258

    invoke-static {v10, v9}, Ljava/lang/Math;->max(II)I

    move-result v9

    .line 287
    .local v9, "contentH":I
    invoke-virtual {v2, v7, v7, v1, v9}, Landroid/webkit/WebView;->layout(IIII)V

    .line 289
    new-instance v7, Landroid/graphics/pdf/PdfDocument;

    invoke-direct {v7}, Landroid/graphics/pdf/PdfDocument;-><init>()V

    .line 290
    .local v7, "pdf":Landroid/graphics/pdf/PdfDocument;
    const/16 v10, 0x4f6

    .line 291
    .local v10, "pageH":I
    const/4 v11, 0x0

    .line 292
    .local v11, "y":I
    const/4 v12, 0x1

    .line 293
    .local v12, "pageNum":I
    :goto_3e
    if-ge v11, v9, :cond_82

    const/16 v13, 0x8

    if-gt v12, v13, :cond_82

    .line 294
    sub-int v13, v9, v11

    invoke-static {v10, v13}, Ljava/lang/Math;->min(II)I

    move-result v13

    .line 295
    .local v13, "sliceH":I
    new-instance v14, Landroid/graphics/pdf/PdfDocument$PageInfo$Builder;

    invoke-direct {v14, v1, v13, v12}, Landroid/graphics/pdf/PdfDocument$PageInfo$Builder;-><init>(III)V

    invoke-virtual {v14}, Landroid/graphics/pdf/PdfDocument$PageInfo$Builder;->create()Landroid/graphics/pdf/PdfDocument$PageInfo;

    move-result-object v14

    .line 296
    .local v14, "pageInfo":Landroid/graphics/pdf/PdfDocument$PageInfo;
    invoke-virtual {v7, v14}, Landroid/graphics/pdf/PdfDocument;->startPage(Landroid/graphics/pdf/PdfDocument$PageInfo;)Landroid/graphics/pdf/PdfDocument$Page;

    move-result-object v15

    .line 297
    .local v15, "page":Landroid/graphics/pdf/PdfDocument$Page;
    invoke-virtual {v15}, Landroid/graphics/pdf/PdfDocument$Page;->getCanvas()Landroid/graphics/Canvas;

    move-result-object v6

    move/from16 v16, v0

    .end local v0    # "widthSpec":I
    .local v16, "widthSpec":I
    const-string v0, "getCanvas(...)"

    invoke-static {v6, v0}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    move-object v0, v6

    .line 298
    .local v0, "canvas":Landroid/graphics/Canvas;
    const/4 v6, -0x1

    invoke-virtual {v0, v6}, Landroid/graphics/Canvas;->drawColor(I)V

    .line 299
    invoke-virtual {v0}, Landroid/graphics/Canvas;->save()I

    .line 300
    int-to-float v6, v11

    neg-float v6, v6

    const/4 v1, 0x0

    invoke-virtual {v0, v1, v6}, Landroid/graphics/Canvas;->translate(FF)V

    .line 301
    invoke-virtual {v2, v0}, Landroid/webkit/WebView;->draw(Landroid/graphics/Canvas;)V

    .line 302
    invoke-virtual {v0}, Landroid/graphics/Canvas;->restore()V

    .line 303
    invoke-virtual {v7, v15}, Landroid/graphics/pdf/PdfDocument;->finishPage(Landroid/graphics/pdf/PdfDocument$Page;)V

    .line 304
    add-int/2addr v11, v13

    .line 305
    nop

    .end local v0    # "canvas":Landroid/graphics/Canvas;
    .end local v13    # "sliceH":I
    .end local v14    # "pageInfo":Landroid/graphics/pdf/PdfDocument$PageInfo;
    .end local v15    # "page":Landroid/graphics/pdf/PdfDocument$Page;
    add-int/lit8 v12, v12, 0x1

    move/from16 v1, p0

    move/from16 v0, v16

    goto :goto_3e

    .line 293
    .end local v16    # "widthSpec":I
    .local v0, "widthSpec":I
    :cond_82
    move/from16 v16, v0

    .line 307
    .end local v0    # "widthSpec":I
    .restart local v16    # "widthSpec":I
    new-instance v0, Ljava/io/ByteArrayOutputStream;

    invoke-direct {v0}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 308
    .local v0, "bos":Ljava/io/ByteArrayOutputStream;
    move-object v1, v0

    check-cast v1, Ljava/io/OutputStream;

    invoke-virtual {v7, v1}, Landroid/graphics/pdf/PdfDocument;->writeTo(Ljava/io/OutputStream;)V

    .line 309
    invoke-virtual {v7}, Landroid/graphics/pdf/PdfDocument;->close()V

    .line 310
    # getter for: Lin/ac/skit/erpplus/MainActivity;->rootContainer:Landroid/widget/FrameLayout;
    invoke-static/range {p2 .. p2}, Lin/ac/skit/erpplus/MainActivity;->access$getRootContainer$p(Lin/ac/skit/erpplus/MainActivity;)Landroid/widget/FrameLayout;

    move-result-object v1

    if-nez v1, :cond_9c

    invoke-static {v4}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    const/4 v1, 0x0

    :cond_9c
    move-object v6, v2

    check-cast v6, Landroid/view/View;

    invoke-virtual {v1, v6}, Landroid/widget/FrameLayout;->removeView(Landroid/view/View;)V

    .line 311
    invoke-virtual/range {p1 .. p1}, Landroid/webkit/WebView;->destroy()V

    .line 312
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    move-result-object v1

    invoke-interface {v3, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_ac
    .catchall {:try_start_1c .. :try_end_ac} :catchall_ad

    goto :goto_c5

    .line 313
    .end local v0    # "bos":Ljava/io/ByteArrayOutputStream;
    .end local v7    # "pdf":Landroid/graphics/pdf/PdfDocument;
    .end local v8    # "heightSpec":I
    .end local v9    # "contentH":I
    .end local v10    # "pageH":I
    .end local v11    # "y":I
    .end local v12    # "pageNum":I
    .end local v16    # "widthSpec":I
    :catchall_ad
    move-exception v0

    .line 314
    .local v0, "_":Ljava/lang/Throwable;
    # getter for: Lin/ac/skit/erpplus/MainActivity;->rootContainer:Landroid/widget/FrameLayout;
    invoke-static/range {p2 .. p2}, Lin/ac/skit/erpplus/MainActivity;->access$getRootContainer$p(Lin/ac/skit/erpplus/MainActivity;)Landroid/widget/FrameLayout;

    move-result-object v1

    if-nez v1, :cond_b8

    invoke-static {v4}, Lkotlin/jvm/internal/Intrinsics;->throwUninitializedPropertyAccessException(Ljava/lang/String;)V

    const/4 v1, 0x0

    :cond_b8
    move-object v4, v2

    check-cast v4, Landroid/view/View;

    invoke-virtual {v1, v4}, Landroid/widget/FrameLayout;->removeView(Landroid/view/View;)V

    .line 315
    invoke-virtual/range {p1 .. p1}, Landroid/webkit/WebView;->destroy()V

    .line 316
    const/4 v1, 0x0

    invoke-interface {v3, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 318
    .end local v0    # "_":Ljava/lang/Throwable;
    :goto_c5
    return-void
.end method


# virtual methods
.method public onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V
    .registers 9
    .param p1, "view"    # Landroid/webkit/WebView;
    .param p2, "url"    # Ljava/lang/String;

    .line 279
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$completed:Lkotlin/jvm/internal/Ref$BooleanRef;

    iget-boolean v0, v0, Lkotlin/jvm/internal/Ref$BooleanRef;->element:Z

    if-eqz v0, :cond_7

    return-void

    .line 280
    :cond_7
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$completed:Lkotlin/jvm/internal/Ref$BooleanRef;

    const/4 v1, 0x1

    iput-boolean v1, v0, Lkotlin/jvm/internal/Ref$BooleanRef;->element:Z

    .line 281
    iget-object v0, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->this$0:Lin/ac/skit/erpplus/MainActivity;

    # getter for: Lin/ac/skit/erpplus/MainActivity;->mainHandler:Landroid/os/Handler;
    invoke-static {v0}, Lin/ac/skit/erpplus/MainActivity;->access$getMainHandler$p(Lin/ac/skit/erpplus/MainActivity;)Landroid/os/Handler;

    move-result-object v0

    iget v1, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$renderW:I

    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$offscreen:Landroid/webkit/WebView;

    iget-object v3, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->this$0:Lin/ac/skit/erpplus/MainActivity;

    iget-object v4, p0, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1;->$onDone:Lkotlin/jvm/functions/Function1;

    new-instance v5, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1$$ExternalSyntheticLambda0;

    invoke-direct {v5, v1, v2, v3, v4}, Lin/ac/skit/erpplus/MainActivity$renderHtmlToPdfBytes$1$$ExternalSyntheticLambda0;-><init>(ILandroid/webkit/WebView;Lin/ac/skit/erpplus/MainActivity;Lkotlin/jvm/functions/Function1;)V

    .line 318
    nop

    .line 281
    const-wide/16 v1, 0x104

    invoke-virtual {v0, v5, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 319
    return-void
.end method
