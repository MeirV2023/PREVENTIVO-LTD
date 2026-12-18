/* ============================================================================
   DEUTSCH B1/B2 — EP.03: MELDUNG EINES UNFALLS (v2: Cover + Topic Pill + Outro)
   Adobe After Effects 2024 ExtendScript (.jsx)

   Generates:
     - Project:  Ep03_Meldung_Unfall_Sync.aep
     - Comp:     01_MASTER_Ep03_Unfall_9x16  (1080x1920, 30fps, 145.3s)
     - Render:   renders/Ep03_Meldung_Unfall_9x16.mp4

   Upgrades included:
     1. Opening full-bleed Cover Preview (cover_ep03_meldung_unfall.jpg, 0.00..0.85s)
        for crisp mobile profile grid thumbnails on TikTok / Reels / Shorts
     2. Prominent high-contrast Mobile Topic Banner ("THEMA · MELDUNG EINES UNFALLS")
        pinned permanently at the very top of the frame
     3. Unified Branded Outro End-Screen ("Du bist genial, vergiss das nie! /
        Mit Deutsch ein Profi - abonnier!") with animated Like / Subscribe / Save
        vector buttons synced to brand_outro_abonnier_48k.wav (133.30..145.30s)
   ============================================================================ */

(function () {
    var ROOT_DIR   = "C:/Users/PC/antigravity/PREVENTIVO_LTD/deutsch_brief_lyric_video/ep03_meldung_unfall";
    var SHARED_MOD = "C:/Users/PC/antigravity/PREVENTIVO_LTD/deutsch_brief_lyric_video/shared_outro/brand_outro_module.jsxinc";
    var AEP_PATH   = ROOT_DIR + "/Ep03_Meldung_Unfall_Sync.aep";
    var AUDIO_PATH = ROOT_DIR + "/audio/ep03_master_with_outro_48k.wav";
    var COVER_PATH = ROOT_DIR + "/assets/cover_ep03_meldung_unfall.jpg";
    var RENDER_DIR = ROOT_DIR + "/renders";
    var LOG_PATH   = ROOT_DIR + "/build_log.txt";

    var renderFolder = new Folder(RENDER_DIR);
    if (!renderFolder.exists) { renderFolder.create(); }

    var lfInit = new File(LOG_PATH);
    lfInit.open("w");
    lfInit.writeln("=== EP03 MELDUNG EINES UNFALLS (v2 + COVER + OUTRO) BUILD START ===");
    lfInit.close();

    function log(msg) {
        var lf = new File(LOG_PATH);
        lf.open("a");
        lf.writeln(msg);
        lf.close();
    }

    // Load shared unified Brand Outro module
    $.evalFile(new File(SHARED_MOD));

    function hexToRGB(hex) {
        hex = hex.replace("#", "");
        return [
            parseInt(hex.substring(0, 2), 16) / 255.0,
            parseInt(hex.substring(2, 4), 16) / 255.0,
            parseInt(hex.substring(4, 6), 16) / 255.0
        ];
    }

    function pad2(n) {
        return (n < 10 ? "0" : "") + n;
    }

    var COL = {
        bgCenter:      hexToRGB("#1A2434"),
        bgEdge:        hexToRGB("#0B1018"),
        cardPaper:     hexToRGB("#F7F9FC"),
        cardBorder:    hexToRGB("#334155"),
        colStrip:      hexToRGB("#EDF2F7"),
        colRule:       hexToRGB("#CBD5E1"),
        rowRule:       hexToRGB("#E2E8F0"),
        headerBg:      hexToRGB("#0F172A"),
        headerBorder:  hexToRGB("#1E293B"),
        chipBg:        hexToRGB("#1E293B"),
        chipBorder:    hexToRGB("#334155"),
        chipAmberBg:   hexToRGB("#2B1F0E"),
        amberSignal:   hexToRGB("#F59E0B"),
        amberBright:   hexToRGB("#FCD34D"),
        inkDark:       hexToRGB("#0F172A"),
        inkMuted:      hexToRGB("#64748B"),
        inkLight:      hexToRGB("#CBD5E1"),
        inkHeaderSub:  hexToRGB("#94A3B8"),
        white:         hexToRGB("#FFFFFF"),
        introAccent:   hexToRGB("#D97706"),
        introMark:     hexToRGB("#FEF08A"),
        v1Accent:      hexToRGB("#EA580C"),
        v1Mark:        hexToRGB("#FED7AA"),
        v2Accent:      hexToRGB("#0284C7"),
        v2Mark:        hexToRGB("#BAE6FD"),
        brAccent:      hexToRGB("#059669"),
        brMark:        hexToRGB("#A7F3D0"),
        outroAccent:   hexToRGB("#4F46E5"),
        outroMark:     hexToRGB("#C7D2FE")
    };

    var SONG_DUR    = 133.5;
    var OUTRO_START = 133.3;
    var TOTAL_DUR   = 145.3;

    var SECTIONS_META = {
        intro:  { label: "INTRO  \u00b7  ANREDE",                     accent: COL.introAccent, mark: COL.introMark, start: 0.00,  end: 4.90   },
        verse1: { label: "VERSE 1  \u00b7  UNFALLHERGANG",            accent: COL.v1Accent,    mark: COL.v1Mark,    start: 4.90,  end: 29.95  },
        verse2: { label: "VERSE 2  \u00b7  ENTSCHULDIGUNG",           accent: COL.v2Accent,    mark: COL.v2Mark,    start: 29.95, end: 66.80  },
        bridge: { label: "BRIDGE  \u00b7  100 EUR KOMPROMISS",        accent: COL.brAccent,    mark: COL.brMark,    start: 66.80, end: 91.50  },
        outro:  { label: "OUTRO  \u00b7  R\u00dcCKMELDUNG & GRUSS",   accent: COL.outroAccent, mark: COL.outroMark, start: 91.50, end: SONG_DUR }
    };
    var secOrder = ["intro", "verse1", "verse2", "bridge", "outro"];

    var LYRICS = [
        // [Intro]
        { sec: "intro",  newSec: true,  t0: 0.95,   t1: 3.45,   txt: "Sehr geehrte Frau M\u00fcller," },
        // [Verse 1]
        { sec: "verse1", newSec: true,  t0: 5.10,   t1: 7.20,   txt: "als ich am Wochenende" },
        { sec: "verse1", newSec: false, t0: 7.20,   t1: 8.80,   txt: "bei Ihnen war," },
        { sec: "verse1", newSec: false, t0: 8.85,   t1: 11.45,  txt: "hatte ich einen kleinen Unfall." },
        { sec: "verse1", newSec: false, t0: 11.80,  t1: 14.20,  txt: "Ich wende mich an Sie" },
        { sec: "verse1", newSec: false, t0: 14.55,  t1: 16.00,  txt: "und berichte ehrlich" },
        { sec: "verse1", newSec: false, t0: 16.00,  t1: 17.55,  txt: "\u00fcber diesen Vorfall." },
        { sec: "verse1", newSec: false, t0: 18.15,  t1: 20.60,  txt: "Der Unfall ist am Samstag" },
        { sec: "verse1", newSec: false, t0: 20.65,  t1: 23.35,  txt: "in Ihrer Wohnung passiert," },
        { sec: "verse1", newSec: false, t0: 23.90,  t1: 26.75,  txt: "aus Versehen stie\u00df ich an den Tisch \u2013" },
        { sec: "verse1", newSec: false, t0: 26.85,  t1: 29.55,  txt: "jetzt ist Ihr Handy ruiniert." },
        // [Verse 2]
        { sec: "verse2", newSec: true,  t0: 30.50,  t1: 32.85,  txt: "Ich bemerkte leider nicht," },
        { sec: "verse2", newSec: false, t0: 32.95,  t1: 35.65,  txt: "dass das Ger\u00e4t dort lag," },
        { sec: "verse2", newSec: false, t0: 36.15,  t1: 38.90,  txt: "es geschah ganz unabsichtlich" },
        { sec: "verse2", newSec: false, t0: 39.15,  t1: 42.10,  txt: "an diesem sch\u00f6nen Tag." },
        { sec: "verse2", newSec: false, t0: 42.75,  t1: 46.75,  txt: "Entschuldigen Sie bitte mein Versehen," },
        { sec: "verse2", newSec: false, t0: 47.55,  t1: 49.65,  txt: "ich hoffe sehr," },
        { sec: "verse2", newSec: false, t0: 49.70,  t1: 52.85,  txt: "Sie k\u00f6nnen mich verstehen." },
        { sec: "verse2", newSec: false, t0: 54.55,  t1: 57.90,  txt: "Ich bitte um Entschuldigung" },
        { sec: "verse2", newSec: false, t0: 57.95,  t1: 60.85,  txt: "f\u00fcr die Unannehmlichkeiten," },
        { sec: "verse2", newSec: false, t0: 61.10,  t1: 63.30,  txt: "ich m\u00f6chte Ihnen wirklich" },
        { sec: "verse2", newSec: false, t0: 63.35,  t1: 66.55,  txt: "keinen \u00c4rger mehr bereiten." },
        // [Bridge]
        { sec: "bridge", newSec: true,  t0: 67.15,  t1: 71.70,  txt: "Die Schadensh\u00f6he betr\u00e4gt 100 Euro \u2013" },
        { sec: "bridge", newSec: false, t0: 71.80,  t1: 74.60,  txt: "ich schlage daher vor:" },
        { sec: "bridge", newSec: false, t0: 79.60,  t1: 83.75,  txt: "Wir finden bestimmt einen Kompromiss," },
        { sec: "bridge", newSec: false, t0: 83.95,  t1: 87.30,  holdUntil: 89.30, txt: "ich zahle gern sofort!" },
        // [Outro]
        { sec: "outro",  newSec: true,  t0: 91.80,  t1: 95.30,  txt: "Bitte teilen Sie mir baldm\u00f6glichst mit," },
        { sec: "outro",  newSec: false, t0: 95.35,  t1: 97.60,  txt: "ob Sie mit meinem Vorschlag" },
        { sec: "outro",  newSec: false, t0: 97.60,  t1: 99.60,  txt: "einverstanden sind \u2013" },
        { sec: "outro",  newSec: false, t0: 100.20, t1: 102.35, txt: "das ist der n\u00e4chste Schritt." },
        { sec: "outro",  newSec: false, t0: 103.30, t1: 105.70, txt: "Vielen Dank im Voraus" },
        { sec: "outro",  newSec: false, t0: 105.70, t1: 108.95, txt: "f\u00fcr Ihre Bem\u00fchungen und Ihre Zeit." },
        { sec: "outro",  newSec: false, t0: 110.25, t1: 112.50, txt: "F\u00fcr R\u00fcckfragen stehe ich Ihnen" },
        { sec: "outro",  newSec: false, t0: 112.50, t1: 114.80, txt: "gern zur Verf\u00fcgung," },
        { sec: "outro",  newSec: false, t0: 116.20, t1: 118.60, txt: "ich bin jederzeit bereit." },
        { sec: "outro",  newSec: false, t0: 118.75, t1: 121.05, txt: "Mit freundlichen Gr\u00fc\u00dfen" },
        { sec: "outro",  newSec: false, t0: 122.20, t1: 125.00, holdUntil: 127.80, txt: "[Vor- und Nachname]" }
    ];

    var W   = 1080;
    var H   = 1920;
    var FPS = 30;

    function applyEase(prop, keyIndex, inInf, outInf) {
        var eIn  = new KeyframeEase(0, Math.max(0.1, Math.min(100, inInf)));
        var eOut = new KeyframeEase(0, Math.max(0.1, Math.min(100, outInf)));
        var pvt  = prop.propertyValueType;
        var dim  = (pvt === PropertyValueType.ThreeD) ? 3 : (pvt === PropertyValueType.TwoD ? 2 : 1);
        var aIn  = [], aOut = [];
        for (var i = 0; i < dim; i++) { aIn.push(eIn); aOut.push(eOut); }
        prop.setTemporalEaseAtKey(keyIndex, aIn, aOut);
    }

    function addRectShape(comp, name, w, h, roundness, fillColor, strokeColor, strokeWidth) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        var grp = lyr.property("Contents").addProperty("ADBE Vector Group");
        grp.name = "RectGroup";
        var rect = grp.property("Contents").addProperty("ADBE Vector Shape - Rect");
        rect.property("Size").setValue([w, h]);
        if (roundness > 0) rect.property("Roundness").setValue(roundness);
        if (fillColor) {
            var fill = grp.property("Contents").addProperty("ADBE Vector Graphic - Fill");
            fill.property("Color").setValue(fillColor);
        }
        if (strokeColor && strokeWidth > 0) {
            var stroke = grp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
            stroke.property("Color").setValue(strokeColor);
            stroke.property("Stroke Width").setValue(strokeWidth);
        }
        return lyr;
    }

    function setTrackMatteCompat(layer, matteLayer, matteType) {
        if (typeof layer.setTrackMatte === "function") {
            layer.setTrackMatte(matteLayer, matteType);
        } else {
            matteLayer.moveBefore(layer);
            layer.trackMatteType = matteType;
        }
        matteLayer.enabled = false;
    }

    try {
        log("Initializing Ep.03 v2 project...");
        if (app.project && app.project.numItems > 0) {
            app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
            app.newProject();
        } else if (!app.project) {
            app.newProject();
        }
        app.project.bitsPerChannel = 8;

        var fMaster  = app.project.items.addFolder("01_Master");
        var fPrecomp = app.project.items.addFolder("02_Precomps");
        var fAudio   = app.project.items.addFolder("03_Audio");
        var fAssets  = app.project.items.addFolder("04_Assets");

        var audioItem = null;
        var audioFile = new File(AUDIO_PATH);
        if (audioFile.exists) {
            audioItem = app.project.importFile(new ImportOptions(audioFile));
            audioItem.parentFolder = fAudio;
        }

        var coverItem = null;
        var coverFile = new File(COVER_PATH);
        if (coverFile.exists) {
            coverItem = app.project.importFile(new ImportOptions(coverFile));
            coverItem.parentFolder = fAssets;
            log("Imported cover image: " + COVER_PATH);
        }

        // Build unified Brand Outro Precomp (12.0s)
        var outroComp = buildBrandOutroComp(fPrecomp, W, H, FPS);
        log("Built shared Brand Outro precomp.");

        // --------------------------------------------------------------------
        // PRECOMP 1: SCROLLING PROTOCOL SHEET
        // --------------------------------------------------------------------
        var lyricsComp = app.project.items.addComp("PRE_Scrolling_Protocol_Sheet", W, H, 1.0, SONG_DUR, FPS);
        lyricsComp.parentFolder = fPrecomp;

        var scrollRig = lyricsComp.layers.addNull();
        scrollRig.name = "SCROLL_RIG";
        scrollRig.property("Position").setValue([0, 0]);

        var TEXT_X   = 156;
        var ROW_STEP = 76;
        var SEC_GAP  = 54;
        var START_Y  = 496; // Cleanly below enlarged mobile Topic Banner header (y=418)
        var FOCUS_Y  = 910;

        var cursorY = START_Y;
        var rowYList = [];
        var secCounter = 0;

        var divLyr = lyricsComp.layers.addShape();
        divLyr.name = "PROTO_Horizontal_Dividers";
        divLyr.property("Position").setValue([0, 0]);
        var divGrp = divLyr.property("Contents").addProperty("ADBE Vector Group");
        divLyr.parent = scrollRig;

        for (var i = 0; i < LYRICS.length; i++) {
            var item = LYRICS[i];
            var meta = SECTIONS_META[item.sec];
            var activeEnd = item.holdUntil ? item.holdUntil : item.t1;

            if (item.newSec) {
                if (i > 0) cursorY += SEC_GAP;

                var secY = cursorY;
                var secTxt = lyricsComp.layers.addText(meta.label);
                secTxt.name = "SEC_LBL_" + item.sec;
                var tdSec = secTxt.property("Source Text").value;
                tdSec.font = "CascadiaMono-Roman";
                tdSec.fontSize = 19;
                tdSec.fillColor = COL.white;
                tdSec.tracking = 85;
                tdSec.justification = ParagraphJustification.LEFT_JUSTIFY;
                secTxt.property("Source Text").setValue(tdSec);

                var secRect = secTxt.sourceRectAtTime(0, false);
                var pillW = Math.max(185, Math.round(secRect.width + 36));
                var pillH = 36;

                var secPill = addRectShape(lyricsComp, "SEC_PILL_" + item.sec, pillW, pillH, 8, meta.accent, null, 0);
                secPill.property("Position").setValue([TEXT_X + pillW / 2 - 10, secY - 7]);
                secPill.parent = scrollRig;

                secCounter++;
                var secMarkTxt = lyricsComp.layers.addText("\u00a7" + secCounter);
                secMarkTxt.name = "SEC_PAR_" + item.sec;
                var tdSM = secMarkTxt.property("Source Text").value;
                tdSM.font = "CascadiaMono-Roman";
                tdSM.fontSize = 18;
                tdSM.fillColor = meta.accent;
                tdSM.justification = ParagraphJustification.RIGHT_JUSTIFY;
                secMarkTxt.property("Source Text").setValue(tdSM);
                secMarkTxt.property("Position").setValue([108, secY]);
                secMarkTxt.parent = scrollRig;

                secTxt.property("Position").setValue([TEXT_X + 8, secY]);
                secTxt.parent = scrollRig;
                secTxt.moveBefore(secPill);

                cursorY += 72;
            }

            var rowY = cursorY;
            rowYList.push(rowY);

            var dPath = divGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
            var dShp = new Shape();
            dShp.vertices = [[148, rowY + 23], [998, rowY + 23]];
            dShp.closed = false;
            dPath.property("Path").setValue(dShp);

            var numLyr = lyricsComp.layers.addText(pad2(i + 1));
            numLyr.name = "NUM_" + pad2(i + 1);
            var tdNum = numLyr.property("Source Text").value;
            tdNum.font = "CascadiaMono-Roman";
            tdNum.fontSize = 18;
            tdNum.fillColor = COL.inkMuted;
            tdNum.tracking = 20;
            tdNum.justification = ParagraphJustification.RIGHT_JUSTIFY;
            numLyr.property("Source Text").setValue(tdNum);
            numLyr.property("Position").setValue([108, rowY - 5]);
            numLyr.parent = scrollRig;

            var numOp = numLyr.property("Opacity");
            var preT  = Math.max(0.01, item.t0 - 0.14);
            var postT = Math.min(SONG_DUR - 0.05, activeEnd + 0.30);
            numOp.setValueAtTime(0, 38);
            numOp.setValueAtTime(preT, 38);
            numOp.setValueAtTime(item.t0, 100);
            numOp.setValueAtTime(activeEnd, 100);
            numOp.setValueAtTime(postT, 55);

            var txtLyr = lyricsComp.layers.addText(item.txt);
            txtLyr.name = "LYR_" + pad2(i + 1) + "_" + item.sec;
            var td = txtLyr.property("Source Text").value;
            td.font = "SegoeUI-Bold";
            td.fontSize = 36;
            td.fillColor = COL.inkDark;
            td.tracking = -8;
            td.justification = ParagraphJustification.LEFT_JUSTIFY;
            txtLyr.property("Source Text").setValue(td);

            var bounds = txtLyr.sourceRectAtTime(0, false);
            var hlW = Math.min(820, Math.round(bounds.width + 26));
            var hlH = 50;

            txtLyr.property("Anchor Point").setValue([0, -13]);
            txtLyr.property("Position").setValue([TEXT_X, rowY - 13]);
            txtLyr.parent = scrollRig;

            var opProp = txtLyr.property("Opacity");
            opProp.setValueAtTime(0, 32);
            opProp.setValueAtTime(preT, 32);
            opProp.setValueAtTime(item.t0, 100);
            opProp.setValueAtTime(activeEnd, 100);
            opProp.setValueAtTime(postT, 58);

            var scProp = txtLyr.property("Scale");
            var midT = item.t0 + Math.min(0.28, (item.t1 - item.t0) * 0.35);
            scProp.setValueAtTime(preT, [100, 100]);
            scProp.setValueAtTime(midT, [103.0, 103.0]);
            scProp.setValueAtTime(postT, [100, 100]);
            applyEase(scProp, 1, 60, 70);
            applyEase(scProp, 2, 70, 70);
            applyEase(scProp, 3, 70, 60);

            var hlLyr = addRectShape(lyricsComp, "HL_" + pad2(i + 1), hlW, hlH, 8, meta.mark, null, 0);
            hlLyr.property("Anchor Point").setValue([-hlW / 2.0, 0]);
            hlLyr.property("Position").setValue([TEXT_X - 13, rowY - 11]);
            hlLyr.parent = scrollRig;
            hlLyr.moveAfter(txtLyr);
            hlLyr.inPoint = Math.max(0, item.t0 - 0.15);

            var hlSc = hlLyr.property("Scale");
            hlSc.setValueAtTime(Math.max(0, item.t0 - 0.04), [0, 100]);
            hlSc.setValueAtTime(item.t1, [100, 100]);
            applyEase(hlSc, 1, 15, 25);
            applyEase(hlSc, 2, 25, 15);

            var hlOp = hlLyr.property("Opacity");
            hlOp.setValueAtTime(Math.max(0, item.t0 - 0.08), 0);
            hlOp.setValueAtTime(item.t0, 94);
            hlOp.setValueAtTime(activeEnd, 94);
            hlOp.setValueAtTime(Math.min(SONG_DUR - 0.05, activeEnd + 0.42), 26);

            cursorY += ROW_STEP;
        }

        var divStr = divGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        divStr.property("Color").setValue(COL.rowRule);
        divStr.property("Stroke Width").setValue(1.4);
        divLyr.moveToEnd();

        var scrollPos = scrollRig.property("Position");
        var maxScroll = Math.max(0, cursorY - 1440);
        scrollPos.setValueAtTime(0, [0, 0]);
        var lastScrollY = 0;
        var lastScrollArrive = 0.0;

        for (var s = 0; s < LYRICS.length; s++) {
            var desiredScroll = Math.max(0, Math.min(maxScroll, rowYList[s] - FOCUS_Y));
            if (Math.abs(desiredScroll - lastScrollY) > 1.5) {
                var arriveTime = Math.max(0.50, LYRICS[s].t0 - 0.16);
                var glideDur = (LYRICS[s].newSec && s > 1) ? 0.65 : 0.44;
                var departTime = arriveTime - glideDur;
                if (departTime > lastScrollArrive + 0.06) {
                    var dk = scrollPos.addKey(departTime);
                    scrollPos.setValueAtKey(dk, [0, -lastScrollY]);
                    applyEase(scrollPos, dk, 40, 75);
                }
                var ak = scrollPos.addKey(arriveTime);
                scrollPos.setValueAtKey(ak, [0, -desiredScroll]);
                applyEase(scrollPos, ak, 80, 40);
                lastScrollY = desiredScroll;
                lastScrollArrive = arriveTime;
            }
        }
        var endKey = scrollPos.addKey(SONG_DUR);
        scrollPos.setValueAtKey(endKey, [0, -lastScrollY]);

        var railPill = addRectShape(lyricsComp, "PROTO_Active_Rail_Pill", 7, 46, 4, COL.introAccent, null, 0);
        railPill.parent = scrollRig;
        railPill.moveToBeginning();

        var railColProp = railPill.property("Contents").property(1).property("Contents").property("ADBE Vector Graphic - Fill").property("Color");
        for (var rcIdx = 0; rcIdx < secOrder.length; rcIdx++) {
            var smR = SECTIONS_META[secOrder[rcIdx]];
            var rck = railColProp.addKey(smR.start);
            railColProp.setValueAtKey(rck, smR.accent);
            railColProp.setInterpolationTypeAtKey(rck, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }

        var railPos = railPill.property("Position");
        var railOp  = railPill.property("Opacity");
        railOp.setValueAtTime(0, 0);
        railOp.setValueAtTime(0.65, 0);
        railOp.setValueAtTime(0.95, 100);
        railOp.setValueAtTime(74.70, 100);
        railOp.setValueAtTime(75.30, 35);
        railOp.setValueAtTime(79.10, 35);
        railOp.setValueAtTime(79.55, 100);
        railOp.setValueAtTime(128.10, 100);
        railOp.setValueAtTime(129.30, 0);

        var lastRailArrive = 0.0;
        for (var p = 0; p < LYRICS.length; p++) {
            var targetY = rowYList[p] - 11;
            var ptArrive = Math.max(0.10, LYRICS[p].t0 - 0.02);
            if (p === 0) {
                var pk0 = railPos.addKey(ptArrive);
                railPos.setValueAtKey(pk0, [128, targetY]);
                lastRailArrive = ptArrive;
            } else {
                var prevY = rowYList[p - 1] - 11;
                var ptDepart = Math.max(lastRailArrive + 0.05, ptArrive - 0.18);
                if (ptDepart < ptArrive - 0.04) {
                    var pkD = railPos.addKey(ptDepart);
                    railPos.setValueAtKey(pkD, [128, prevY]);
                    applyEase(railPos, pkD, 25, 78);
                }
                var pkA = railPos.addKey(ptArrive);
                railPos.setValueAtKey(pkA, [128, targetY]);
                applyEase(railPos, pkA, 82, 25);
                lastRailArrive = ptArrive;
            }
        }
        railPill.property("Scale").expression =
            "var beat = (time - 0.087) * (104.0 / 60); var p = Math.pow(Math.max(0, Math.cos(beat * Math.PI)), 6); [100 + p * 18, 100 + p * 10];";

        // --------------------------------------------------------------------
        // MASTER COMP: 01_MASTER_Ep03_Unfall_9x16 (145.3s with Cover + Brand Outro)
        // --------------------------------------------------------------------
        var master = app.project.items.addComp("01_MASTER_Ep03_Unfall_9x16", W, H, 1.0, TOTAL_DUR, FPS);
        master.parentFolder = fMaster;

        // 1. Studio Backdrop
        var bgSolid = master.layers.addSolid(COL.bgEdge, "BG_Studio_Obsidian", W, H, 1.0, SONG_DUR);
        var bgRamp = bgSolid.property("Effects").addProperty("ADBE Ramp");
        bgRamp.property("Ramp Shape").setValue(2);
        bgRamp.property("Start of Ramp").setValue([W * 0.5, H * 0.35]);
        bgRamp.property("End of Ramp").setValue([W * 0.5, H * 1.05]);
        bgRamp.property("Start Color").setValue([COL.bgCenter[0], COL.bgCenter[1], COL.bgCenter[2], 1]);
        bgRamp.property("End Color").setValue([COL.bgEdge[0], COL.bgEdge[1], COL.bgEdge[2], 1]);

        // 2. Main Swiss Incident Dossier Card
        var cardBase = addRectShape(master, "DOSSIER_Card_Base", 1004, 1844, 32, COL.cardPaper, COL.cardBorder, 2);
        cardBase.property("Position").setValue([W / 2, H / 2]);
        cardBase.outPoint = SONG_DUR;
        var cardDs = cardBase.property("Effects").addProperty("ADBE Drop Shadow");
        cardDs.property("Opacity").setValue(115);
        cardDs.property("Direction").setValue(180);
        cardDs.property("Distance").setValue(16);
        cardDs.property("Softness").setValue(46);

        // 3. Left Column + Hairlines
        var colStrip = addRectShape(master, "DOSSIER_Left_Column_BG", 89, 1392, 0, COL.colStrip, null, 0);
        colStrip.property("Position").setValue([39 + 89 / 2, 418 + 1392 / 2]);
        colStrip.outPoint = SONG_DUR;

        var colRuleLyr = master.layers.addShape();
        colRuleLyr.name = "DOSSIER_Vertical_Rule";
        colRuleLyr.property("Position").setValue([0, 0]);
        colRuleLyr.outPoint = SONG_DUR;
        var crGrp = colRuleLyr.property("Contents").addProperty("ADBE Vector Group");
        var crPath = crGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var crShp = new Shape();
        crShp.vertices = [[128, 418], [128, 1810]];
        crShp.closed = false;
        crPath.property("Path").setValue(crShp);
        var crStr = crGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        crStr.property("Color").setValue(COL.colRule);
        crStr.property("Stroke Width").setValue(1.8);

        var footRuleLyr = master.layers.addShape();
        footRuleLyr.name = "DOSSIER_Footer_Rule";
        footRuleLyr.property("Position").setValue([0, 0]);
        footRuleLyr.outPoint = SONG_DUR;
        var frGrp = footRuleLyr.property("Contents").addProperty("ADBE Vector Group");
        var frPath = frGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var frShp = new Shape();
        frShp.vertices = [[42, 1810], [1038, 1810]];
        frShp.closed = false;
        frPath.property("Path").setValue(frShp);
        var frStr = frGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        frStr.property("Color").setValue(COL.colRule);
        frStr.property("Stroke Width").setValue(1.5);

        // 4. Scrolling Protocol Precomp + Feathered Alpha Viewport Mask
        var lyricsPreLayer = master.layers.add(lyricsComp);
        lyricsPreLayer.name = "PROTOCOL_Scrolling_Content";

        var viewMask = master.layers.addSolid(COL.white, "MATTE_Protocol_Viewport", W, H, 1.0, SONG_DUR);
        var vmAtom = viewMask.property("Masks").addProperty("ADBE Mask Atom");
        var vmShp = new Shape();
        vmShp.vertices = [[40, 436], [1040, 436], [1040, 1756], [40, 1756]];
        vmShp.closed = true;
        vmAtom.property("Mask Path").setValue(vmShp);
        vmAtom.property("Mask Feather").setValue([0, 56]);
        setTrackMatteCompat(lyricsPreLayer, viewMask, TrackMatteType.ALPHA);

        // 5. Pinned Dark-Navy Header with Prominent Mobile Topic Banner Pill (y = 38..418)
        var headBg = addRectShape(master, "HEADER_Dark_Panel", 1004, 380, 32, COL.headerBg, COL.headerBorder, 1.5);
        headBg.property("Position").setValue([W / 2, 228]);
        headBg.outPoint = SONG_DUR;
        var hDs = headBg.property("Effects").addProperty("ADBE Drop Shadow");
        hDs.property("Opacity").setValue(58);
        hDs.property("Direction").setValue(180);
        hDs.property("Distance").setValue(14);
        hDs.property("Softness").setValue(32);

        // HIGH-CONTRAST MOBILE TOPIC BANNER PILL (Instantly visible on tiny phone screens!)
        var topicBannerBg = addRectShape(master, "HEADER_Topic_Banner_BG", 672, 48, 12, COL.amberSignal, null, 0);
        topicBannerBg.property("Position").setValue([80 + 672 / 2, 92]);
        topicBannerBg.outPoint = SONG_DUR;

        var topicBannerTxt = master.layers.addText("THEMA  \u00b7  MELDUNG EINES UNFALLS");
        topicBannerTxt.name = "HEADER_Topic_Banner_TXT";
        var tdTB = topicBannerTxt.property("Source Text").value;
        tdTB.font = "SegoeUIBlack";
        tdTB.fontSize = 24;
        tdTB.fillColor = COL.inkDark;
        tdTB.tracking = 35;
        tdTB.justification = ParagraphJustification.CENTER_JUSTIFY;
        topicBannerTxt.property("Source Text").setValue(tdTB);
        topicBannerTxt.property("Position").setValue([80 + 672 / 2, 101]);
        topicBannerTxt.outPoint = SONG_DUR;

        // Live MM:SS / 02:13 Timecode right of Topic Banner
        var timeTxt = master.layers.addText("00:00 / 02:13");
        timeTxt.name = "HEADER_Live_Time";
        var tdTime = timeTxt.property("Source Text").value;
        tdTime.font = "CascadiaMono-Roman";
        tdTime.fontSize = 20;
        tdTime.fillColor = COL.inkLight;
        tdTime.tracking = 35;
        tdTime.justification = ParagraphJustification.RIGHT_JUSTIFY;
        timeTxt.property("Source Text").setValue(tdTime);
        timeTxt.property("Position").setValue([996, 100]);
        timeTxt.outPoint = SONG_DUR;
        timeTxt.property("Source Text").expression =
            "var t = Math.min(133, Math.floor(time)); " +
            "var m = Math.floor(t / 60); var s = t % 60; " +
            "(m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + ' / 02:13';";

        // Bold White Main Episode Title
        var titleTxt = master.layers.addText("Meldung eines Unfalls");
        titleTxt.name = "HEADER_Title";
        var tdTitle = titleTxt.property("Source Text").value;
        tdTitle.font = "SegoeUIBlack";
        tdTitle.fontSize = 52;
        tdTitle.fillColor = COL.white;
        tdTitle.tracking = -12;
        tdTitle.justification = ParagraphJustification.LEFT_JUSTIFY;
        titleTxt.property("Source Text").setValue(tdTitle);
        titleTxt.property("Position").setValue([80, 192]);
        titleTxt.outPoint = SONG_DUR;

        // Structured Incident Case Metadata Chips
        var chips = [
            { name: "CHIP_Datum",   x: 80,  w: 248, txt: "DATUM: SAMSTAG",   bg: COL.chipBg,      bd: COL.chipBorder, tc: COL.inkLight    },
            { name: "CHIP_Objekt",  x: 342, w: 236, txt: "OBJEKT: HANDY",    bg: COL.chipBg,      bd: COL.chipBorder, tc: COL.inkLight    },
            { name: "CHIP_Schaden", x: 592, w: 266, txt: "SCHADEN: 100 EUR", bg: COL.chipAmberBg, bd: COL.amberSignal,tc: COL.amberBright }
        ];
        for (var cIdx = 0; cIdx < chips.length; cIdx++) {
            var ch = chips[cIdx];
            var chBg = addRectShape(master, ch.name + "_BG", ch.w, 34, 8, ch.bg, ch.bd, 1.3);
            chBg.property("Position").setValue([ch.x + ch.w / 2, 242]);
            chBg.outPoint = SONG_DUR;
            var chTxt = master.layers.addText(ch.txt);
            chTxt.name = ch.name + "_TXT";
            var tdCh = chTxt.property("Source Text").value;
            tdCh.font = "CascadiaMono-Roman";
            tdCh.fontSize = 16;
            tdCh.fillColor = ch.tc;
            tdCh.tracking = 55;
            tdCh.justification = ParagraphJustification.CENTER_JUSTIFY;
            chTxt.property("Source Text").setValue(tdCh);
            chTxt.property("Position").setValue([ch.x + ch.w / 2, 248]);
            chTxt.outPoint = SONG_DUR;
        }

        // Dynamic Section Status Pill
        var dynPillBg = addRectShape(master, "HEADER_Section_Pill_BG", 488, 44, 10, COL.introAccent, null, 0);
        dynPillBg.property("Position").setValue([80 + 488 / 2, 316]);
        dynPillBg.outPoint = SONG_DUR;
        var pillColorProp = dynPillBg.property("Contents").property(1).property("Contents").property("ADBE Vector Graphic - Fill").property("Color");

        var dynPillTxt = master.layers.addText("INTRO  \u00b7  ANREDE");
        dynPillTxt.name = "HEADER_Section_Label";
        var tdDyn = dynPillTxt.property("Source Text").value;
        tdDyn.font = "CascadiaMono-Roman";
        tdDyn.fontSize = 19;
        tdDyn.fillColor = COL.white;
        tdDyn.tracking = 65;
        tdDyn.justification = ParagraphJustification.CENTER_JUSTIFY;
        dynPillTxt.property("Source Text").setValue(tdDyn);
        dynPillTxt.property("Position").setValue([80 + 488 / 2, 323]);
        dynPillTxt.outPoint = SONG_DUR;

        var dynSrcProp = dynPillTxt.property("Source Text");
        for (var mIdx = 0; mIdx < secOrder.length; mIdx++) {
            var sm = SECTIONS_META[secOrder[mIdx]];
            var ck = pillColorProp.addKey(sm.start);
            pillColorProp.setValueAtKey(ck, sm.accent);
            pillColorProp.setInterpolationTypeAtKey(ck, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
            var tdStep = dynSrcProp.value;
            tdStep.text = sm.label;
            dynSrcProp.setValueAtTime(sm.start, tdStep);
        }

        // Live 104.0 BPM Glowing Signal-Amber Equalizer
        var eqBaseX = 830;
        var eqBaseY = 334;
        for (var b = 0; b < 10; b++) {
            var bar = addRectShape(master, "EQ_Bar_" + (b + 1), 9, 36, 4, COL.amberSignal, null, 0);
            bar.property("Anchor Point").setValue([0, 18]);
            bar.property("Position").setValue([eqBaseX + b * 17, eqBaseY]);
            bar.outPoint = SONG_DUR;
            var phaseOff = (b * 0.65).toFixed(2);
            var freqMul  = (b % 2 === 0 ? 1.0 : 2.0).toFixed(1);
            bar.property("Scale").expression =
                "var active = (time > 0.1 && time < 132.5) ? 1 : 0.15; " +
                "var beat = (time - 0.087) * (104.0 / 60) * " + freqMul + "; " +
                "var v = 24 + active * (38 * Math.abs(Math.sin(beat * Math.PI + " + phaseOff + ")) + 38 * Math.pow(Math.max(0, Math.cos((time - 0.087) * (104.0 / 60) * Math.PI)), 4)); " +
                "[100, Math.min(100, v)];";
        }

        // Slim Playback Progress Bar
        var progTrack = addRectShape(master, "PROGRESS_Track", 916, 6, 3, COL.chipBg, null, 0);
        progTrack.property("Position").setValue([W / 2, 380]);
        progTrack.outPoint = SONG_DUR;

        var progFill = addRectShape(master, "PROGRESS_Fill", 916, 6, 3, COL.amberSignal, null, 0);
        progFill.property("Anchor Point").setValue([-458, 0]);
        progFill.property("Position").setValue([82, 380]);
        progFill.outPoint = SONG_DUR;
        progFill.property("Scale").setValueAtTime(0, [0, 100]);
        progFill.property("Scale").setValueAtTime(SONG_DUR, [100, 100]);

        // 6. Clean Footer Strip
        var footTxt = master.layers.addText("DEUTSCH B1 / B2  \u00b7  MELDUNG EINES UNFALLS  \u00b7  AKTE #01");
        footTxt.name = "FOOTER_Tag";
        var tdFoot = footTxt.property("Source Text").value;
        tdFoot.font = "CascadiaMono-Roman";
        tdFoot.fontSize = 17;
        tdFoot.fillColor = COL.inkMuted;
        tdFoot.tracking = 100;
        tdFoot.justification = ParagraphJustification.CENTER_JUSTIFY;
        footTxt.property("Source Text").setValue(tdFoot);
        footTxt.property("Position").setValue([W / 2, 1852]);
        footTxt.property("Opacity").setValue(78);
        footTxt.outPoint = SONG_DUR;

        // 7. OPENING FULL-BLEED COVER THUMBNAIL (0.00..0.85s — guarantees crisp mobile grid cover!)
        if (coverItem) {
            var covLyr = master.layers.add(coverItem);
            covLyr.name = "INTRO_Cover_Thumbnail";
            var scFit = Math.max(W / coverItem.width, H / coverItem.height) * 100.0;
            var covSc = covLyr.property("Scale");
            covSc.setValueAtTime(0, [scFit, scFit]);
            covSc.setValueAtTime(0.60, [scFit * 1.03, scFit * 1.03]);
            var covPos = covLyr.property("Position");
            covPos.setValueAtTime(0, [W / 2, H / 2]);
            covPos.setValueAtTime(0.55, [W / 2, H / 2]);
            covPos.setValueAtTime(0.85, [W / 2, -H / 2 - 40]);
            applyEase(covPos, 2, 30, 85);
            applyEase(covPos, 3, 85, 25);
            covLyr.outPoint = 0.88;
        }

        // 8. UNIFIED BRAND OUTRO END-SCREEN (slides smoothly up at 133.00..133.42s, plays through 145.3s!)
        var outroLyr = master.layers.add(outroComp);
        outroLyr.name = "OUTRO_Brand_EndScreen";
        outroLyr.startTime = OUTRO_START;
        outroLyr.inPoint   = OUTRO_START - 0.35; // allow slide-up transition right as song fades
        // Actually start precomp at OUTRO_START so audio sync is 0.000ms exact, slide-up across 133.30..133.68s!
        outroLyr.inPoint   = OUTRO_START;
        var outPos = outroLyr.property("Position");
        outPos.setValueAtTime(OUTRO_START, [W / 2, H * 1.5]);
        outPos.setValueAtTime(OUTRO_START + 0.36, [W / 2, H / 2]);
        applyEase(outPos, 1, 20, 85);
        applyEase(outPos, 2, 85, 20);

        // 9. Master Combined 48kHz WAV Audio Track
        if (audioItem) {
            var audLyr = master.layers.add(audioItem);
            audLyr.name = "AUDIO_Ep03_Master_With_Outro";
            audLyr.startTime = 0;
        }

        var outFile = new File(RENDER_DIR + "/Ep03_Meldung_Unfall_9x16.mp4");
        var rqi = app.project.renderQueue.items.add(master);
        rqi.applyTemplate("Best Settings");
        var om = rqi.outputModule(1);
        om.applyTemplate("H.264 - Match Render Settings - 15 Mbps");
        try { om.setSettings({ "Output Audio": "On" }); } catch (e) {}
        om.file = outFile;

        var aepFile = new File(AEP_PATH);
        app.project.save(aepFile);
        log("Saved AEP project: " + AEP_PATH);
        log("BUILD_SUCCESS");
        app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
    } catch (err) {
        log("BUILD_ERROR: " + err.toString() + " at line " + err.line);
    }

    app.quit();
})();
