/* ============================================================================
   DEUTSCH B1/B2 — EP.04: SCHADENSMELDUNG (700 EUR DEFEKTES HANDY)
   Adobe After Effects 2024 ExtendScript (.jsx)

   Generates:
     - Project:  Ep04_Schadensmeldung_Sync.aep
     - Comp:     01_MASTER_Ep04_Schadensmeldung_9x16  (1080x1920, 30fps, 95.0s)
     - Render:   renders/Ep04_Schadensmeldung_9x16.mp4

   BRAND NEW DESIGN SYSTEM (Legal-Financial Warranty Claim / Reklamation Card):
     - Deep Espresso-Burgundy Studio Backdrop (#240F16 -> #0C0508)
     - Warm Porcelain Legal Claim Sheet (#FFFDFB) with Left Continuous Claim
       Timeline Spine (x = 96), circular color-coded Section Milestone Nodes &
       animated glowing Active Tracking Pulse Node
     - Dramatic Deep Crimson-Burgundy Pinned Header (#6B121C) with:
         * Prominent Gold-Amber Mobile Topic Banner ("THEMA · SCHADENSMELDUNG")
         * Huge white title "Schadensmeldung" + glowing "700 €" cost badge
         * 3 structured claim chips ("HANDY: 500 EUR" | "DATEN: +200 EUR" | "FRIST: 20. AUGUST")
         * Live HOLD-keyframed section status pill + 105.0 BPM gold equalizer
     - Opening full-bleed Cover Preview (cover_ep04_schadensmeldung.jpg, 0.00..0.85s)
     - Unified Branded Outro End-Screen ("Mit Deutsch ein Profi - abonnier!", 83.00..95.00s)
   ============================================================================ */

(function () {
    var ROOT_DIR   = "C:/Users/PC/antigravity/PREVENTIVO_LTD/deutsch_brief_lyric_video/ep04_schadensmeldung";
    var SHARED_MOD = "C:/Users/PC/antigravity/PREVENTIVO_LTD/deutsch_brief_lyric_video/shared_outro/brand_outro_module.jsxinc";
    var AEP_PATH   = ROOT_DIR + "/Ep04_Schadensmeldung_Sync.aep";
    var AUDIO_PATH = ROOT_DIR + "/audio/ep04_master_with_outro_48k.wav";
    var COVER_PATH = ROOT_DIR + "/assets/cover_ep04_schadensmeldung.jpg";
    var RENDER_DIR = ROOT_DIR + "/renders";
    var LOG_PATH   = ROOT_DIR + "/build_log.txt";

    var renderFolder = new Folder(RENDER_DIR);
    if (!renderFolder.exists) { renderFolder.create(); }

    var lfInit = new File(LOG_PATH);
    lfInit.open("w");
    lfInit.writeln("=== EP04 SCHADENSMELDUNG (NEW CRIMSON CLAIM DESIGN + OUTRO) BUILD START ===");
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

    // ------------------------------------------------------------------------
    // NEW EP.04 PALETTE: CRIMSON-BURGUNDY & WARM PORCELAIN CLAIM TIMELINE
    // ------------------------------------------------------------------------
    var COL = {
        bgCenter:      hexToRGB("#2A1118"),
        bgEdge:        hexToRGB("#0D0508"),
        cardPaper:     hexToRGB("#FFFDFB"),
        cardBorder:    hexToRGB("#4A202B"),
        spineLine:     hexToRGB("#E6DDD6"),
        rowSubtle:     hexToRGB("#F3ECE6"),
        headerTop:     hexToRGB("#6E1420"),
        headerBot:     hexToRGB("#420A12"),
        headerBorder:  hexToRGB("#8F2230"),
        chipBg:        hexToRGB("#4D1019"),
        chipBorder:    hexToRGB("#8A2635"),
        chipGoldBg:    hexToRGB("#3B250B"),
        goldSignal:    hexToRGB("#F59E0B"),
        goldBright:    hexToRGB("#FDE047"),
        goldSoft:      hexToRGB("#FDE68A"),
        inkDark:       hexToRGB("#1C1917"),
        inkMuted:      hexToRGB("#78716C"),
        inkRoseLight:  hexToRGB("#F5D0D6"),
        white:         hexToRGB("#FFFFFF"),
        // Section Accent & Pastel Highlight Swatches
        introAccent:   hexToRGB("#D97706"),
        introMark:     hexToRGB("#FEF08A"),
        v1Accent:      hexToRGB("#DC2626"),
        v1Mark:        hexToRGB("#FECACA"),
        v2Accent:      hexToRGB("#0D9488"),
        v2Mark:        hexToRGB("#99F6E4"),
        brAccent:      hexToRGB("#7C3AED"),
        brMark:        hexToRGB("#DDD6FE"),
        outroAccent:   hexToRGB("#059669"),
        outroMark:     hexToRGB("#A7F3D0")
    };

    var AUDIO_OFFSET = 0.85; // Exact 850ms cover-preview offset matching ep04_master_with_outro_48k.wav
    var SONG_DUR     = 83.20;
    var OUTRO_START  = 83.00;
    var TOTAL_DUR    = 95.00;

    var SECTIONS_META = {
        intro:  { label: "INTRO  \u00b7  ANREDE",                   accent: COL.introAccent, mark: COL.introMark, start: 0.00,                end: 5.60  + AUDIO_OFFSET },
        verse1: { label: "VERSE 1  \u00b7  SCHADEN MELDEN",         accent: COL.v1Accent,    mark: COL.v1Mark,    start: 5.60 + AUDIO_OFFSET, end: 24.40 + AUDIO_OFFSET },
        verse2: { label: "VERSE 2  \u00b7  KOSTEN (700 EUR)",       accent: COL.v2Accent,    mark: COL.v2Mark,    start: 24.40 + AUDIO_OFFSET,end: 43.20 + AUDIO_OFFSET },
        bridge: { label: "BRIDGE  \u00b7  FRIST & RECHTSWEG",       accent: COL.brAccent,    mark: COL.brMark,    start: 43.20 + AUDIO_OFFSET,end: 61.15 + AUDIO_OFFSET },
        outro:  { label: "OUTRO  \u00b7  ANTWORT & GRUSS",          accent: COL.outroAccent, mark: COL.outroMark, start: 61.15 + AUDIO_OFFSET,end: SONG_DUR }
    };
    var secOrder = ["intro", "verse1", "verse2", "bridge", "outro"];

    // Raw vocal timestamps (AUDIO_OFFSET = +0.85s added automatically below!)
    var RAW_LYRICS = [
        // [Intro]
        { sec: "intro",  newSec: true,  t0: 0.10,  t1: 2.35,  txt: "Sehr geehrte Damen und Herren," },

        // [Verse 1]
        { sec: "verse1", newSec: true,  t0: 5.90,  t1: 7.80,  txt: "ich schreibe Ihnen heute," },
        { sec: "verse1", newSec: false, t0: 7.85,  t1: 10.35, txt: "denn ein gro\u00dfer Schaden steht nun an:" },
        { sec: "verse1", newSec: false, t0: 10.60, t1: 13.05, txt: "Ich m\u00f6chte Ihnen den Schaden melden" },
        { sec: "verse1", newSec: false, t0: 13.10, t1: 15.10, txt: "und fragen, was ich tun kann." },
        { sec: "verse1", newSec: false, t0: 15.40, t1: 17.55, txt: "Das Ger\u00e4t funktioniert nicht mehr," },
        { sec: "verse1", newSec: false, t0: 17.60, t1: 19.60, txt: "ich bin damit nicht zufrieden," },
        { sec: "verse1", newSec: false, t0: 19.80, t1: 22.05, txt: "deshalb habe ich Ihnen sofort" },
        { sec: "verse1", newSec: false, t0: 22.05, t1: 24.25, txt: "diese Nachricht hier geschrieben." },

        // [Verse 2]
        { sec: "verse2", newSec: true,  t0: 24.55, t1: 27.15, txt: "Das Handy hat 500 Euro gekostet" },
        { sec: "verse2", newSec: false, t0: 27.15, t1: 28.10, txt: "und ich habe es" },
        { sec: "verse2", newSec: false, t0: 28.10, t1: 29.45, txt: "vor zwei Monaten gekauft," },
        { sec: "verse2", newSec: false, t0: 29.60, t1: 31.85, txt: "mit Datenrettung sind es 700 Euro," },
        { sec: "verse2", newSec: false, t0: 31.85, t1: 33.75, txt: "weil leider gar nichts l\u00e4uft." },
        { sec: "verse2", newSec: false, t0: 34.15, t1: 36.15, txt: "K\u00f6nnten Sie mir bitte mitteilen," },
        { sec: "verse2", newSec: false, t0: 36.15, t1: 37.25, txt: "ob Sie mir mit den Kosten" },
        { sec: "verse2", newSec: false, t0: 37.25, t1: 38.40, txt: "helfen k\u00f6nnen?" },
        { sec: "verse2", newSec: false, t0: 38.60, t1: 39.80, txt: "Ich bitte Sie, mir das Geld" },
        { sec: "verse2", newSec: false, t0: 39.80, t1: 40.95, txt: "zur\u00fcckzuerstatten" },
        { sec: "verse2", newSec: false, t0: 40.95, t1: 42.95, txt: "und mir ein Datum zu nennen." },

        // [Bridge]
        { sec: "bridge", newSec: true,  t0: 43.45, t1: 45.25, txt: "Jetzt w\u00fcrde ich gern wissen," },
        { sec: "bridge", newSec: false, t0: 45.30, t1: 47.45, txt: "ob Sie die Kosten \u00fcbernehmen w\u00fcrden," },
        { sec: "bridge", newSec: false, t0: 47.55, t1: 49.45, txt: "ich erwarte, dass Sie das Problem" },
        { sec: "bridge", newSec: false, t0: 49.45, t1: 50.85, txt: "so schnell wie m\u00f6glich l\u00f6sen \u2013" },
        { sec: "bridge", newSec: false, t0: 50.90, t1: 52.00, txt: "ohne H\u00fcrden." },
        { sec: "bridge", newSec: false, t0: 52.10, t1: 54.45, txt: "Sollte der Betrag von 700 Euro" },
        { sec: "bridge", newSec: false, t0: 54.45, t1: 55.80, txt: "nicht bis zum zwanzigsten August" },
        { sec: "bridge", newSec: false, t0: 55.80, t1: 57.00, txt: "bei mir eintreffen," },
        { sec: "bridge", newSec: false, t0: 57.20, t1: 59.10, txt: "werde ich den Rechtsweg gehen \u2013" },
        { sec: "bridge", newSec: false, t0: 59.15, t1: 61.10, txt: "das wird Sie dann betreffen." },

        // [Outro]
        { sec: "outro",  newSec: true,  t0: 61.30, t1: 62.65, txt: "Bitte antworten Sie mir" },
        { sec: "outro",  newSec: false, t0: 62.65, t1: 64.00, txt: "bis zum zwanzigsten August," },
        { sec: "outro",  newSec: false, t0: 64.00, t1: 65.55, txt: "am besten sofort." },
        { sec: "outro",  newSec: false, t0: 65.75, t1: 67.80, txt: "Ich bedanke mich f\u00fcr Ihre Hilfe" },
        { sec: "outro",  newSec: false, t0: 67.95, t1: 70.35, txt: "und freue mich auf Ihre Antwort." },
        { sec: "outro",  newSec: false, t0: 70.75, t1: 72.75, txt: "\u00dcber eine baldige Antwort" },
        { sec: "outro",  newSec: false, t0: 72.75, t1: 74.75, txt: "w\u00fcrde ich mich freuen." },
        { sec: "outro",  newSec: false, t0: 75.15, t1: 77.20, txt: "Mit besten Gr\u00fc\u00dfen" },
        { sec: "outro",  newSec: false, t0: 77.45, t1: 79.95, holdUntil: 81.20, txt: "[Vor- und Nachname]" }
    ];

    var LYRICS = [];
    for (var li = 0; li < RAW_LYRICS.length; li++) {
        var r = RAW_LYRICS[li];
        LYRICS.push({
            sec: r.sec,
            newSec: r.newSec,
            t0: r.t0 + AUDIO_OFFSET,
            t1: r.t1 + AUDIO_OFFSET,
            holdUntil: r.holdUntil ? (r.holdUntil + AUDIO_OFFSET) : null,
            txt: r.txt
        });
    }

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

    function addCircleShape(comp, name, diam, fillColor, strokeColor, strokeWidth) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        var grp = lyr.property("Contents").addProperty("ADBE Vector Group");
        var ell = grp.property("Contents").addProperty("ADBE Vector Shape - Ellipse");
        ell.property("Size").setValue([diam, diam]);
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
        log("Initializing Ep.04 project...");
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
            log("Imported Ep.04 cover image: " + COVER_PATH);
        }

        // Build exact same unified Brand Outro Precomp (12.0s)
        var outroComp = buildBrandOutroComp(fPrecomp, W, H, FPS);
        log("Built shared Brand Outro precomp.");

        // --------------------------------------------------------------------
        // PRECOMP 1: SCROLLING CLAIM TIMELINE SHEET
        // --------------------------------------------------------------------
        var lyricsComp = app.project.items.addComp("PRE_Scrolling_Claim_Timeline", W, H, 1.0, SONG_DUR, FPS);
        lyricsComp.parentFolder = fPrecomp;

        var scrollRig = lyricsComp.layers.addNull();
        scrollRig.name = "SCROLL_RIG";
        scrollRig.property("Position").setValue([0, 0]);

        var SPINE_X  = 94;   // Continuous Claim Timeline Spine X
        var TEXT_X   = 152;  // Crisp reading margin right of timeline nodes
        var ROW_STEP = 76;
        var SEC_GAP  = 56;
        var START_Y  = 496;
        var FOCUS_Y  = 910;

        var cursorY = START_Y;
        var rowYList = [];
        var firstSecY = START_Y;

        log("Building " + LYRICS.length + " synchronized claim timeline rows...");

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
                var pillW = Math.max(190, Math.round(secRect.width + 38));
                var pillH = 38;

                var secPill = addRectShape(lyricsComp, "SEC_PILL_" + item.sec, pillW, pillH, 19, meta.accent, null, 0);
                secPill.property("Position").setValue([TEXT_X + pillW / 2 - 12, secY - 7]);
                secPill.parent = scrollRig;

                // Bold Circular Milestone Node on the Timeline Spine!
                var nodeOuter = addCircleShape(lyricsComp, "NODE_Sec_" + item.sec, 26, meta.accent, COL.cardPaper, 4);
                nodeOuter.property("Position").setValue([SPINE_X, secY - 7]);
                nodeOuter.parent = scrollRig;

                // Horizontal connector tick from Spine Node -> Section Pill
                var tickLyr = addRectShape(lyricsComp, "TICK_Sec_" + item.sec, 30, 3, 1, meta.accent, null, 0);
                tickLyr.property("Position").setValue([SPINE_X + 26, secY - 7]);
                tickLyr.parent = scrollRig;
                tickLyr.moveAfter(nodeOuter);

                secTxt.property("Position").setValue([TEXT_X + 7, secY]);
                secTxt.parent = scrollRig;
                secTxt.moveBefore(secPill);

                cursorY += 74;
            }

            var rowY = cursorY;
            rowYList.push(rowY);

            // Subtle mini dot on the timeline spine for every line
            var miniDot = addCircleShape(lyricsComp, "DOT_" + (i + 1), 9, COL.spineLine, null, 0);
            miniDot.property("Position").setValue([SPINE_X, rowY - 12]);
            miniDot.parent = scrollRig;

            // Lyric Text Layer (all 39 rows visible full duration — zero blank gaps!)
            var txtLyr = lyricsComp.layers.addText(item.txt);
            txtLyr.name = "LYR_" + (i + 1) + "_" + item.sec;
            var td = txtLyr.property("Source Text").value;
            td.font = "SegoeUI-Bold";
            td.fontSize = 36;
            td.fillColor = COL.inkDark;
            td.tracking = -8;
            td.justification = ParagraphJustification.LEFT_JUSTIFY;
            txtLyr.property("Source Text").setValue(td);

            var bounds = txtLyr.sourceRectAtTime(0, false);
            var hlW = Math.min(830, Math.round(bounds.width + 32));
            var hlH = 52;

            txtLyr.property("Anchor Point").setValue([0, -13]);
            txtLyr.property("Position").setValue([TEXT_X, rowY - 13]);
            txtLyr.parent = scrollRig;

            var preT  = Math.max(0.01, item.t0 - 0.14);
            var postT = Math.min(SONG_DUR - 0.05, activeEnd + 0.30);

            var opProp = txtLyr.property("Opacity");
            opProp.setValueAtTime(0, 32);
            opProp.setValueAtTime(preT, 32);
            opProp.setValueAtTime(item.t0, 100);
            opProp.setValueAtTime(activeEnd, 100);
            opProp.setValueAtTime(postT, 58);

            var scProp = txtLyr.property("Scale");
            var midT = item.t0 + Math.min(0.26, (item.t1 - item.t0) * 0.35);
            scProp.setValueAtTime(preT, [100, 100]);
            scProp.setValueAtTime(midT, [103.0, 103.0]);
            scProp.setValueAtTime(postT, [100, 100]);
            applyEase(scProp, 1, 60, 70);
            applyEase(scProp, 2, 70, 70);
            applyEase(scProp, 3, 70, 60);

            // Signature Highlight Card Pill (Sweeps L->R behind text with rounded capsule corners!)
            var hlLyr = addRectShape(lyricsComp, "HL_" + (i + 1), hlW, hlH, 12, meta.mark, null, 0);
            hlLyr.property("Anchor Point").setValue([-hlW / 2.0, 0]);
            hlLyr.property("Position").setValue([TEXT_X - 15, rowY - 11]);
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
            hlOp.setValueAtTime(Math.min(SONG_DUR - 0.05, activeEnd + 0.42), 28);

            cursorY += ROW_STEP;
        }

        // Continuous Vertical Timeline Spine Line spanning all sections (sent to very back!)
        var spineLyr = lyricsComp.layers.addShape();
        spineLyr.name = "TIMELINE_Vertical_Spine";
        spineLyr.property("Position").setValue([0, 0]);
        var spGrp = spineLyr.property("Contents").addProperty("ADBE Vector Group");
        var spPath = spGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var spShp = new Shape();
        spShp.vertices = [[SPINE_X, firstSecY - 7], [SPINE_X, rowYList[rowYList.length - 1] - 12]];
        spShp.closed = false;
        spPath.property("Path").setValue(spShp);
        var spStr = spGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        spStr.property("Color").setValue(COL.spineLine);
        spStr.property("Stroke Width").setValue(4);
        spineLyr.parent = scrollRig;
        spineLyr.moveToEnd();

        // Smooth HOLD + GLIDE automatic page scroll
        var scrollPos = scrollRig.property("Position");
        var maxScroll = Math.max(0, cursorY - 1440);
        scrollPos.setValueAtTime(0, [0, 0]);
        var lastScrollY = 0;
        var lastScrollArrive = 0.0;

        for (var s = 0; s < LYRICS.length; s++) {
            var desiredScroll = Math.max(0, Math.min(maxScroll, rowYList[s] - FOCUS_Y));
            if (Math.abs(desiredScroll - lastScrollY) > 1.5) {
                var arriveTime = Math.max(0.90, LYRICS[s].t0 - 0.16);
                var glideDur = (LYRICS[s].newSec && s > 1) ? 0.52 : 0.40;
                var departTime = arriveTime - glideDur;
                if (departTime > lastScrollArrive + 0.05) {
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

        // Glowing Active Timeline Pulse Orb riding down the spine (x = SPINE_X)!
        var activeOrb = addCircleShape(lyricsComp, "TIMELINE_Active_Pulse_Orb", 24, COL.introAccent, COL.cardPaper, 4);
        activeOrb.parent = scrollRig;
        activeOrb.moveToBeginning();

        var orbColProp = activeOrb.property("Contents").property(1).property("Contents").property("ADBE Vector Graphic - Fill").property("Color");
        for (var ocIdx = 0; ocIdx < secOrder.length; ocIdx++) {
            var smO = SECTIONS_META[secOrder[ocIdx]];
            var ock = orbColProp.addKey(smO.start);
            orbColProp.setValueAtKey(ock, smO.accent);
            orbColProp.setInterpolationTypeAtKey(ock, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }

        var orbPos = activeOrb.property("Position");
        var orbOp  = activeOrb.property("Opacity");
        orbOp.setValueAtTime(0, 0);
        orbOp.setValueAtTime(0.75, 0);
        orbOp.setValueAtTime(0.95, 100);
        // Dim softly during intro guitar riff (3.25..6.55s)
        orbOp.setValueAtTime(3.30, 100);
        orbOp.setValueAtTime(3.75, 35);
        orbOp.setValueAtTime(6.35, 35);
        orbOp.setValueAtTime(6.70, 100);
        orbOp.setValueAtTime(81.90, 100);
        orbOp.setValueAtTime(82.70, 0);

        var lastOrbArrive = 0.0;
        for (var p = 0; p < LYRICS.length; p++) {
            var targetY = rowYList[p] - 12;
            var ptArrive = Math.max(0.90, LYRICS[p].t0 - 0.02);
            if (p === 0) {
                var pk0 = orbPos.addKey(ptArrive);
                orbPos.setValueAtKey(pk0, [SPINE_X, targetY]);
                lastOrbArrive = ptArrive;
            } else {
                var prevY = rowYList[p - 1] - 12;
                var ptDepart = Math.max(lastOrbArrive + 0.05, ptArrive - 0.16);
                if (ptDepart < ptArrive - 0.04) {
                    var pkD = orbPos.addKey(ptDepart);
                    orbPos.setValueAtKey(pkD, [SPINE_X, prevY]);
                    applyEase(orbPos, pkD, 25, 78);
                }
                var pkA = orbPos.addKey(ptArrive);
                orbPos.setValueAtKey(pkA, [SPINE_X, targetY]);
                applyEase(orbPos, pkA, 82, 25);
                lastOrbArrive = ptArrive;
            }
        }
        // Beat-reactive pulse synced to 105.0 BPM (t0 = 0.069 + 0.85 = 0.919s)
        activeOrb.property("Scale").expression =
            "var beat = (time - 0.919) * (105.0 / 60); var p = Math.pow(Math.max(0, Math.cos(beat * Math.PI)), 6); var s = 100 + p * 22; [s, s];";

        // --------------------------------------------------------------------
        // MASTER COMP: 01_MASTER_Ep04_Schadensmeldung_9x16 (95.0s with Cover + Outro)
        // --------------------------------------------------------------------
        var master = app.project.items.addComp("01_MASTER_Ep04_Schadensmeldung_9x16", W, H, 1.0, TOTAL_DUR, FPS);
        master.parentFolder = fMaster;

        // 1. Deep Espresso-Burgundy Studio Backdrop
        var bgSolid = master.layers.addSolid(COL.bgEdge, "BG_Burgundy_Studio", W, H, 1.0, SONG_DUR);
        var bgRamp = bgSolid.property("Effects").addProperty("ADBE Ramp");
        bgRamp.property("Ramp Shape").setValue(2);
        bgRamp.property("Start of Ramp").setValue([W * 0.5, H * 0.32]);
        bgRamp.property("End of Ramp").setValue([W * 0.5, H * 1.05]);
        bgRamp.property("Start Color").setValue([COL.bgCenter[0], COL.bgCenter[1], COL.bgCenter[2], 1]);
        bgRamp.property("End Color").setValue([COL.bgEdge[0], COL.bgEdge[1], COL.bgEdge[2], 1]);

        // 2. Warm Porcelain Claim Document Card
        var cardBase = addRectShape(master, "CLAIM_Card_Base", 1004, 1844, 34, COL.cardPaper, COL.cardBorder, 2);
        cardBase.property("Position").setValue([W / 2, H / 2]);
        cardBase.outPoint = SONG_DUR;
        var cardDs = cardBase.property("Effects").addProperty("ADBE Drop Shadow");
        cardDs.property("Opacity").setValue(120);
        cardDs.property("Direction").setValue(180);
        cardDs.property("Distance").setValue(16);
        cardDs.property("Softness").setValue(46);

        // Footer Divider Line (y = 1810)
        var footRule = master.layers.addShape();
        footRule.name = "CLAIM_Footer_Rule";
        footRule.property("Position").setValue([0, 0]);
        footRule.outPoint = SONG_DUR;
        var frGrp = footRule.property("Contents").addProperty("ADBE Vector Group");
        var frPath = frGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var frShp = new Shape();
        frShp.vertices = [[42, 1810], [1038, 1810]];
        frShp.closed = false;
        frPath.property("Path").setValue(frShp);
        var frStr = frGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        frStr.property("Color").setValue(COL.spineLine);
        frStr.property("Stroke Width").setValue(1.5);

        // 3. Scrolling Claim Timeline Precomp + Soft-Feathered Alpha Viewport Mask
        var lyricsPreLayer = master.layers.add(lyricsComp);
        lyricsPreLayer.name = "CLAIM_Scrolling_Content";

        var viewMask = master.layers.addSolid(COL.white, "MATTE_Claim_Viewport", W, H, 1.0, SONG_DUR);
        var vmAtom = viewMask.property("Masks").addProperty("ADBE Mask Atom");
        var vmShp = new Shape();
        vmShp.vertices = [[40, 436], [1040, 436], [1040, 1756], [40, 1756]];
        vmShp.closed = true;
        vmAtom.property("Mask Path").setValue(vmShp);
        vmAtom.property("Mask Feather").setValue([0, 56]);
        setTrackMatteCompat(lyricsPreLayer, viewMask, TrackMatteType.ALPHA);

        // 4. Dramatic Deep Crimson-Burgundy Pinned Header (y = 38..418)
        var headBg = addRectShape(master, "HEADER_Crimson_Panel", 1004, 380, 34, COL.headerTop, COL.headerBorder, 1.8);
        headBg.property("Position").setValue([W / 2, 228]);
        headBg.outPoint = SONG_DUR;
        var headRamp = headBg.property("Effects").addProperty("ADBE Ramp");
        headRamp.property("Ramp Shape").setValue(1);
        headRamp.property("Start of Ramp").setValue([W / 2, 38]);
        headRamp.property("End of Ramp").setValue([W / 2, 418]);
        headRamp.property("Start Color").setValue([COL.headerTop[0], COL.headerTop[1], COL.headerTop[2], 1]);
        headRamp.property("End Color").setValue([COL.headerBot[0], COL.headerBot[1], COL.headerBot[2], 1]);
        var hDs = headBg.property("Effects").addProperty("ADBE Drop Shadow");
        hDs.property("Opacity").setValue(62);
        hDs.property("Direction").setValue(180);
        hDs.property("Distance").setValue(14);
        hDs.property("Softness").setValue(32);

        // HIGH-CONTRAST MOBILE TOPIC BANNER PILL ("THEMA · SCHADENSMELDUNG")
        var topicBg = addRectShape(master, "HEADER_Topic_Banner_BG", 620, 48, 12, COL.goldBright, null, 0);
        topicBg.property("Position").setValue([80 + 620 / 2, 92]);
        topicBg.outPoint = SONG_DUR;

        var topicTxt = master.layers.addText("THEMA  \u00b7  SCHADENSMELDUNG");
        topicTxt.name = "HEADER_Topic_Banner_TXT";
        var tdTB = topicTxt.property("Source Text").value;
        tdTB.font = "SegoeUIBlack";
        tdTB.fontSize = 24;
        tdTB.fillColor = COL.inkDark;
        tdTB.tracking = 40;
        tdTB.justification = ParagraphJustification.CENTER_JUSTIFY;
        topicTxt.property("Source Text").setValue(tdTB);
        topicTxt.property("Position").setValue([80 + 620 / 2, 101]);
        topicTxt.outPoint = SONG_DUR;

        // Live MM:SS / 01:22 Timecode right of Topic Banner
        var timeTxt = master.layers.addText("00:00 / 01:22");
        timeTxt.name = "HEADER_Live_Time";
        var tdTime = timeTxt.property("Source Text").value;
        tdTime.font = "CascadiaMono-Roman";
        tdTime.fontSize = 20;
        tdTime.fillColor = COL.inkRoseLight;
        tdTime.tracking = 35;
        tdTime.justification = ParagraphJustification.RIGHT_JUSTIFY;
        timeTxt.property("Source Text").setValue(tdTime);
        timeTxt.property("Position").setValue([996, 100]);
        timeTxt.outPoint = SONG_DUR;
        timeTxt.property("Source Text").expression =
            "var t = Math.max(0, Math.min(82, Math.floor(time - 0.85))); " +
            "var m = Math.floor(t / 60); var s = t % 60; " +
            "(m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + ' / 01:22';";

        // Bold White Hero Title + Right-Aligned Glowing "700 €" Claim Cost Pill!
        var titleTxt = master.layers.addText("Schadensmeldung");
        titleTxt.name = "HEADER_Title";
        var tdTitle = titleTxt.property("Source Text").value;
        tdTitle.font = "SegoeUIBlack";
        tdTitle.fontSize = 54;
        tdTitle.fillColor = COL.white;
        tdTitle.tracking = -12;
        tdTitle.justification = ParagraphJustification.LEFT_JUSTIFY;
        titleTxt.property("Source Text").setValue(tdTitle);
        titleTxt.property("Position").setValue([80, 194]);
        titleTxt.outPoint = SONG_DUR;

        var costBadgeBg = addRectShape(master, "HEADER_Cost_Badge_BG", 174, 58, 14, COL.chipGoldBg, COL.goldBright, 2.2);
        costBadgeBg.property("Position").setValue([909, 174]);
        costBadgeBg.outPoint = SONG_DUR;

        var costBadgeTxt = master.layers.addText("700 \u20ac");
        costBadgeTxt.name = "HEADER_Cost_Badge_TXT";
        var tdCB = costBadgeTxt.property("Source Text").value;
        tdCB.font = "SegoeUIBlack";
        tdCB.fontSize = 36;
        tdCB.fillColor = COL.goldBright;
        tdCB.tracking = 0;
        tdCB.justification = ParagraphJustification.CENTER_JUSTIFY;
        costBadgeTxt.property("Source Text").setValue(tdCB);
        costBadgeTxt.property("Position").setValue([909, 187]);
        costBadgeTxt.outPoint = SONG_DUR;

        // 3 Claim Case Metadata Chips (Row at y = 246)
        var chips = [
            { name: "CHIP_Handy", x: 80,  w: 256, txt: "HANDY: 500 EUR",   bg: COL.chipBg,     bd: COL.chipBorder, tc: COL.inkRoseLight },
            { name: "CHIP_Daten", x: 350, w: 266, txt: "DATEN: +200 EUR",  bg: COL.chipBg,     bd: COL.chipBorder, tc: COL.inkRoseLight },
            { name: "CHIP_Frist", x: 630, w: 292, txt: "FRIST: 20. AUGUST",bg: COL.chipGoldBg, bd: COL.goldSignal, tc: COL.goldBright   }
        ];
        for (var cIdx = 0; cIdx < chips.length; cIdx++) {
            var ch = chips[cIdx];
            var chBg = addRectShape(master, ch.name + "_BG", ch.w, 34, 8, ch.bg, ch.bd, 1.3);
            chBg.property("Position").setValue([ch.x + ch.w / 2, 246]);
            chBg.outPoint = SONG_DUR;
            var chTxt = master.layers.addText(ch.txt);
            chTxt.name = ch.name + "_TXT";
            var tdCh = chTxt.property("Source Text").value;
            tdCh.font = "CascadiaMono-Roman";
            tdCh.fontSize = 16;
            tdCh.fillColor = ch.tc;
            tdCh.tracking = 50;
            tdCh.justification = ParagraphJustification.CENTER_JUSTIFY;
            chTxt.property("Source Text").setValue(tdCh);
            chTxt.property("Position").setValue([ch.x + ch.w / 2, 252]);
            chTxt.outPoint = SONG_DUR;
        }

        // Dynamic Section Status Pill (Row at y = 318 — HOLD keyframed!)
        var dynPillBg = addRectShape(master, "HEADER_Section_Pill_BG", 488, 44, 22, COL.introAccent, null, 0);
        dynPillBg.property("Position").setValue([80 + 488 / 2, 318]);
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
        dynPillTxt.property("Position").setValue([80 + 488 / 2, 325]);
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

        // Live 105.0 BPM Glowing Gold Equalizer (10 bars!)
        var eqBaseX = 830;
        var eqBaseY = 336;
        for (var b = 0; b < 10; b++) {
            var bar = addRectShape(master, "EQ_Bar_" + (b + 1), 9, 36, 4, COL.goldBright, null, 0);
            bar.property("Anchor Point").setValue([0, 18]);
            bar.property("Position").setValue([eqBaseX + b * 17, eqBaseY]);
            bar.outPoint = SONG_DUR;
            var phaseOff = (b * 0.65).toFixed(2);
            var freqMul  = (b % 2 === 0 ? 1.0 : 2.0).toFixed(1);
            bar.property("Scale").expression =
                "var active = (time > 0.90 && time < 82.0) ? 1 : 0.15; " +
                "var beat = (time - 0.919) * (105.0 / 60) * " + freqMul + "; " +
                "var v = 24 + active * (38 * Math.abs(Math.sin(beat * Math.PI + " + phaseOff + ")) + 38 * Math.pow(Math.max(0, Math.cos((time - 0.919) * (105.0 / 60) * Math.PI)), 4)); " +
                "[100, Math.min(100, v)];";
        }

        // Slim Gold Playback Progress Bar (y = 380)
        var progTrack = addRectShape(master, "PROGRESS_Track", 916, 6, 3, COL.chipBg, null, 0);
        progTrack.property("Position").setValue([W / 2, 380]);
        progTrack.outPoint = SONG_DUR;

        var progFill = addRectShape(master, "PROGRESS_Fill", 916, 6, 3, COL.goldBright, null, 0);
        progFill.property("Anchor Point").setValue([-458, 0]);
        progFill.property("Position").setValue([82, 380]);
        progFill.outPoint = SONG_DUR;
        progFill.property("Scale").setValueAtTime(0, [0, 100]);
        progFill.property("Scale").setValueAtTime(SONG_DUR, [100, 100]);

        // 5. Clean Footer Strip
        var footTxt = master.layers.addText("DEUTSCH B1 / B2  \u00b7  SCHADENSMELDUNG  \u00b7  700 EUR ERSTATTUNG");
        footTxt.name = "FOOTER_Tag";
        var tdFoot = footTxt.property("Source Text").value;
        tdFoot.font = "CascadiaMono-Roman";
        tdFoot.fontSize = 17;
        tdFoot.fillColor = COL.inkMuted;
        tdFoot.tracking = 95;
        tdFoot.justification = ParagraphJustification.CENTER_JUSTIFY;
        footTxt.property("Source Text").setValue(tdFoot);
        footTxt.property("Position").setValue([W / 2, 1852]);
        footTxt.property("Opacity").setValue(80);
        footTxt.outPoint = SONG_DUR;

        // 6. OPENING FULL-BLEED COVER THUMBNAIL (0.00..0.85s -> slides cleanly up before first word at 0.95s!)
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

        // 7. UNIFIED BRAND OUTRO END-SCREEN (starts at exact 83.00s, plays 12.0s through 95.0s!)
        var outroLyr = master.layers.add(outroComp);
        outroLyr.name = "OUTRO_Brand_EndScreen";
        outroLyr.startTime = OUTRO_START;
        outroLyr.inPoint   = OUTRO_START;
        var outPos = outroLyr.property("Position");
        outPos.setValueAtTime(OUTRO_START, [W / 2, H * 1.5]);
        outPos.setValueAtTime(OUTRO_START + 0.36, [W / 2, H / 2]);
        applyEase(outPos, 1, 20, 85);
        applyEase(outPos, 2, 85, 20);

        // 8. Master Combined 48kHz WAV Audio Track
        if (audioItem) {
            var audLyr = master.layers.add(audioItem);
            audLyr.name = "AUDIO_Ep04_Master_With_Outro";
            audLyr.startTime = 0;
        }

        var outFile = new File(RENDER_DIR + "/Ep04_Schadensmeldung_9x16.mp4");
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
