.class final Lin/ac/skit/erpplus/MainActivity$moduleScripts$2;
.super Lkotlin/jvm/internal/Lambda;
.source "MainActivity.kt"

# interfaces
.implements Lkotlin/jvm/functions/Function0;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lin/ac/skit/erpplus/MainActivity;-><init>()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x18
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lkotlin/jvm/internal/Lambda;",
        "Lkotlin/jvm/functions/Function0<",
        "Ljava/util/List<",
        "+",
        "Lkotlin/Pair<",
        "+",
        "Ljava/lang/String;",
        "+",
        "Ljava/lang/String;",
        ">;>;>;"
    }
.end annotation

.annotation system Ldalvik/annotation/SourceDebugExtension;
    value = "SMAP\nMainActivity.kt\nKotlin\n*S Kotlin\n*F\n+ 1 MainActivity.kt\nin/ac/skit/erpplus/MainActivity$moduleScripts$2\n+ 2 _Collections.kt\nkotlin/collections/CollectionsKt___CollectionsKt\n+ 3 fake.kt\nkotlin/jvm/internal/FakeKt\n*L\n1#1,548:1\n1549#2:549\n1620#2,2:550\n1622#2:553\n1#3:552\n*S KotlinDebug\n*F\n+ 1 MainActivity.kt\nin/ac/skit/erpplus/MainActivity$moduleScripts$2\n*L\n75#1:549\n75#1:550,2\n75#1:553\n*E\n"
.end annotation

.annotation runtime Lkotlin/Metadata;
    d1 = {
        "\u0000\u0010\n\u0000\n\u0002\u0010 \n\u0002\u0018\u0002\n\u0002\u0010\u000e\n\u0000\u0010\u0000\u001a\u0014\u0012\u0010\u0012\u000e\u0012\u0004\u0012\u00020\u0003\u0012\u0004\u0012\u00020\u00030\u00020\u0001H\n\u00a2\u0006\u0002\u0008\u0004"
    }
    d2 = {
        "<anonymous>",
        "",
        "Lkotlin/Pair;",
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
.field final synthetic this$0:Lin/ac/skit/erpplus/MainActivity;


# direct methods
.method constructor <init>(Lin/ac/skit/erpplus/MainActivity;)V
    .registers 3

    iput-object p1, p0, Lin/ac/skit/erpplus/MainActivity$moduleScripts$2;->this$0:Lin/ac/skit/erpplus/MainActivity;

    const/4 v0, 0x0

    invoke-direct {p0, v0}, Lkotlin/jvm/internal/Lambda;-><init>(I)V

    return-void
.end method


# virtual methods
.method public bridge synthetic invoke()Ljava/lang/Object;
    .registers 2

    .line 63
    invoke-virtual {p0}, Lin/ac/skit/erpplus/MainActivity$moduleScripts$2;->invoke()Ljava/util/List;

    move-result-object v0

    return-object v0
.end method

.method public final invoke()Ljava/util/List;
    .registers 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Lkotlin/Pair<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;>;"
        }
    .end annotation

    .line 65
    const/16 v0, 0x9

    new-array v0, v0, [Ljava/lang/String;

    const/4 v1, 0x0

    const-string v2, "erp/inject-styles.js"

    aput-object v2, v0, v1

    .line 66
    const-string v1, "erp/nav-config.js"

    const/4 v2, 0x1

    aput-object v1, v0, v2

    .line 65
    nop

    .line 67
    const-string v1, "erp/charts.js"

    const/4 v2, 0x2

    aput-object v1, v0, v2

    .line 65
    nop

    .line 68
    const-string v1, "erp/schedule-engine.js"

    const/4 v2, 0x3

    aput-object v1, v0, v2

    .line 65
    nop

    .line 69
    const-string v1, "erp/attendance-calc.js"

    const/4 v2, 0x4

    aput-object v1, v0, v2

    .line 65
    nop

    .line 70
    const-string v1, "erp/erp-parser.js"

    const/4 v2, 0x5

    aput-object v1, v0, v2

    .line 65
    nop

    .line 71
    const-string v1, "erp/views-core.js"

    const/4 v2, 0x6

    aput-object v1, v0, v2

    .line 65
    nop

    .line 72
    const-string v1, "erp/views-more.js"

    const/4 v2, 0x7

    aput-object v1, v0, v2

    .line 65
    nop

    .line 73
    const-string v1, "erp/app.js"

    const/16 v2, 0x8

    aput-object v1, v0, v2

    .line 65
    nop

    .line 64
    invoke-static {v0}, Lkotlin/collections/CollectionsKt;->listOf([Ljava/lang/Object;)Ljava/util/List;

    move-result-object v0

    .line 75
    .local v0, "files":Ljava/util/List;
    move-object v1, v0

    check-cast v1, Ljava/lang/Iterable;

    .local v1, "$this$map$iv":Ljava/lang/Iterable;
    iget-object v2, p0, Lin/ac/skit/erpplus/MainActivity$moduleScripts$2;->this$0:Lin/ac/skit/erpplus/MainActivity;

    const/4 v3, 0x0

    .line 549
    .local v3, "$i$f$map":I
    new-instance v4, Ljava/util/ArrayList;

    const/16 v5, 0xa

    invoke-static {v1, v5}, Lkotlin/collections/CollectionsKt;->collectionSizeOrDefault(Ljava/lang/Iterable;I)I

    move-result v5

    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    check-cast v4, Ljava/util/Collection;

    .local v4, "destination$iv$iv":Ljava/util/Collection;
    move-object v5, v1

    .local v5, "$this$mapTo$iv$iv":Ljava/lang/Iterable;
    const/4 v6, 0x0

    .line 550
    .local v6, "$i$f$mapTo":I
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    move-result-object v7

    :goto_57
    invoke-interface {v7}, Ljava/util/Iterator;->hasNext()Z

    move-result v8

    if-eqz v8, :cond_aa

    invoke-interface {v7}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    move-result-object v8

    .line 551
    .local v8, "item$iv$iv":Ljava/lang/Object;
    move-object v9, v8

    check-cast v9, Ljava/lang/String;

    .local v9, "path":Ljava/lang/String;
    const/4 v10, 0x0

    .line 76
    .local v10, "$i$a$-map-MainActivity$moduleScripts$2$1":I
    invoke-virtual {v2}, Lin/ac/skit/erpplus/MainActivity;->getAssets()Landroid/content/res/AssetManager;

    move-result-object v11

    invoke-virtual {v11, v9}, Landroid/content/res/AssetManager;->open(Ljava/lang/String;)Ljava/io/InputStream;

    move-result-object v11

    const-string v12, "open(...)"

    invoke-static {v11, v12}, Lkotlin/jvm/internal/Intrinsics;->checkNotNullExpressionValue(Ljava/lang/Object;Ljava/lang/String;)V

    sget-object v12, Lkotlin/text/Charsets;->UTF_8:Ljava/nio/charset/Charset;

    new-instance v13, Ljava/io/InputStreamReader;

    invoke-direct {v13, v11, v12}, Ljava/io/InputStreamReader;-><init>(Ljava/io/InputStream;Ljava/nio/charset/Charset;)V

    check-cast v13, Ljava/io/Reader;

    instance-of v11, v13, Ljava/io/BufferedReader;

    if-eqz v11, :cond_82

    check-cast v13, Ljava/io/BufferedReader;

    goto :goto_8a

    :cond_82
    new-instance v11, Ljava/io/BufferedReader;

    const/16 v12, 0x2000

    invoke-direct {v11, v13, v12}, Ljava/io/BufferedReader;-><init>(Ljava/io/Reader;I)V

    move-object v13, v11

    :goto_8a
    check-cast v13, Ljava/io/Closeable;

    :try_start_8c
    move-object v11, v13

    check-cast v11, Ljava/io/BufferedReader;

    .line 552
    .local v11, "it":Ljava/io/BufferedReader;
    const/4 v12, 0x0

    .line 76
    .local v12, "$i$a$-use-MainActivity$moduleScripts$2$1$1":I
    move-object v14, v11

    check-cast v14, Ljava/io/Reader;

    invoke-static {v14}, Lkotlin/io/TextStreamsKt;->readText(Ljava/io/Reader;)Ljava/lang/String;

    move-result-object v14
    :try_end_97
    .catchall {:try_start_8c .. :try_end_97} :catchall_a3

    .end local v11    # "it":Ljava/io/BufferedReader;
    .end local v12    # "$i$a$-use-MainActivity$moduleScripts$2$1$1":I
    const/4 v11, 0x0

    invoke-static {v13, v11}, Lkotlin/io/CloseableKt;->closeFinally(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    invoke-static {v9, v14}, Lkotlin/TuplesKt;->to(Ljava/lang/Object;Ljava/lang/Object;)Lkotlin/Pair;

    move-result-object v9

    .line 551
    .end local v9    # "path":Ljava/lang/String;
    .end local v10    # "$i$a$-map-MainActivity$moduleScripts$2$1":I
    invoke-interface {v4, v9}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    goto :goto_57

    .line 76
    .restart local v9    # "path":Ljava/lang/String;
    .restart local v10    # "$i$a$-map-MainActivity$moduleScripts$2$1":I
    :catchall_a3
    move-exception v2

    .end local v0    # "files":Ljava/util/List;
    .end local v1    # "$this$map$iv":Ljava/lang/Iterable;
    .end local v3    # "$i$f$map":I
    .end local v4    # "destination$iv$iv":Ljava/util/Collection;
    .end local v5    # "$this$mapTo$iv$iv":Ljava/lang/Iterable;
    .end local v6    # "$i$f$mapTo":I
    .end local v8    # "item$iv$iv":Ljava/lang/Object;
    .end local v9    # "path":Ljava/lang/String;
    .end local v10    # "$i$a$-map-MainActivity$moduleScripts$2$1":I
    :try_start_a4
    throw v2
    :try_end_a5
    .catchall {:try_start_a4 .. :try_end_a5} :catchall_a5

    .restart local v0    # "files":Ljava/util/List;
    .restart local v1    # "$this$map$iv":Ljava/lang/Iterable;
    .restart local v3    # "$i$f$map":I
    .restart local v4    # "destination$iv$iv":Ljava/util/Collection;
    .restart local v5    # "$this$mapTo$iv$iv":Ljava/lang/Iterable;
    .restart local v6    # "$i$f$mapTo":I
    .restart local v8    # "item$iv$iv":Ljava/lang/Object;
    .restart local v9    # "path":Ljava/lang/String;
    .restart local v10    # "$i$a$-map-MainActivity$moduleScripts$2$1":I
    :catchall_a5
    move-exception v7

    invoke-static {v13, v2}, Lkotlin/io/CloseableKt;->closeFinally(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    throw v7

    .line 553
    .end local v8    # "item$iv$iv":Ljava/lang/Object;
    .end local v9    # "path":Ljava/lang/String;
    .end local v10    # "$i$a$-map-MainActivity$moduleScripts$2$1":I
    :cond_aa
    nop

    .end local v4    # "destination$iv$iv":Ljava/util/Collection;
    .end local v5    # "$this$mapTo$iv$iv":Ljava/lang/Iterable;
    .end local v6    # "$i$f$mapTo":I
    move-object v2, v4

    check-cast v2, Ljava/util/List;

    .line 549
    nop

    .line 75
    .end local v1    # "$this$map$iv":Ljava/lang/Iterable;
    .end local v3    # "$i$f$map":I
    return-object v2
.end method
