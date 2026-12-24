.class public final Lin/ac/skit/erpplus/WidgetChartRenderer;
.super Ljava/lang/Object;

.method private static makePaint(IFZ)Landroid/text/TextPaint;
    .registers 5
    new-instance v0, Landroid/text/TextPaint;
    const/4 v1, 0x1
    invoke-direct {v0, v1}, Landroid/text/TextPaint;-><init>(I)V
    invoke-virtual {v0, p0}, Landroid/text/TextPaint;->setColor(I)V
    const/4 v1, 0x0
    cmpl-float v1, p1, v1
    if-lez v1, :no_sz
    invoke-virtual {v0, p1}, Landroid/text/TextPaint;->setTextSize(F)V
    :no_sz
    if-eqz p2, :no_bold
    sget-object v1, Landroid/graphics/Typeface;->DEFAULT_BOLD:Landroid/graphics/Typeface;
    invoke-virtual {v0, v1}, Landroid/text/TextPaint;->setTypeface(Landroid/graphics/Typeface;)Landroid/graphics/Typeface;
    :no_bold
    return-object v0
.end method

.method private static ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    .registers 4
    if-nez p0, :ok_s
    const-string v0, ""
    return-object v0
    :ok_s
    sget-object v0, Landroid/text/TextUtils$TruncateAt;->END:Landroid/text/TextUtils$TruncateAt;
    invoke-static {p0, p1, p2, v0}, Landroid/text/TextUtils;->ellipsize(Ljava/lang/CharSequence;Landroid/text/TextPaint;FLandroid/text/TextUtils$TruncateAt;)Ljava/lang/CharSequence;
    move-result-object v0
    invoke-interface {v0}, Ljava/lang/CharSequence;->toString()Ljava/lang/String;
    move-result-object v0
    return-object v0
.end method

.method private static drawRoundBg(Landroid/graphics/Canvas;FFII)V
    .registers 16
    new-instance v0, Landroid/graphics/Paint;
    const/4 v1, 0x1
    invoke-direct {v0, v1}, Landroid/graphics/Paint;-><init>(I)V
    new-instance v2, Landroid/graphics/LinearGradient;
    const/4 v3, 0x0
    const/4 v4, 0x0
    sget-object v9, Landroid/graphics/Shader$TileMode;->CLAMP:Landroid/graphics/Shader$TileMode;
    move v5, p1
    move v6, p2
    move v7, p3
    move v8, p4
    invoke-direct/range {v2 .. v9}, Landroid/graphics/LinearGradient;-><init>(FFFFIILandroid/graphics/Shader$TileMode;)V
    invoke-virtual {v0, v2}, Landroid/graphics/Paint;->setShader(Landroid/graphics/Shader;)Landroid/graphics/Shader;

    new-instance v1, Landroid/graphics/RectF;
    invoke-direct {v1, v3, v3, p1, p2}, Landroid/graphics/RectF;-><init>(FFFF)V
    const/high16 v2, 0x42300000    # 44.0f
    invoke-virtual {p0, v1, v2, v2, v0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    # Subtle glossy inner border
    new-instance v0, Landroid/graphics/Paint;
    const/4 v3, 0x1
    invoke-direct {v0, v3}, Landroid/graphics/Paint;-><init>(I)V
    sget-object v3, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;
    invoke-virtual {v0, v3}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V
    const/high16 v3, 0x40000000    # 2.0f
    invoke-virtual {v0, v3}, Landroid/graphics/Paint;->setStrokeWidth(F)V
    const v3, 0x30ffffff
    invoke-virtual {v0, v3}, Landroid/graphics/Paint;->setColor(I)V
    const/high16 v3, 0x3f800000    # 1.0f
    sub-float v4, p1, v3
    sub-float v5, p2, v3
    new-instance v6, Landroid/graphics/RectF;
    invoke-direct {v6, v3, v3, v4, v5}, Landroid/graphics/RectF;-><init>(FFFF)V
    const/high16 v3, 0x422c0000    # 43.0f
    invoke-virtual {p0, v6, v3, v3, v0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V
    return-void
.end method

.method private static slotColor(Ljava/lang/String;)I
    .registers 2
    const-string v0, "live"
    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-eqz v0, :chk_next
    const v0, 0xffef4444
    return v0
    :chk_next
    const-string v0, "next"
    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-eqz v0, :chk_end
    const v0, 0xfff59e0b
    return v0
    :chk_end
    const-string v0, "ended"
    invoke-virtual {v0, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z
    move-result v0
    if-eqz v0, :def_c
    const v0, 0xff10b981
    return v0
    :def_c
    const v0, 0xff38bdf8
    return v0
.end method

.method public static renderAttendance(Landroid/content/SharedPreferences;)Landroid/graphics/Bitmap;
    .registers 19
    const/16 v0, 0x2f8    # 760
    const/16 v1, 0x1a4    # 420
    sget-object v2, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;
    invoke-static {v0, v1, v2}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;
    move-result-object v0
    new-instance v1, Landroid/graphics/Canvas;
    invoke-direct {v1, v0}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    const/high16 v2, 0x443e0000    # 760.0f
    const/high16 v3, 0x43d20000    # 420.0f
    const v4, 0xff0b132b
    const v5, 0xff172554
    invoke-static {v1, v2, v3, v4, v5}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawRoundBg(Landroid/graphics/Canvas;FFII)V

    const-string v2, "attPct"
    const-string v3, "--%"
    move-object/from16 v14, p0
    invoke-interface {v14, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v2

    const-string v3, "attStatus"
    const-string v4, "Live Attendance"
    invoke-interface {v14, v3, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3

    const-string v4, "attSub"
    const-string v5, "Open SKIT ERP++ to sync"
    invoke-interface {v14, v4, v5}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v4

    const-string v5, "attPctNum"
    const/high16 v6, -0x40800000    # -1.0f
    invoke-interface {v14, v5, v6}, Landroid/content/SharedPreferences;->getFloat(Ljava/lang/String;F)F
    move-result v5

    const-string v6, "attThreshold"
    const/16 v7, 0x4b
    invoke-interface {v14, v6, v7}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I
    move-result v6

    const-string v7, "attAlert"
    const/4 v8, 0x0
    invoke-interface {v14, v7, v8}, Landroid/content/SharedPreferences;->getBoolean(Ljava/lang/String;Z)Z
    move-result v7

    # Header left
    const v8, 0xff93c5fd
    const/high16 v9, 0x41a00000    # 20.0f
    const/4 v10, 0x1
    invoke-static {v8, v9, v10}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v8
    const-string v9, "LIVE ATTENDANCE"
    const/high16 v10, 0x42080000    # 34.0f
    const/high16 v11, 0x42400000    # 48.0f
    invoke-virtual {v1, v9, v10, v11, v8}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Accent color based on alert / threshold
    if-eqz v7, :safe_clr
    const v8, 0xffef4444
    const v9, 0x33ef4444
    goto :got_clr
    :safe_clr
    const v8, 0xff10b981
    const v9, 0x3310b981
    :got_clr

    # Status Pill top-right
    new-instance v10, Landroid/text/TextPaint;
    const/4 v11, 0x1
    invoke-direct {v10, v11}, Landroid/text/TextPaint;-><init>(I)V
    invoke-virtual {v10, v9}, Landroid/text/TextPaint;->setColor(I)V
    new-instance v9, Landroid/graphics/RectF;
    const/high16 v11, 0x43a20000    # 324.0f
    const/high16 v12, 0x41c00000    # 24.0f
    const v13, 0x44358000    # 726.0f
    const/high16 v15, 0x42780000    # 62.0f
    invoke-direct {v9, v11, v12, v13, v15}, Landroid/graphics/RectF;-><init>(FFFF)V
    const/high16 v11, 0x41900000    # 18.0f
    invoke-virtual {v1, v9, v11, v11, v10}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    const/high16 v9, 0x41980000    # 19.0f
    const/4 v10, 0x1
    invoke-static {v8, v9, v10}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v9
    const/high16 v10, 0x43be0000    # 380.0f
    invoke-static {v3, v9, v10}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v3
    const/high16 v10, 0x43aa0000    # 340.0f
    const/high16 v11, 0x42480000    # 50.0f
    invoke-virtual {v1, v3, v10, v11, v9}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Clamp pct 0..100
    const/4 v3, 0x0
    cmpg-float v3, v5, v3
    if-gez v3, :pct_nonneg
    const/4 v5, 0x0
    :pct_nonneg
    const/high16 v3, 0x42c80000    # 100.0f
    cmpl-float v9, v5, v3
    if-lez v9, :pct_ok
    move v5, v3
    :pct_ok
    const/high16 v3, 0x43b40000    # 360.0f
    mul-float v9, v5, v3
    const/high16 v10, 0x42c80000    # 100.0f
    div-float/2addr v9, v10    # v9 = attSweep

    # Pie + Donut Chart (cx=165, cy=228, r=108 -> rect 57,120,273,336)
    new-instance v10, Landroid/graphics/RectF;
    const/high16 v11, 0x42640000    # 57.0f
    const/high16 v12, 0x42f00000    # 120.0f
    const v13, 0x43888000    # 273.0f
    const/high16 v15, 0x43a80000    # 336.0f
    invoke-direct {v10, v11, v12, v13, v15}, Landroid/graphics/RectF;-><init>(FFFF)V
    invoke-static {v1, v10, v9, v8}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawAttPieAndRing(Landroid/graphics/Canvas;Landroid/graphics/RectF;FI)V

    # Inner dark center circle so KPI reads crisply (cx=165, cy=228, r=76)
    const v11, 0xff0d1834
    const/4 v12, 0x0
    const/4 v13, 0x0
    invoke-static {v11, v12, v13}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v11
    const/high16 v12, 0x43250000    # 165.0f
    const/high16 v13, 0x43640000    # 228.0f
    const/high16 v15, 0x42980000    # 76.0f
    invoke-virtual {v1, v12, v13, v15, v11}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    # Center % text
    const/4 v11, -0x1
    const/high16 v12, 0x42180000    # 38.0f
    const/4 v13, 0x1
    invoke-static {v11, v12, v13}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v11
    sget-object v12, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;
    invoke-virtual {v11, v12}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V
    const/high16 v12, 0x43250000    # 165.0f
    const/high16 v13, 0x436b0000    # 235.0f
    invoke-virtual {v1, v2, v12, v13, v11}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Goal caption inside pie
    const v11, 0xff94a3b8
    const/high16 v12, 0x41900000    # 18.0f
    const/4 v13, 0x1
    invoke-static {v11, v12, v13}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v11
    sget-object v12, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;
    invoke-virtual {v11, v12}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V
    new-instance v12, Ljava/lang/StringBuilder;
    const-string v13, "Goal "
    invoke-direct {v12, v13}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V
    invoke-virtual {v12, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;
    const-string v13, "%"
    invoke-virtual {v12, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;
    move-result-object v12
    const/high16 v13, 0x43250000    # 165.0f
    const v15, 0x43838000    # 263.0f
    invoke-virtual {v1, v12, v13, v15, v11}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Right Column: Subject Breakdown Bar Chart
    const v11, 0xff94a3b8
    const/high16 v12, 0x41880000    # 17.0f
    const/4 v13, 0x1
    invoke-static {v11, v12, v13}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v11
    const-string v12, "SUBJECT BREAKDOWN"
    const/high16 v13, 0x43a20000    # 324.0f
    const/high16 v15, 0x42c40000    # 98.0f
    invoke-virtual {v1, v12, v13, v15, v11}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    const-string v11, "attSubjects"
    const-string v12, "[]"
    invoke-interface {v14, v11, v12}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v11
    invoke-static {v1, v11, v6, v5}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawSubjectBars(Landroid/graphics/Canvas;Ljava/lang/String;IF)V

    # Footer
    const v11, 0xffcbd5e1
    const/high16 v12, 0x41900000    # 18.0f
    const/4 v13, 0x0
    invoke-static {v11, v12, v13}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v11
    const/high16 v12, 0x43c80000    # 400.0f
    invoke-static {v4, v11, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v4
    const/high16 v12, 0x43a20000    # 324.0f
    const/high16 v13, 0x43c40000    # 392.0f
    invoke-virtual {v1, v4, v12, v13, v11}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    return-object v0
.end method

.method private static drawAttPieAndRing(Landroid/graphics/Canvas;Landroid/graphics/RectF;FI)V
    .registers 12
    # p0=canvas, p1=oval, p2=attSweep, p3=accentColor
    # 1. Absent pie wedge background (full 360)
    new-instance v5, Landroid/graphics/Paint;
    const/4 v0, 0x1
    invoke-direct {v5, v0}, Landroid/graphics/Paint;-><init>(I)V
    const v0, 0x33f43f5e
    invoke-virtual {v5, v0}, Landroid/graphics/Paint;->setColor(I)V
    const/high16 v2, -0x3d4c0000    # -90.0f
    const/high16 v3, 0x43b40000    # 360.0f
    const/4 v4, 0x1
    move-object v0, p0
    move-object v1, p1
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    # 2. Present pie wedge
    const v0, 0xffffff
    and-int/2addr v0, p3
    const/high16 v1, 0x44000000    # 0x44000000 alpha
    or-int/2addr v0, v1
    invoke-virtual {v5, v0}, Landroid/graphics/Paint;->setColor(I)V
    move-object v0, p0
    move-object v1, p1
    move v3, p2
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    # 3. Donut track stroke
    sget-object v0, Landroid/graphics/Paint$Style;->STROKE:Landroid/graphics/Paint$Style;
    invoke-virtual {v5, v0}, Landroid/graphics/Paint;->setStyle(Landroid/graphics/Paint$Style;)V
    const/high16 v0, 0x41a00000    # 20.0f
    invoke-virtual {v5, v0}, Landroid/graphics/Paint;->setStrokeWidth(F)V
    const v0, 0x30ffffff
    invoke-virtual {v5, v0}, Landroid/graphics/Paint;->setColor(I)V
    const/high16 v3, 0x43b40000    # 360.0f
    const/4 v4, 0x0
    move-object v0, p0
    move-object v1, p1
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    # 4. Donut fill arc
    const/4 v0, 0x0
    cmpl-float v0, p2, v0
    if-lez v0, :done_ring
    sget-object v0, Landroid/graphics/Paint$Cap;->ROUND:Landroid/graphics/Paint$Cap;
    invoke-virtual {v5, v0}, Landroid/graphics/Paint;->setStrokeCap(Landroid/graphics/Paint$Cap;)V
    invoke-virtual {v5, p3}, Landroid/graphics/Paint;->setColor(I)V
    move-object v0, p0
    move-object v1, p1
    move v3, p2
    invoke-virtual/range {v0 .. v5}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V
    :done_ring
    return-void
.end method

.method private static drawSubjectBars(Landroid/graphics/Canvas;Ljava/lang/String;IF)V
    .registers 16
    # v0..v11 locals, v12=p0(canvas), v13=p1(json), v14=p2(thresh), v15=p3(pct)
    # Wait: p0..p3 are ALWAYS the last 4 regs, i.e. v12..v15! All <= 15!
    # So we use ONLY v0..v11 as locals!
    :try_start_0
    new-instance v0, Lorg/json/JSONArray;
    invoke-direct {v0, p1}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :fallback_arr
    goto :have_arr
    :fallback_arr
    new-instance v0, Lorg/json/JSONArray;
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V
    :have_arr
    invoke-virtual {v0}, Lorg/json/JSONArray;->length()I
    move-result v1
    if-nez v1, :has_subs
    # Fallback bar for Aggregate
    new-instance v2, Lorg/json/JSONObject;
    invoke-direct {v2}, Lorg/json/JSONObject;-><init>()V
    const-string v3, "n"
    const-string v4, "Overall Aggregate"
    invoke-virtual {v2, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;
    const-string v3, "p"
    float-to-double v4, p3
    invoke-virtual {v2, v3, v4, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;D)Lorg/json/JSONObject;
    invoke-virtual {v0, v2}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;
    const/4 v1, 0x1
    :has_subs
    const/4 v2, 0x4
    if-le v1, v2, :cnt_ok
    move v1, v2
    :cnt_ok
    const/4 v2, 0x0    # i
    const/high16 v3, 0x43040000    # y = 132.0f
    :loop_sub
    if-ge v2, v1, :done_sub
    invoke-virtual {v0, v2}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;
    move-result-object v4
    if-eqz v4, :next_sub
    const-string v5, "n"
    const-string v6, "Subject"
    invoke-virtual {v4, v5, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v5
    const-string v6, "p"
    const-wide/16 v7, 0x0
    invoke-virtual {v4, v6, v7, v8}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D
    move-result-wide v6
    double-to-float v4, v6
    const/4 v6, 0x0
    cmpg-float v7, v4, v6
    if-gez v7, :p_nn
    move v4, v6
    :p_nn
    const/high16 v6, 0x42c80000    # 100.0f
    cmpl-float v7, v4, v6
    if-lez v7, :p_cap
    move v4, v6
    :p_cap

    # Label
    const/4 v6, -0x1
    const/high16 v7, 0x41a80000    # 21.0f
    const/4 v8, 0x1
    invoke-static {v6, v7, v8}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v6
    const/high16 v7, 0x43960000    # 300.0f
    invoke-static {v5, v6, v7}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v5
    const/high16 v7, 0x43a20000    # 324.0f
    invoke-virtual {p0, v5, v7, v3, v6}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Pct color
    int-to-float v5, p2
    cmpg-float v5, v4, v5
    if-gez v5, :sub_safe
    const v5, 0xfff43f5e
    goto :got_sub_c
    :sub_safe
    const v5, 0xff10b981
    :got_sub_c
    const/high16 v6, 0x41a80000    # 21.0f
    const/4 v7, 0x1
    invoke-static {v5, v6, v7}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v6
    sget-object v7, Landroid/graphics/Paint$Align;->RIGHT:Landroid/graphics/Paint$Align;
    invoke-virtual {v6, v7}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V
    new-instance v7, Ljava/lang/StringBuilder;
    invoke-direct {v7}, Ljava/lang/StringBuilder;-><init>()V
    invoke-static {v4}, Ljava/lang/Math;->round(F)I
    move-result v8
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;
    const-string v8, "%"
    invoke-virtual {v7, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;
    move-result-object v7
    const v8, 0x44358000    # 726.0f
    invoke-virtual {p0, v7, v8, v3, v6}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Track Rect: x=324..726 (w=402), y+10 .. y+24
    const/high16 v6, 0x41200000    # 10.0f
    add-float/2addr v6, v3
    const/high16 v7, 0x41c00000    # 24.0f
    add-float/2addr v7, v3
    new-instance v8, Landroid/graphics/RectF;
    const/high16 v9, 0x43a20000    # 324.0f
    const v10, 0x44358000    # 726.0f
    invoke-direct {v8, v9, v6, v10, v7}, Landroid/graphics/RectF;-><init>(FFFF)V
    const v10, 0x26ffffff
    const/4 v11, 0x0
    invoke-static {v10, v11, v11}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const/high16 v11, 0x40e00000    # 7.0f
    invoke-virtual {p0, v8, v11, v11, v10}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    # Fill Rect
    const/high16 v8, 0x43c90000    # 402.0f
    mul-float/2addr v8, v4
    const/high16 v10, 0x42c80000    # 100.0f
    div-float/2addr v8, v10
    add-float/2addr v8, v9
    const/high16 v10, 0x43a90000    # min 338.0f
    cmpg-float v11, v8, v10
    if-gez v11, :fill_w_ok
    move v8, v10
    :fill_w_ok
    new-instance v10, Landroid/graphics/RectF;
    invoke-direct {v10, v9, v6, v8, v7}, Landroid/graphics/RectF;-><init>(FFFF)V
    const/4 v8, 0x0
    invoke-static {v5, v8, v8}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v5
    const/high16 v8, 0x40e00000    # 7.0f
    invoke-virtual {p0, v10, v8, v8, v5}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    # Threshold marker line (uses v4..v9 for drawLine range)
    int-to-float v5, p2
    const/high16 v8, 0x43c90000    # 402.0f
    mul-float/2addr v5, v8
    const/high16 v8, 0x42c80000    # 100.0f
    div-float/2addr v5, v8
    const/high16 v8, 0x43a20000    # 324.0f
    add-float/2addr v5, v8
    const v8, 0x99ffffff
    const/4 v9, 0x0
    invoke-static {v8, v9, v9}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v9
    const/high16 v8, 0x40000000    # 2.0f
    invoke-virtual {v9, v8}, Landroid/text/TextPaint;->setStrokeWidth(F)V
    const/high16 v8, 0x40400000    # 3.0f
    sub-float/2addr v6, v8
    add-float v8, v7, v8
    move-object v4, p0
    move v7, v5
    invoke-virtual/range {v4 .. v9}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V

    :next_sub
    const/high16 v4, 0x427c0000    # 63.0f
    add-float/2addr v3, v4
    add-int/lit8 v2, v2, 0x1
    goto :loop_sub
    :done_sub
    return-void
.end method

.method public static renderNextClass(Landroid/content/SharedPreferences;)Landroid/graphics/Bitmap;
    .registers 17
    move-object/from16 v15, p0
    const/16 v0, 0x2f8    # 760
    const/16 v1, 0x17c    # 380
    sget-object v2, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;
    invoke-static {v0, v1, v2}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;
    move-result-object v0
    new-instance v1, Landroid/graphics/Canvas;
    invoke-direct {v1, v0}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    const/high16 v2, 0x443e0000    # 760.0f
    const/high16 v3, 0x43be0000    # 380.0f
    const v4, 0xff09152b
    const v5, 0xff162044
    invoke-static {v1, v2, v3, v4, v5}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawRoundBg(Landroid/graphics/Canvas;FFII)V

    const-string v2, "ncBadge"
    const-string v3, "NEXT CLASSROOM"
    invoke-interface {v15, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v2

    const-string v3, "ncSubject"
    const-string v4, "No upcoming class"
    invoke-interface {v15, v3, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3

    const-string v4, "ncRoom"
    const-string v5, "Venue: -"
    invoke-interface {v15, v4, v5}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v4

    const-string v5, "ncTime"
    const-string v6, "Open SKIT ERP++ to sync"
    invoke-interface {v15, v5, v6}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v5

    const-string v6, "ncRingPct"
    const/4 v7, 0x0
    invoke-interface {v15, v6, v7}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I
    move-result v6

    const-string v7, "ncRingLabel"
    const-string v8, "0/0"
    invoke-interface {v15, v7, v8}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v7

    const-string v8, "ncDots"
    const-string v9, "[]"
    invoke-interface {v15, v8, v9}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v8

    # Determine badge accent color
    const-string v9, "LIVE"
    invoke-virtual {v2, v9}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z
    move-result v9
    if-eqz v9, :chk_in
    const v9, 0xffef4444
    const v10, 0x33ef4444
    goto :got_nc_c
    :chk_in
    const-string v9, "MIN"
    invoke-virtual {v2, v9}, Ljava/lang/String;->contains(Ljava/lang/CharSequence;)Z
    move-result v9
    if-eqz v9, :def_nc_c
    const v9, 0xfff59e0b
    const v10, 0x33f59e0b
    goto :got_nc_c
    :def_nc_c
    const v9, 0xff38bdf8
    const v10, 0x3338bdf8
    :got_nc_c

    # Top-left status pill (32, 26 .. 280, 64)
    new-instance v11, Landroid/graphics/RectF;
    const/high16 v12, 0x42000000    # 32.0f
    const/high16 v13, 0x41d00000    # 26.0f
    const/high16 v14, 0x438c0000    # 280.0f
    const/high16 v15, 0x42800000    # 64.0f
    invoke-direct {v11, v12, v13, v14, v15}, Landroid/graphics/RectF;-><init>(FFFF)V
    invoke-static {v1, v11, v10}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawPillRect(Landroid/graphics/Canvas;Landroid/graphics/RectF;I)V

    const/high16 v10, 0x41980000    # 19.0f
    const/4 v11, 0x1
    invoke-static {v9, v10, v11}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const/high16 v11, 0x43600000    # 224.0f
    invoke-static {v2, v10, v11}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v2
    const/high16 v11, 0x42400000    # 48.0f
    const/high16 v12, 0x42500000    # 52.0f
    invoke-virtual {v1, v2, v11, v12, v10}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Left Progress Ring (cx=134, cy=178, r=74 -> rect 60,104,208,252)
    new-instance v10, Landroid/graphics/RectF;
    const/high16 v11, 0x42700000    # 60.0f
    const/high16 v12, 0x42d00000    # 104.0f
    const/high16 v13, 0x43500000    # 208.0f
    const/high16 v14, 0x437c0000    # 252.0f
    invoke-direct {v10, v11, v12, v13, v14}, Landroid/graphics/RectF;-><init>(FFFF)V
    int-to-float v11, v6
    const/high16 v12, 0x43b40000    # 360.0f
    mul-float/2addr v11, v12
    const/high16 v12, 0x42c80000    # 100.0f
    div-float/2addr v11, v12
    invoke-static {v1, v10, v11, v9}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawAttPieAndRing(Landroid/graphics/Canvas;Landroid/graphics/RectF;FI)V

    const v10, 0xff0d1834
    const/4 v11, 0x0
    const/4 v12, 0x0
    invoke-static {v10, v11, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const/high16 v11, 0x43060000    # 134.0f
    const/high16 v12, 0x43320000    # 178.0f
    const/high16 v13, 0x42500000    # 52.0f
    invoke-virtual {v1, v11, v12, v13, v10}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    const/4 v10, -0x1
    const/high16 v11, 0x41f00000    # 30.0f
    const/4 v12, 0x1
    invoke-static {v10, v11, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    sget-object v11, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;
    invoke-virtual {v10, v11}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V
    const/high16 v11, 0x43060000    # 134.0f
    const/high16 v12, 0x43370000    # 183.0f
    invoke-virtual {v1, v7, v11, v12, v10}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    const v10, 0xff94a3b8
    const/high16 v11, 0x41700000    # 15.0f
    const/4 v12, 0x1
    invoke-static {v10, v11, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    sget-object v11, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;
    invoke-virtual {v10, v11}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V
    const-string v11, "TODAY"
    const/high16 v12, 0x43060000    # 134.0f
    const/high16 v13, 0x43500000    # 208.0f
    invoke-virtual {v1, v11, v12, v13, v10}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Right Details: Subject (x=246, y=138)
    const/4 v10, -0x1
    const/high16 v11, 0x42000000    # 32.0f
    const/4 v12, 0x1
    invoke-static {v10, v11, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const/high16 v11, 0x43ef0000    # 478.0f
    invoke-static {v3, v10, v11}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v3
    const/high16 v11, 0x43760000    # 246.0f
    const/high16 v12, 0x430a0000    # 138.0f
    invoke-virtual {v1, v3, v11, v12, v10}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Venue Pill (246, 158 .. 560, 204)
    new-instance v11, Landroid/graphics/RectF;
    const/high16 v12, 0x43760000    # 246.0f
    const/high16 v13, 0x431e0000    # 158.0f
    const/high16 v14, 0x440c0000    # 560.0f
    const/high16 v10, 0x434c0000    # 204.0f
    invoke-direct {v11, v12, v13, v14, v10}, Landroid/graphics/RectF;-><init>(FFFF)V
    const v10, 0x2a10b981
    const/4 v12, 0x0
    invoke-static {v10, v12, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const/high16 v12, 0x41800000    # 16.0f
    invoke-virtual {v1, v11, v12, v12, v10}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    const v10, 0xff34d399
    const/high16 v11, 0x41b80000    # 23.0f
    const/4 v12, 0x1
    invoke-static {v10, v11, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const/high16 v11, 0x43910000    # 290.0f
    invoke-static {v4, v10, v11}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v4
    const/high16 v11, 0x43840000    # 264.0f
    const/high16 v12, 0x433f0000    # 191.0f
    invoke-virtual {v1, v4, v11, v12, v10}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Time + Faculty
    const v10, 0xffcbd5e1
    const/high16 v11, 0x41a80000    # 21.0f
    const/4 v12, 0x0
    invoke-static {v10, v11, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const/high16 v11, 0x43ef0000    # 478.0f
    invoke-static {v5, v10, v11}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v5
    const/high16 v11, 0x43760000    # 246.0f
    const/high16 v12, 0x43720000    # 242.0f
    invoke-virtual {v1, v5, v11, v12, v10}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Bottom Day Slot Progress Bar Strip
    const v10, 0xff94a3b8
    const/high16 v11, 0x41800000    # 16.0f
    const/4 v12, 0x1
    invoke-static {v10, v11, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const-string v11, "DAY SLOT TIMELINE"
    const/high16 v12, 0x42000000    # 32.0f
    const/high16 v13, 0x43960000    # 300.0f
    invoke-virtual {v1, v11, v12, v13, v10}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    invoke-static {v1, v8}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawNextClassStrip(Landroid/graphics/Canvas;Ljava/lang/String;)V

    return-object v0
.end method

.method private static drawNextClassStrip(Landroid/graphics/Canvas;Ljava/lang/String;)V
    .registers 14
    :try_start_0
    new-instance v0, Lorg/json/JSONArray;
    invoke-direct {v0, p1}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :fb_d
    goto :ok_d
    :fb_d
    new-instance v0, Lorg/json/JSONArray;
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V
    :ok_d
    invoke-virtual {v0}, Lorg/json/JSONArray;->length()I
    move-result v1
    if-gtz v1, :has_segs
    new-instance v2, Landroid/graphics/RectF;
    const/high16 v3, 0x42000000    # 32.0f
    const/high16 v4, 0x43a00000    # 320.0f
    const/high16 v5, 0x44360000    # 728.0f
    const/high16 v6, 0x43aa0000    # 340.0f
    invoke-direct {v2, v3, v4, v5, v6}, Landroid/graphics/RectF;-><init>(FFFF)V
    const v3, 0x22ffffff
    const/4 v4, 0x0
    const/4 v5, 0x0
    invoke-static {v3, v4, v5}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v3
    const/high16 v4, 0x41200000    # 10.0f
    invoke-virtual {p0, v2, v4, v4, v3}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V
    return-void

    :has_segs
    const/16 v2, 0x8
    if-le v1, v2, :seg_ok
    move v1, v2
    :seg_ok
    # total width 696 = 728 - 32; gap = 10; segW = (696 - (n-1)*10) / n
    add-int/lit8 v2, v1, -0x1
    mul-int/lit8 v2, v2, 0xa
    rsub-int v2, v2, 0x2b8    # 696 - gaps
    int-to-float v2, v2
    int-to-float v3, v1
    div-float/2addr v2, v3    # v2 = segW
    const/high16 v3, 0x42000000    # x = 32.0f
    const/4 v4, 0x0
    :loop_seg
    if-ge v4, v1, :done_seg
    const-string v5, "later"
    invoke-virtual {v0, v4, v5}, Lorg/json/JSONArray;->optString(ILjava/lang/String;)Ljava/lang/String;
    move-result-object v5
    invoke-static {v5}, Lin/ac/skit/erpplus/WidgetChartRenderer;->slotColor(Ljava/lang/String;)I
    move-result v5
    const/4 v6, 0x0
    const/4 v7, 0x0
    invoke-static {v5, v6, v7}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v5
    add-float v6, v3, v2
    new-instance v7, Landroid/graphics/RectF;
    const/high16 v8, 0x43a00000    # 320.0f
    const/high16 v9, 0x43aa0000    # 340.0f
    invoke-direct {v7, v3, v8, v6, v9}, Landroid/graphics/RectF;-><init>(FFFF)V
    const/high16 v8, 0x41200000    # 10.0f
    invoke-virtual {p0, v7, v8, v8, v5}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V
    const/high16 v5, 0x41200000    # 10.0f
    add-float v3, v6, v5
    add-int/lit8 v4, v4, 0x1
    goto :loop_seg
    :done_seg
    return-void
.end method

.method public static renderTimetable(Landroid/content/SharedPreferences;)Landroid/graphics/Bitmap;
    .registers 16
    const/16 v0, 0x348    # 840
    const/16 v1, 0x1cc    # 460
    sget-object v2, Landroid/graphics/Bitmap$Config;->ARGB_8888:Landroid/graphics/Bitmap$Config;
    invoke-static {v0, v1, v2}, Landroid/graphics/Bitmap;->createBitmap(IILandroid/graphics/Bitmap$Config;)Landroid/graphics/Bitmap;
    move-result-object v0
    new-instance v1, Landroid/graphics/Canvas;
    invoke-direct {v1, v0}, Landroid/graphics/Canvas;-><init>(Landroid/graphics/Bitmap;)V

    const/high16 v2, 0x44520000    # 840.0f
    const/high16 v3, 0x43e60000    # 460.0f
    const v4, 0xff090e1c
    const v5, 0xff131c36
    invoke-static {v1, v2, v3, v4, v5}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawRoundBg(Landroid/graphics/Canvas;FFII)V

    const-string v2, "ttTitle"
    const-string v3, "Today Timetable"
    invoke-interface {p0, v2, v3}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v2

    const-string v3, "ttSub"
    const-string v4, "SKIT ERP++"
    invoke-interface {p0, v3, v4}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3

    const-string v4, "ttBody"
    const-string v5, "Open SKIT ERP++ to sync classes"
    invoke-interface {p0, v4, v5}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v4

    const-string v5, "ttSlots"
    const-string v6, "[]"
    invoke-interface {p0, v5, v6}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v5

    const-string v6, "ttBars"
    const-string v7, "[]"
    invoke-interface {p0, v6, v7}, Landroid/content/SharedPreferences;->getString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v6

    # Header
    const/4 v7, -0x1
    const/high16 v8, 0x41e00000    # 28.0f
    const/4 v9, 0x1
    invoke-static {v7, v8, v9}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v7
    const/high16 v8, 0x43dc0000    # 440.0f
    invoke-static {v2, v7, v8}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v2
    const/high16 v8, 0x42080000    # 34.0f
    const/high16 v9, 0x42500000    # 52.0f
    invoke-virtual {v1, v2, v8, v9, v7}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    const v7, 0xff60a5fa
    const/high16 v8, 0x41980000    # 19.0f
    const/4 v9, 0x1
    invoke-static {v7, v8, v9}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v7
    sget-object v8, Landroid/graphics/Paint$Align;->RIGHT:Landroid/graphics/Paint$Align;
    invoke-virtual {v7, v8}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V
    const v8, 0x44498000    # 806.0f
    const/high16 v9, 0x42500000    # 52.0f
    invoke-virtual {v1, v3, v8, v9, v7}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Divider line
    const v7, 0x22ffffff
    const/4 v8, 0x0
    const/4 v9, 0x0
    invoke-static {v7, v8, v9}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v12
    const/high16 v7, 0x40000000    # 2.0f
    invoke-virtual {v12, v7}, Landroid/text/TextPaint;->setStrokeWidth(F)V
    const/high16 v8, 0x42080000    # 34.0f
    const/high16 v9, 0x42900000    # 72.0f
    const v10, 0x44498000    # 806.0f
    const/high16 v11, 0x42900000    # 72.0f
    move-object v7, v1
    invoke-virtual/range {v7 .. v12}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V
    invoke-static {v1, v5, v4}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawTimetableSlots(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;)V
    invoke-static {v1, p0, v6}, Lin/ac/skit/erpplus/WidgetChartRenderer;->drawWeeklyBarCard(Landroid/graphics/Canvas;Landroid/content/SharedPreferences;Ljava/lang/String;)V

    return-object v0
.end method

.method private static drawTimetableSlots(Landroid/graphics/Canvas;Ljava/lang/String;Ljava/lang/String;)V
    .registers 16
    :try_start_0
    new-instance v0, Lorg/json/JSONArray;
    invoke-direct {v0, p1}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :fb_s
    goto :ok_s
    :fb_s
    new-instance v0, Lorg/json/JSONArray;
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V
    :ok_s
    invoke-virtual {v0}, Lorg/json/JSONArray;->length()I
    move-result v1
    if-gtz v1, :has_slots
    const v2, 0xffcbd5e1
    const/high16 v3, 0x41b00000    # 22.0f
    const/4 v4, 0x0
    invoke-static {v2, v3, v4}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v2
    const/high16 v3, 0x43dc0000    # 440.0f
    invoke-static {p2, v2, v3}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v3
    const/high16 v4, 0x42080000    # 34.0f
    const/high16 v5, 0x43020000    # 130.0f
    invoke-virtual {p0, v3, v4, v5, v2}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V
    return-void

    :has_slots
    const/4 v2, 0x5
    if-le v1, v2, :sl_ok
    move v1, v2
    :sl_ok
    # Vertical connector line x=48
    const/4 v2, 0x1
    if-le v1, v2, :no_line
    const v2, 0x33ffffff
    const/4 v3, 0x0
    const/4 v4, 0x0
    invoke-static {v2, v3, v4}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v10
    const/high16 v2, 0x40400000    # 3.0f
    invoke-virtual {v10, v2}, Landroid/text/TextPaint;->setStrokeWidth(F)V
    add-int/lit8 v2, v1, -0x1
    mul-int/lit8 v2, v2, 0x46    # 70px step
    add-int/lit8 v2, v2, 0x74    # 116 + step*(n-1)
    int-to-float v9, v2
    const/high16 v6, 0x42400000    # 48.0f
    const/high16 v7, 0x42e80000    # 116.0f
    const/high16 v8, 0x42400000    # 48.0f
    move-object v5, p0
    invoke-virtual/range {v5 .. v10}, Landroid/graphics/Canvas;->drawLine(FFFFLandroid/graphics/Paint;)V
    :no_line

    const/4 v2, 0x0
    const/high16 v3, 0x42e80000    # y = 116.0f
    :loop_sl
    if-ge v2, v1, :done_sl
    invoke-virtual {v0, v2}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;
    move-result-object v4
    if-eqz v4, :next_sl
    const-string v5, "st"
    const-string v6, "later"
    invoke-virtual {v4, v5, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v5
    invoke-static {v5}, Lin/ac/skit/erpplus/WidgetChartRenderer;->slotColor(Ljava/lang/String;)I
    move-result v5

    # Node dot
    const/4 v6, 0x0
    const/4 v7, 0x0
    invoke-static {v5, v6, v7}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v5
    const/high16 v6, 0x42400000    # 48.0f
    const/high16 v7, 0x41100000    # 9.0f
    invoke-virtual {p0, v6, v3, v7, v5}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    # Time + Room
    const-string v5, "t"
    const-string v6, ""
    invoke-virtual {v4, v5, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v5
    const-string v6, "r"
    const-string v7, ""
    invoke-virtual {v4, v6, v7}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v6
    invoke-virtual {v6}, Ljava/lang/String;->length()I
    move-result v7
    if-lez v7, :no_rm
    new-instance v7, Ljava/lang/StringBuilder;
    invoke-direct {v7, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V
    const-string v5, " · "
    invoke-virtual {v7, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;
    move-result-object v5
    :no_rm
    const v6, 0xff93c5fd
    const/high16 v7, 0x41880000    # 17.0f
    const/4 v8, 0x1
    invoke-static {v6, v7, v8}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v6
    const/high16 v7, 0x43ca0000    # 404.0f
    invoke-static {v5, v6, v7}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v5
    const/high16 v7, 0x42900000    # 72.0f
    const/high16 v8, 0x40e00000    # 7.0f
    sub-float v8, v3, v8
    invoke-virtual {p0, v5, v7, v8, v6}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Subject
    const-string v5, "s"
    const-string v6, "Class"
    invoke-virtual {v4, v5, v6}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v4
    const/4 v5, -0x1
    const/high16 v6, 0x41a80000    # 21.0f
    const/4 v7, 0x1
    invoke-static {v5, v6, v7}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v5
    const/high16 v6, 0x43ca0000    # 404.0f
    invoke-static {v4, v5, v6}, Lin/ac/skit/erpplus/WidgetChartRenderer;->ellipsize(Ljava/lang/String;Landroid/text/TextPaint;F)Ljava/lang/String;
    move-result-object v4
    const/high16 v6, 0x42900000    # 72.0f
    const/high16 v7, 0x41900000    # 18.0f
    add-float/2addr v7, v3
    invoke-virtual {p0, v4, v6, v7, v5}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    :next_sl
    const/high16 v4, 0x428c0000    # 70.0f
    add-float/2addr v3, v4
    add-int/lit8 v2, v2, 0x1
    goto :loop_sl
    :done_sl
    return-void
.end method

.method private static drawWeeklyBarCard(Landroid/graphics/Canvas;Landroid/content/SharedPreferences;Ljava/lang/String;)V
    .registers 16
    # Right inset card (504, 92 .. 810, 428)
    new-instance v0, Landroid/graphics/RectF;
    const/high16 v1, 0x43fc0000    # 504.0f
    const/high16 v2, 0x42b80000    # 92.0f
    const v3, 0x444a8000    # 810.0f
    const/high16 v4, 0x43d60000    # 428.0f
    invoke-direct {v0, v1, v2, v3, v4}, Landroid/graphics/RectF;-><init>(FFFF)V
    const v1, 0x14ffffff
    const/4 v2, 0x0
    const/4 v3, 0x0
    invoke-static {v1, v2, v3}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v1
    const/high16 v2, 0x41c00000    # 24.0f
    invoke-virtual {p0, v0, v2, v2, v1}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    const v0, 0xff94a3b8
    const/high16 v1, 0x41880000    # 17.0f
    const/4 v2, 0x1
    invoke-static {v0, v1, v2}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v0
    const-string v1, "WEEKLY HOURS"
    const/high16 v2, 0x44030000    # 524.0f
    const/high16 v3, 0x42fa0000    # 125.0f
    invoke-virtual {p0, v1, v2, v3, v0}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    :try_start_0
    new-instance v0, Lorg/json/JSONArray;
    invoke-direct {v0, p2}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :fb_b
    goto :ok_b
    :fb_b
    new-instance v0, Lorg/json/JSONArray;
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V
    :ok_b
    invoke-virtual {v0}, Lorg/json/JSONArray;->length()I
    move-result v1
    const/4 v2, 0x6
    if-le v1, v2, :cnt_b_ok
    move v1, v2
    :cnt_b_ok
    # Find maxHours
    const/high16 v2, 0x40c00000    # min 6.0f
    const/4 v3, 0x0
    :loop_mx
    if-ge v3, v1, :done_mx
    invoke-virtual {v0, v3}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;
    move-result-object v4
    if-eqz v4, :nx_mx
    const-string v5, "h"
    const-wide/16 v6, 0x0
    invoke-virtual {v4, v5, v6, v7}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D
    move-result-wide v4
    double-to-float v4, v4
    cmpl-float v5, v4, v2
    if-lez v5, :nx_mx
    move v2, v4
    :nx_mx
    add-int/lit8 v3, v3, 0x1
    goto :loop_mx
    :done_mx

    # Draw vertical bars: xStart=526, colStep=46, barW=28, baseY=294, maxH=118
    const/4 v3, 0x0
    const v4, 0x44038000    # x = 526.0f
    :loop_bar
    if-ge v3, v1, :done_bars
    invoke-virtual {v0, v3}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;
    move-result-object v5
    if-eqz v5, :nx_bar
    const-string v6, "h"
    const-wide/16 v7, 0x0
    invoke-virtual {v5, v6, v7, v8}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D
    move-result-wide v6
    double-to-float v6, v6
    const-string v7, "act"
    const/4 v8, 0x0
    invoke-virtual {v5, v7, v8}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z
    move-result v7
    const-string v8, "d"
    const-string v9, ""
    invoke-virtual {v5, v8, v9}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v5

    const/high16 v8, 0x42ec0000    # 118.0f
    mul-float/2addr v8, v6
    div-float/2addr v8, v2
    const/high16 v9, 0x41200000    # min 10.0f
    cmpg-float v10, v8, v9
    if-gez v10, :bh_ok
    move v8, v9
    :bh_ok
    const/high16 v9, 0x43930000    # baseY = 294.0f
    sub-float v10, v9, v8

    if-eqz v7, :bar_inact
    const v11, 0xff38bdf8
    goto :got_bc
    :bar_inact
    const v11, 0xff334155
    :got_bc
    const/4 v12, 0x0
    invoke-static {v11, v12, v12}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v11
    const/high16 v12, 0x41e00000    # barW = 28.0f
    add-float/2addr v12, v4
    new-instance v8, Landroid/graphics/RectF;
    invoke-direct {v8, v4, v10, v12, v9}, Landroid/graphics/RectF;-><init>(FFFF)V
    const/high16 v12, 0x41000000    # 8.0f
    invoke-virtual {p0, v8, v12, v12, v11}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    # Hour label above bar
    if-eqz v7, :lbl_m
    const/4 v11, -0x1
    goto :got_lc
    :lbl_m
    const v11, 0xff94a3b8
    :got_lc
    const/high16 v12, 0x41700000    # 15.0f
    const/4 v13, 0x1
    invoke-static {v11, v12, v13}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v11
    sget-object v12, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;
    invoke-virtual {v11, v12}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V
    new-instance v12, Ljava/lang/StringBuilder;
    invoke-direct {v12}, Ljava/lang/StringBuilder;-><init>()V
    invoke-static {v6}, Ljava/lang/Math;->round(F)I
    move-result v6
    invoke-virtual {v12, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;
    const-string v6, "h"
    invoke-virtual {v12, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;
    move-result-object v6
    const/high16 v12, 0x41600000    # +14.0f center
    add-float/2addr v12, v4
    const/high16 v13, 0x40c00000    # -6.0f
    sub-float/2addr v10, v13
    invoke-virtual {p0, v6, v12, v10, v11}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    # Day label below bar
    if-eqz v7, :dlbl_m
    const v6, 0xff38bdf8
    goto :got_dc
    :dlbl_m
    const v6, 0xff94a3b8
    :got_dc
    const/high16 v7, 0x41700000    # 15.0f
    const/4 v10, 0x1
    invoke-static {v6, v7, v10}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v6
    sget-object v7, Landroid/graphics/Paint$Align;->CENTER:Landroid/graphics/Paint$Align;
    invoke-virtual {v6, v7}, Landroid/text/TextPaint;->setTextAlign(Landroid/graphics/Paint$Align;)V
    const/high16 v7, 0x41b00000    # +22.0f
    add-float/2addr v9, v7
    invoke-virtual {p0, v5, v12, v9, v6}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    :nx_bar
    const/high16 v5, 0x42380000    # 46.0f
    add-float/2addr v4, v5
    add-int/lit8 v3, v3, 0x1
    goto :loop_bar
    :done_bars

    # Bottom Mini Lecture vs Lab Pie Chart inside Weekly Card
    const-string v0, "ttLect"
    const/4 v1, 0x0
    invoke-interface {p1, v0, v1}, Landroid/content/SharedPreferences;->getFloat(Ljava/lang/String;F)F
    move-result v0
    const-string v2, "ttLab"
    invoke-interface {p1, v2, v1}, Landroid/content/SharedPreferences;->getFloat(Ljava/lang/String;F)F
    move-result v2
    const-string v3, "ttDone"
    const/4 v4, 0x0
    invoke-interface {p1, v3, v4}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I
    move-result v3
    const-string v5, "ttTotal"
    invoke-interface {p1, v5, v4}, Landroid/content/SharedPreferences;->getInt(Ljava/lang/String;I)I
    move-result v4

    add-float v5, v0, v2
    cmpl-float v6, v5, v1
    if-lez v6, :no_pie_tot
    const/high16 v6, 0x43b40000    # 360.0f
    mul-float/2addr v0, v6
    div-float/2addr v0, v5
    goto :got_pie
    :no_pie_tot
    const/high16 v0, 0x43340000    # 180.0f
    :got_pie
    new-instance v5, Landroid/graphics/RectF;
    const/high16 v6, 0x44030000    # 524.0f
    const/high16 v7, 0x43af0000    # 350.0f
    const/high16 v8, 0x440f0000    # 572.0f
    const/high16 v9, 0x43c70000    # 398.0f
    invoke-direct {v5, v6, v7, v8, v9}, Landroid/graphics/RectF;-><init>(FFFF)V
    new-instance v11, Landroid/graphics/Paint;
    const/4 v6, 0x1
    invoke-direct {v11, v6}, Landroid/graphics/Paint;-><init>(I)V
    const v6, 0xff10b981
    invoke-virtual {v11, v6}, Landroid/graphics/Paint;->setColor(I)V
    const/high16 v8, -0x3d4c0000    # -90.0f
    const/high16 v9, 0x43b40000    # 360.0f
    const/4 v10, 0x1
    move-object v6, p0
    move-object v7, v5
    invoke-virtual/range {v6 .. v11}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    const v6, 0xff6366f1
    invoke-virtual {v11, v6}, Landroid/graphics/Paint;->setColor(I)V
    move-object v6, p0
    move-object v7, v5
    move v9, v0
    invoke-virtual/range {v6 .. v11}, Landroid/graphics/Canvas;->drawArc(Landroid/graphics/RectF;FFZLandroid/graphics/Paint;)V

    # Labels beside mini pie
    const/4 v0, -0x1
    const/high16 v1, 0x41880000    # 17.0f
    const/4 v2, 0x1
    invoke-static {v0, v1, v2}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v0
    const-string v1, "Lect / Lab Split"
    const/high16 v2, 0x44120000    # 584.0f
    const/high16 v5, 0x43b90000    # 370.0f
    invoke-virtual {p0, v1, v2, v5, v0}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    const v0, 0xff94a3b8
    const/high16 v1, 0x41800000    # 16.0f
    const/4 v2, 0x1
    invoke-static {v0, v1, v2}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v0
    new-instance v1, Ljava/lang/StringBuilder;
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V
    invoke-virtual {v1, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;
    const-string v2, "/"
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v1, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;
    const-string v2, " Done Today"
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;
    move-result-object v1
    const/high16 v2, 0x44120000    # 584.0f
    const/high16 v3, 0x43c50000    # 394.0f
    invoke-virtual {p0, v1, v2, v3, v0}, Landroid/graphics/Canvas;->drawText(Ljava/lang/String;FFLandroid/graphics/Paint;)V

    return-void
.end method

.method private static drawPillRect(Landroid/graphics/Canvas;Landroid/graphics/RectF;I)V
    .registers 6
    const/4 v0, 0x0
    invoke-static {p2, v0, v0}, Lin/ac/skit/erpplus/WidgetChartRenderer;->makePaint(IFZ)Landroid/text/TextPaint;
    move-result-object v0
    const/high16 v1, 0x41980000    # 19.0f
    invoke-virtual {p0, p1, v1, v1, v0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V
    return-void
.end method
