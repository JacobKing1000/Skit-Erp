.class public final Lin/ac/skit/erpplus/WidgetHelper;
.super Ljava/lang/Object;
.source "WidgetHelper.kt"

.method public static saveAndRefreshAll(Landroid/content/Context;Ljava/lang/String;)V
    .registers 10
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;
    invoke-direct {v0, p1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    const-string v1, "skit_erp_widgets"
    const/4 v2, 0x0
    invoke-virtual {p0, v1, v2}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v1
    invoke-interface {v1}, Landroid/content/SharedPreferences;->edit()Landroid/content/SharedPreferences$Editor;
    move-result-object v1

    const-string v2, "ttTitle"
    const-string v3, "Today Timetable"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttSub"
    const-string v3, "SKIT ERP++"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttBody"
    const-string v3, "No classes scheduled"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttSlots"
    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;
    move-result-object v3
    if-eqz v3, :def_tts
    invoke-virtual {v3}, Lorg/json/JSONArray;->toString()Ljava/lang/String;
    move-result-object v3
    goto :put_tts
    :def_tts
    const-string v3, "[]"
    :put_tts
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttBars"
    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;
    move-result-object v3
    if-eqz v3, :def_ttb
    invoke-virtual {v3}, Lorg/json/JSONArray;->toString()Ljava/lang/String;
    move-result-object v3
    goto :put_ttb
    :def_ttb
    const-string v3, "[]"
    :put_ttb
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttDone"
    const/4 v3, 0x0
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I
    move-result v4
    invoke-interface {v1, v2, v4}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttTotal"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I
    move-result v4
    invoke-interface {v1, v2, v4}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttLect"
    const-wide/16 v4, 0x0
    invoke-virtual {v0, v2, v4, v5}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D
    move-result-wide v6
    double-to-float v3, v6
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putFloat(Ljava/lang/String;F)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ttLab"
    invoke-virtual {v0, v2, v4, v5}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D
    move-result-wide v6
    double-to-float v3, v6
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putFloat(Ljava/lang/String;F)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncBadge"
    const-string v3, "NEXT CLASSROOM"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncSubject"
    const-string v3, "No upcoming class"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncRoom"
    const-string v3, "Venue: -"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncTime"
    const-string v3, "Open app to sync timetable"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncRingPct"
    const/4 v3, 0x0
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I
    move-result v4
    invoke-interface {v1, v2, v4}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncRingLabel"
    const-string v3, "0/0"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "ncDots"
    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;
    move-result-object v3
    if-eqz v3, :def_ncd
    invoke-virtual {v3}, Lorg/json/JSONArray;->toString()Ljava/lang/String;
    move-result-object v3
    goto :put_ncd
    :def_ncd
    const-string v3, "[]"
    :put_ncd
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attPct"
    const-string v3, "--%"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attStatus"
    const-string v3, "Live Attendance"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attSub"
    const-string v3, "Open app to sync"
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    move-result-object v3
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attPctNum"
    const-wide/high16 v4, -0x4010000000000000L    # -1.0
    invoke-virtual {v0, v2, v4, v5}, Lorg/json/JSONObject;->optDouble(Ljava/lang/String;D)D
    move-result-wide v6
    double-to-float v3, v6
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putFloat(Ljava/lang/String;F)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attThreshold"
    const/16 v3, 0x4b
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I
    move-result v4
    invoke-interface {v1, v2, v4}, Landroid/content/SharedPreferences$Editor;->putInt(Ljava/lang/String;I)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attAlert"
    const/4 v3, 0x0
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z
    move-result v4
    invoke-interface {v1, v2, v4}, Landroid/content/SharedPreferences$Editor;->putBoolean(Ljava/lang/String;Z)Landroid/content/SharedPreferences$Editor;

    const-string v2, "attSubjects"
    invoke-virtual {v0, v2}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;
    move-result-object v3
    if-eqz v3, :def_ats
    invoke-virtual {v3}, Lorg/json/JSONArray;->toString()Ljava/lang/String;
    move-result-object v3
    goto :put_ats
    :def_ats
    const-string v3, "[]"
    :put_ats
    invoke-interface {v1, v2, v3}, Landroid/content/SharedPreferences$Editor;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/content/SharedPreferences$Editor;

    invoke-interface {v1}, Landroid/content/SharedPreferences$Editor;->apply()V

    invoke-static {p0}, Landroid/appwidget/AppWidgetManager;->getInstance(Landroid/content/Context;)Landroid/appwidget/AppWidgetManager;
    move-result-object v1

    new-instance v2, Landroid/content/ComponentName;
    const-class v3, Lin/ac/skit/erpplus/TimetableWidgetProvider;
    invoke-direct {v2, p0, v3}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    invoke-virtual {v1, v2}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I
    move-result-object v2
    if-eqz v2, :skip_tt
    array-length v3, v2
    if-lez v3, :skip_tt
    invoke-static {p0, v1, v2}, Lin/ac/skit/erpplus/WidgetHelper;->updateTimetable(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :skip_tt

    new-instance v2, Landroid/content/ComponentName;
    const-class v3, Lin/ac/skit/erpplus/NextClassWidgetProvider;
    invoke-direct {v2, p0, v3}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    invoke-virtual {v1, v2}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I
    move-result-object v2
    if-eqz v2, :skip_nc
    array-length v3, v2
    if-lez v3, :skip_nc
    invoke-static {p0, v1, v2}, Lin/ac/skit/erpplus/WidgetHelper;->updateNextClass(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :skip_nc

    new-instance v2, Landroid/content/ComponentName;
    const-class v3, Lin/ac/skit/erpplus/AttendanceWidgetProvider;
    invoke-direct {v2, p0, v3}, Landroid/content/ComponentName;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    invoke-virtual {v1, v2}, Landroid/appwidget/AppWidgetManager;->getAppWidgetIds(Landroid/content/ComponentName;)[I
    move-result-object v2
    if-eqz v2, :skip_att
    array-length v3, v2
    if-lez v3, :skip_att
    invoke-static {p0, v1, v2}, Lin/ac/skit/erpplus/WidgetHelper;->updateAttendance(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    :skip_att
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :catch_0
    :catch_0
    return-void
.end method

.method private static buildLaunchPendingIntent(Landroid/content/Context;I)Landroid/app/PendingIntent;
    .registers 5
    new-instance v0, Landroid/content/Intent;
    const-class v1, Lin/ac/skit/erpplus/MainActivity;
    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V
    const/high16 v1, 0x10000000
    invoke-virtual {v0, v1}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;
    const/high16 v1, 0xc000000
    invoke-static {p0, p1, v0, v1}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;
    move-result-object v0
    return-object v0
.end method

.method public static updateTimetable(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .registers 11
    :try_start_0
    const-string v0, "skit_erp_widgets"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v0

    invoke-static {v0}, Lin/ac/skit/erpplus/WidgetChartRenderer;->renderTimetable(Landroid/content/SharedPreferences;)Landroid/graphics/Bitmap;
    move-result-object v2

    const/16 v3, 0x65
    invoke-static {p0, v3}, Lin/ac/skit/erpplus/WidgetHelper;->buildLaunchPendingIntent(Landroid/content/Context;I)Landroid/app/PendingIntent;
    move-result-object v3

    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;
    move-result-object v4

    array-length v5, p2
    :loop
    if-ge v1, v5, :done
    new-instance v6, Landroid/widget/RemoteViews;
    const v7, 0x7f070009
    invoke-direct {v6, v4, v7}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V
    const v7, 0x7f050058
    invoke-virtual {v6, v7, v2}, Landroid/widget/RemoteViews;->setImageViewBitmap(ILandroid/graphics/Bitmap;)V
    const v7, 0x7f05004b
    invoke-virtual {v6, v7, v3}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V
    aget v7, p2, v1
    invoke-virtual {p1, v7, v6}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    add-int/lit8 v1, v1, 0x1
    goto :loop
    :done
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :catch_0
    :catch_0
    return-void
.end method

.method public static updateNextClass(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .registers 11
    :try_start_0
    const-string v0, "skit_erp_widgets"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v0

    invoke-static {v0}, Lin/ac/skit/erpplus/WidgetChartRenderer;->renderNextClass(Landroid/content/SharedPreferences;)Landroid/graphics/Bitmap;
    move-result-object v2

    const/16 v3, 0x66
    invoke-static {p0, v3}, Lin/ac/skit/erpplus/WidgetHelper;->buildLaunchPendingIntent(Landroid/content/Context;I)Landroid/app/PendingIntent;
    move-result-object v3

    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;
    move-result-object v4

    array-length v5, p2
    :loop
    if-ge v1, v5, :done
    new-instance v6, Landroid/widget/RemoteViews;
    const v7, 0x7f07000a
    invoke-direct {v6, v4, v7}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V
    const v7, 0x7f050059
    invoke-virtual {v6, v7, v2}, Landroid/widget/RemoteViews;->setImageViewBitmap(ILandroid/graphics/Bitmap;)V
    const v7, 0x7f05004f
    invoke-virtual {v6, v7, v3}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V
    aget v7, p2, v1
    invoke-virtual {p1, v7, v6}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    add-int/lit8 v1, v1, 0x1
    goto :loop
    :done
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :catch_0
    :catch_0
    return-void
.end method

.method public static updateAttendance(Landroid/content/Context;Landroid/appwidget/AppWidgetManager;[I)V
    .registers 11
    :try_start_0
    const-string v0, "skit_erp_widgets"
    const/4 v1, 0x0
    invoke-virtual {p0, v0, v1}, Landroid/content/Context;->getSharedPreferences(Ljava/lang/String;I)Landroid/content/SharedPreferences;
    move-result-object v0

    invoke-static {v0}, Lin/ac/skit/erpplus/WidgetChartRenderer;->renderAttendance(Landroid/content/SharedPreferences;)Landroid/graphics/Bitmap;
    move-result-object v2

    const/16 v3, 0x67
    invoke-static {p0, v3}, Lin/ac/skit/erpplus/WidgetHelper;->buildLaunchPendingIntent(Landroid/content/Context;I)Landroid/app/PendingIntent;
    move-result-object v3

    invoke-virtual {p0}, Landroid/content/Context;->getPackageName()Ljava/lang/String;
    move-result-object v4

    array-length v5, p2
    :loop
    if-ge v1, v5, :done
    new-instance v6, Landroid/widget/RemoteViews;
    const v7, 0x7f07000b
    invoke-direct {v6, v4, v7}, Landroid/widget/RemoteViews;-><init>(Ljava/lang/String;I)V
    const v7, 0x7f05005a
    invoke-virtual {v6, v7, v2}, Landroid/widget/RemoteViews;->setImageViewBitmap(ILandroid/graphics/Bitmap;)V
    const v7, 0x7f050054
    invoke-virtual {v6, v7, v3}, Landroid/widget/RemoteViews;->setOnClickPendingIntent(ILandroid/app/PendingIntent;)V
    aget v7, p2, v1
    invoke-virtual {p1, v7, v6}, Landroid/appwidget/AppWidgetManager;->updateAppWidget(ILandroid/widget/RemoteViews;)V
    add-int/lit8 v1, v1, 0x1
    goto :loop
    :done
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :catch_0
    :catch_0
    return-void
.end method
