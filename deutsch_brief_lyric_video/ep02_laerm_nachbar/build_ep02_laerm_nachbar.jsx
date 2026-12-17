/* ============================================================================
   DEUTSCH B1/B2 — SERIES EP.02: BESCHWERDE WEGEN LAERM (NACHBAR NACH 22 UHR)
   Adobe After Effects 2024 ExtendScript (.jsx)

   Generates:
     - Project:  Ep02_Laerm_Nachbar_Sync.aep
     - Comp:     01_MASTER_Ep02_Laerm_9x16  (1080x1920, 30fps, 79.5s)
     - Render:   renders/Ep02_Laerm_Nachbar_9x16.mp4 (H.264 + 48kHz Audio)

   Series Aesthetic: Editorial German Study Notebook (Kariertes Papier),
   real-time left-to-right Stabilo marker sweep per sung phrase, HOLD+GLIDE
   auto-scroll rig, section-color synced margin pointer & beat-reactive
   header equalizer synced to 98.0 BPM (t0 = 0.102s).
   ============================================================================ */

(function () {
    var ROOT_DIR   = "C:/Users/PC/antigravity/PREVENTIVO_LTD/deutsch_brief_lyric_video/ep02_laerm_nachbar";
    var AEP_PATH   = ROOT_DIR + "/Ep02_Laerm_Nachbar_Sync.aep";
    var AUDIO_PATH = ROOT_DIR + "/audio/ep02_laerm_nachbar_48k.wav";
    var RENDER_DIR = ROOT_DIR + "/renders";
    var LOG_PATH   = ROOT_DIR + "/build_log.txt";

    var renderFolder = new Folder(RENDER_DIR);
    if (!renderFolder.exists) { renderFolder.create(); }

    var lfInit = new File(LOG_PATH);
    lfInit.open("w");
    lfInit.writeln("=== EP02 LAERM NACHBAR AE BUILD START ===");
    lfInit.close();

    function log(msg) {
        var lf = new File(LOG_PATH);
        lf.open("a");
        lf.writeln(msg);
        lf.close();
    }

    function hexToRGB(hex) {
        hex = hex.replace("#", "");
        return [
            parseInt(hex.substring(0, 2), 16) / 255.0,
            parseInt(hex.substring(2, 4), 16) / 255.0,
            parseInt(hex.substring(4, 6), 16) / 255.0
        ];
    }

    // ------------------------------------------------------------------------
    // SERIES EDITORIAL NOTEBOOK PALETTE (Unified Brand System)
    // ------------------------------------------------------------------------
    var COL = {
        deskBg:        hexToRGB("#E6E0D6"),
        deskEdge:      hexToRGB("#D6CFC2"),
        paper:         hexToRGB("#FBF9F4"),
        paperHeader:   hexToRGB("#F7F4EC"),
        gridLine:      hexToRGB("#CFDDF0"),
        marginRed:     hexToRGB("#E57373"),
        holeFill:      hexToRGB("#DFD8CB"),
        holeRing:      hexToRGB("#C4BCAE"),
        inkDark:       hexToRGB("#0C1524"),
        inkSoft:       hexToRGB("#2B3D5B"),
        inkMuted:      hexToRGB("#64748B"),
        white:         hexToRGB("#FFFFFF"),
        flagBlack:     hexToRGB("#111317"),
        flagRed:       hexToRGB("#DD1C1A"),
        flagGold:      hexToRGB("#FFCE00"),
        // Section Accent & Stabilo Marker Colors
        introAccent:   hexToRGB("#D97706"),
        introMark:     hexToRGB("#FDE047"),
        v1Accent:      hexToRGB("#E11D48"),
        v1Mark:        hexToRGB("#FDA4AF"),
        breakAccent:   hexToRGB("#475569"),
        v2Accent:      hexToRGB("#2563EB"),
        v2Mark:        hexToRGB("#93C5FD"),
        outroAccent:   hexToRGB("#059669"),
        outroMark:     hexToRGB("#6EE7B7")
    };

    // Header pill schedule (includes live Guitar Solo break indicator!)
    var HEADER_SECTIONS = [
        { key: "intro",  label: "INTRO  \u00b7  ANREDE",              accent: COL.introAccent, start: 0.00  },
        { key: "verse1", label: "VERSE 1  \u00b7  BESCHWERDE & L\u00c4RM", accent: COL.v1Accent,    start: 10.60 },
        { key: "break1", label: "BREAK  \u00b7  GITARREN-SOLO",       accent: COL.breakAccent, start: 29.50 },
        { key: "verse2", label: "VERSE 2  \u00b7  FRIST & KONSEQUENZ",accent: COL.v2Accent,    start: 40.10 },
        { key: "outro",  label: "OUTRO  \u00b7  FORDERUNG & GRUSS",   accent: COL.outroAccent, start: 59.10 }
    ];

    var SECTIONS_META = {
        intro:  { label: "INTRO  \u00b7  ANREDE",                   accent: COL.introAccent, mark: COL.introMark },
        verse1: { label: "VERSE 1  \u00b7  BESCHWERDE & L\u00c4RM", accent: COL.v1Accent,    mark: COL.v1Mark    },
        verse2: { label: "VERSE 2  \u00b7  FRIST & KONSEQUENZ",     accent: COL.v2Accent,    mark: COL.v2Mark    },
        outro:  { label: "OUTRO  \u00b7  FORDERUNG & GRUSS",        accent: COL.outroAccent, mark: COL.outroMark }
    };

    // ------------------------------------------------------------------------
    // EXACT SYNCHRONIZED LYRICS TIMELINE (Verified against 48kHz WAV chunks, 98.0 BPM)
    // All German umlauts, Eszett, and dashes encoded as Unicode escapes
    // ------------------------------------------------------------------------
    var LYRICS = [
        // [Intro]
        { sec: "intro",  newSec: true,  t0: 3.60,  t1: 5.70,  txt: "Sehr geehrte Damen und Herren," },

        // [Verse 1]
        { sec: "verse1", newSec: true,  t0: 10.95, t1: 12.15, txt: "ich schreibe Ihnen," },
        { sec: "verse1", newSec: false, t0: 12.15, t1: 13.45, txt: "weil ich jeden Abend" },
        { sec: "verse1", newSec: false, t0: 13.45, t1: 15.00, txt: "nicht mehr schlafen kann:" },
        { sec: "verse1", newSec: false, t0: 15.70, t1: 17.65, txt: "Nach 22 Uhr macht mein Nachbar" },
        { sec: "verse1", newSec: false, t0: 17.65, t1: 19.20, txt: "laute Musik an." },
        { sec: "verse1", newSec: false, t0: 19.95, t1: 22.15, txt: "Ich bin damit nicht zufrieden" },
        { sec: "verse1", newSec: false, t0: 22.35, t1: 24.85, txt: "und habe gro\u00dfe Schwierigkeiten:" },
        { sec: "verse1", newSec: false, t0: 25.15, t1: 27.15, txt: "Seit wann gibt es im Haus" },
        { sec: "verse1", newSec: false, t0: 27.15, t1: 29.35, txt: "eine Hausordnung f\u00fcr die Ruhezeiten?" },

        // [Verse 2] (after Guitar Solo 29.5s..40.1s)
        { sec: "verse2", newSec: true,  t0: 40.40, t1: 41.80, txt: "Ich w\u00fcrde gern wissen," },
        { sec: "verse2", newSec: false, t0: 41.80, t1: 43.10, txt: "ob die Hausverwaltung" },
        { sec: "verse2", newSec: false, t0: 43.10, t1: 44.75, txt: "mit dem Nachbarn sprechen kann." },
        { sec: "verse2", newSec: false, t0: 44.85, t1: 46.90, txt: "K\u00f6nnten Sie mir bitte mitteilen," },
        { sec: "verse2", newSec: false, t0: 46.90, t1: 47.90, txt: "bis wann ich mit einer" },
        { sec: "verse2", newSec: false, t0: 47.90, t1: 49.40, txt: "Antwort rechnen kann?" },
        { sec: "verse2", newSec: false, t0: 49.85, t1: 51.80, txt: "Wenn der L\u00e4rm weitergeht," },
        { sec: "verse2", newSec: false, t0: 51.85, t1: 54.45, txt: "werde ich die Polizei informieren" },
        { sec: "verse2", newSec: false, t0: 54.75, t1: 56.30, txt: "und muss dann leider" },
        { sec: "verse2", newSec: false, t0: 56.30, t1: 58.90, txt: "einen Anwalt kontaktieren." },

        // [Outro]
        { sec: "outro",  newSec: true,  t0: 59.35, t1: 61.75, txt: "Ich erwarte, dass Sie das Problem" },
        { sec: "outro",  newSec: false, t0: 61.75, t1: 64.20, txt: "l\u00f6sen \u2013 am besten sofort." },
        { sec: "outro",  newSec: false, t0: 64.45, t1: 66.80, txt: "Ich bedanke mich f\u00fcr Ihre Hilfe" },
        { sec: "outro",  newSec: false, t0: 66.80, t1: 69.10, txt: "und freue mich auf Ihre Antwort." },
        { sec: "outro",  newSec: false, t0: 69.40, t1: 71.75, txt: "Mit freundlichen Gr\u00fc\u00dfen" },
        { sec: "outro",  newSec: false, t0: 72.05, t1: 74.75, txt: "[Vor- und Nachname]" }
    ];

    var W   = 1080;
    var H   = 1920;
    var FPS = 30;
    var DUR = 79.5; // Clean fadeout right after final reverb tail (~78.9s)

    // ------------------------------------------------------------------------
    // KEYFRAME & SHAPE HELPERS
    // ------------------------------------------------------------------------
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

    // ------------------------------------------------------------------------
    // BUILD MASTER COMPOSITION
    // ------------------------------------------------------------------------
    try {
        log("Initializing fresh AE 2024 project for Ep.02...");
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

        // Import synchronized 48kHz WAV audio
        var audioItem = null;
        var audioFile = new File(AUDIO_PATH);
        if (audioFile.exists) {
            audioItem = app.project.importFile(new ImportOptions(audioFile));
            audioItem.parentFolder = fAudio;
            log("Imported 48kHz WAV audio: " + AUDIO_PATH);
        } else {
            log("WARNING: Audio WAV missing at " + AUDIO_PATH);
        }

        // --------------------------------------------------------------------
        // PRECOMP 1: SCROLLING LYRICS SHEET
        // --------------------------------------------------------------------
        var lyricsComp = app.project.items.addComp("PRE_Scrolling_Lyrics_Sheet", W, H, 1.0, DUR, FPS);
        lyricsComp.parentFolder = fPrecomp;

        var scrollRig = lyricsComp.layers.addNull();
        scrollRig.name = "SCROLL_RIG";
        scrollRig.property("Position").setValue([0, 0]);

        var TEXT_X   = 150;  // Safely right of red margin rule (x=124)
        var ROW_STEP = 76;   // Crisp 2x38px grid rhythm
        var SEC_GAP  = 56;   // Breathing room between section pills
        var START_Y  = 430;  // Cleanly below pinned header (y=342)
        var FOCUS_Y  = 840;  // Golden vertical reading zone for 9:16 mobile

        var cursorY = START_Y;
        var rowYList = [];

        log("Building " + LYRICS.length + " synchronized lyric rows + highlighters...");

        for (var i = 0; i < LYRICS.length; i++) {
            var item = LYRICS[i];
            var meta = SECTIONS_META[item.sec];

            if (item.newSec) {
                if (i > 0) cursorY += SEC_GAP;

                var secY = cursorY;
                var secTxt = lyricsComp.layers.addText(meta.label);
                secTxt.name = "SEC_LBL_" + item.sec;
                var tdSec = secTxt.property("Source Text").value;
                tdSec.font = "CascadiaMono-Roman";
                tdSec.fontSize = 21;
                tdSec.fillColor = COL.white;
                tdSec.tracking = 80;
                tdSec.justification = ParagraphJustification.LEFT_JUSTIFY;
                secTxt.property("Source Text").setValue(tdSec);

                var secRect = secTxt.sourceRectAtTime(0, false);
                var pillW = Math.max(190, Math.round(secRect.width + 38));
                var pillH = 40;

                var secPill = addRectShape(lyricsComp, "SEC_PILL_" + item.sec, pillW, pillH, 10, meta.accent, null, 0);
                secPill.property("Position").setValue([TEXT_X + pillW / 2 - 12, secY - 7]);
                secPill.parent = scrollRig;

                secTxt.property("Position").setValue([TEXT_X + 7, secY]);
                secTxt.parent = scrollRig;
                secTxt.moveBefore(secPill);

                cursorY += 74;
            }

            var rowY = cursorY;
            rowYList.push(rowY);

            // Text layer first so we measure exact width with sourceRectAtTime!
            var txtLyr = lyricsComp.layers.addText(item.txt);
            txtLyr.name = "LYR_" + (i + 1) + "_" + item.sec;
            var td = txtLyr.property("Source Text").value;
            td.font = "SegoeUI-Bold";
            td.fontSize = 38;
            td.fillColor = COL.inkDark;
            td.tracking = -8;
            td.justification = ParagraphJustification.LEFT_JUSTIFY;
            txtLyr.property("Source Text").setValue(td);

            var bounds = txtLyr.sourceRectAtTime(0, false);
            var hlW = Math.min(820, Math.round(bounds.width + 28));
            var hlH = 54;

            // Left-baseline anchor so micro-scale expands rightward cleanly
            txtLyr.property("Anchor Point").setValue([0, -14]);
            txtLyr.property("Position").setValue([TEXT_X, rowY - 14]);
            txtLyr.parent = scrollRig;

            // Text Opacity: 34% upcoming -> 100% active -> 56% sung
            var opProp = txtLyr.property("Opacity");
            var preT   = Math.max(0.01, item.t0 - 0.14);
            var postT  = Math.min(DUR - 0.05, item.t1 + 0.30);
            opProp.setValueAtTime(0, 34);
            opProp.setValueAtTime(preT, 34);
            opProp.setValueAtTime(item.t0, 100);
            opProp.setValueAtTime(item.t1, 100);
            opProp.setValueAtTime(postT, 56);

            // Subtle elastic micro-scale emphasis when active (100% -> 103.5% -> 100%)
            var scProp = txtLyr.property("Scale");
            var midT = item.t0 + Math.min(0.28, (item.t1 - item.t0) * 0.35);
            scProp.setValueAtTime(preT, [100, 100]);
            scProp.setValueAtTime(midT, [103.5, 103.5]);
            scProp.setValueAtTime(postT, [100, 100]);
            applyEase(scProp, 1, 60, 70);
            applyEase(scProp, 2, 70, 70);
            applyEase(scProp, 3, 70, 60);

            // Left-to-Right Stabilo Marker Highlighter Bar behind Text
            var hlLyr = addRectShape(lyricsComp, "HL_" + (i + 1), hlW, hlH, 10, meta.mark, null, 0);
            hlLyr.property("Anchor Point").setValue([-hlW / 2.0, 0]);
            hlLyr.property("Position").setValue([TEXT_X - 14, rowY - 12]);
            hlLyr.property("Rotation").setValue((i % 2 === 0) ? -0.35 : 0.25);
            hlLyr.parent = scrollRig;
            hlLyr.moveAfter(txtLyr);
            hlLyr.inPoint = Math.max(0, item.t0 - 0.15);

            // Sweep highlighter 0% -> 100% across [t0 .. t1] in sync with voice
            var hlSc = hlLyr.property("Scale");
            hlSc.setValueAtTime(Math.max(0, item.t0 - 0.04), [0, 100]);
            hlSc.setValueAtTime(item.t1, [100, 100]);
            applyEase(hlSc, 1, 15, 25);
            applyEase(hlSc, 2, 25, 15);

            // Highlighter opacity: 94% active -> 28% soft studied-note residue
            var hlOp = hlLyr.property("Opacity");
            hlOp.setValueAtTime(Math.max(0, item.t0 - 0.08), 0);
            hlOp.setValueAtTime(item.t0, 94);
            hlOp.setValueAtTime(item.t1, 94);
            hlOp.setValueAtTime(Math.min(DUR - 0.05, item.t1 + 0.42), 28);

            cursorY += ROW_STEP;
        }

        // Smooth HOLD + GLIDE automatic page scroll keyframes on SCROLL_RIG
        var scrollPos = scrollRig.property("Position");
        var maxScroll = Math.max(0, cursorY - 1420);
        scrollPos.setValueAtTime(0, [0, 0]);
        var lastScrollY = 0;
        var lastScrollArrive = 0.0;

        for (var s = 0; s < LYRICS.length; s++) {
            var desiredScroll = Math.max(0, Math.min(maxScroll, rowYList[s] - FOCUS_Y));
            if (Math.abs(desiredScroll - lastScrollY) > 1.5) {
                var arriveTime = Math.max(0.50, LYRICS[s].t0 - 0.14);
                // Slightly longer graceful scroll right before Verse 2 after the guitar solo!
                var glideDur = (LYRICS[s].sec === "verse2" && LYRICS[s].newSec) ? 0.90 : 0.44;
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
        var endKey = scrollPos.addKey(DUR);
        scrollPos.setValueAtKey(endKey, [0, -lastScrollY]);

        // Margin Tracker Arrow (section-colored, locked to active line, dimmed softly during guitar solo!)
        var ptrLyr = lyricsComp.layers.addShape();
        ptrLyr.name = "MARGIN_ACTIVE_POINTER";
        var ptrGrp = ptrLyr.property("Contents").addProperty("ADBE Vector Group");
        var ptrPath = ptrGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var tri = new Shape();
        tri.vertices = [[-11, -11], [13, 0], [-11, 11]];
        tri.closed = true;
        ptrPath.property("Path").setValue(tri);
        var ptrFill = ptrGrp.property("Contents").addProperty("ADBE Vector Graphic - Fill");
        ptrFill.property("Color").setValue(COL.introAccent);
        ptrLyr.parent = scrollRig;
        ptrLyr.moveToBeginning();

        // Sync pointer color with section via HOLD keyframes
        var ptrColProp = ptrFill.property("Color");
        for (var pcIdx = 0; pcIdx < HEADER_SECTIONS.length; pcIdx++) {
            var hsP = HEADER_SECTIONS[pcIdx];
            var pck = ptrColProp.addKey(hsP.start);
            ptrColProp.setValueAtKey(pck, hsP.accent);
            ptrColProp.setInterpolationTypeAtKey(pck, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }

        var ptrPos = ptrLyr.property("Position");
        var ptrOp  = ptrLyr.property("Opacity");
        ptrOp.setValueAtTime(0, 0);
        ptrOp.setValueAtTime(3.30, 0);
        ptrOp.setValueAtTime(3.58, 100);
        // Gently dim pointer during the 10-second guitar solo (29.5s..39.9s)
        ptrOp.setValueAtTime(29.45, 100);
        ptrOp.setValueAtTime(29.95, 32);
        ptrOp.setValueAtTime(39.85, 32);
        ptrOp.setValueAtTime(40.30, 100);
        // Fade cleanly after final signature line
        ptrOp.setValueAtTime(75.10, 100);
        ptrOp.setValueAtTime(76.20, 0);

        var lastPtrArrive = 0.0;
        for (var p = 0; p < LYRICS.length; p++) {
            var targetY = rowYList[p] - 12;
            var ptArrive = Math.max(0.10, LYRICS[p].t0 - 0.02);
            if (p === 0) {
                var pk0 = ptrPos.addKey(ptArrive);
                ptrPos.setValueAtKey(pk0, [110, targetY]);
                lastPtrArrive = ptArrive;
            } else {
                var prevY = rowYList[p - 1] - 12;
                var glideP = (LYRICS[p].sec === "verse2" && LYRICS[p].newSec) ? 0.45 : 0.18;
                var ptDepart = Math.max(lastPtrArrive + 0.05, ptArrive - glideP);
                if (ptDepart < ptArrive - 0.04) {
                    var pkD = ptrPos.addKey(ptDepart);
                    ptrPos.setValueAtKey(pkD, [110, prevY]);
                    applyEase(ptrPos, pkD, 25, 78);
                }
                var pkA = ptrPos.addKey(ptArrive);
                ptrPos.setValueAtKey(pkA, [110, targetY]);
                applyEase(ptrPos, pkA, 82, 25);
                lastPtrArrive = ptArrive;
            }
        }
        // Beat pulse on margin pointer synced to 98.0 BPM (t0 = 0.102s)
        ptrLyr.property("Scale").expression =
            "var beat = (time - 0.102) * (98.0 / 60); var p = Math.pow(Math.max(0, Math.cos(beat * Math.PI)), 6); var s = 100 + p * 16; [s, s];";

        // --------------------------------------------------------------------
        // MASTER COMP: 01_MASTER_Ep02_Laerm_9x16 (1080x1920, 30fps)
        // --------------------------------------------------------------------
        var master = app.project.items.addComp("01_MASTER_Ep02_Laerm_9x16", W, H, 1.0, DUR, FPS);
        master.parentFolder = fMaster;

        // 1. Warm Desk Background Solid + Subtle Radial Vignette
        var deskSolid = master.layers.addSolid(COL.deskBg, "BG_Desk_Surface", W, H, 1.0, DUR);
        var vigFx = deskSolid.property("Effects").addProperty("ADBE Ramp");
        vigFx.property("Ramp Shape").setValue(2);
        vigFx.property("Start of Ramp").setValue([W * 0.5, H * 0.45]);
        vigFx.property("End of Ramp").setValue([W * 0.5, H * 1.15]);
        vigFx.property("Start Color").setValue([COL.deskBg[0], COL.deskBg[1], COL.deskBg[2], 1]);
        vigFx.property("End Color").setValue([COL.deskEdge[0], COL.deskEdge[1], COL.deskEdge[2], 1]);

        // 2. Crisp Cream Notebook Paper Card (996x1840) with Soft Shadow
        var paperCard = addRectShape(master, "PAPER_Sheet_Base", 996, 1840, 34, COL.paper, hexToRGB("#DDD6C8"), 2);
        paperCard.property("Position").setValue([W / 2, H / 2]);
        var ds = paperCard.property("Effects").addProperty("ADBE Drop Shadow");
        ds.property("Opacity").setValue(46);
        ds.property("Direction").setValue(180);
        ds.property("Distance").setValue(12);
        ds.property("Softness").setValue(38);

        // 3. Procedural Kariertes Papier (Squared Notebook Grid via fast Repeaters)
        var gridLyr = master.layers.addShape();
        gridLyr.name = "PAPER_Kariert_Grid";
        gridLyr.property("Position").setValue([42, 40]);

        var vGrp = gridLyr.property("Contents").addProperty("ADBE Vector Group");
        vGrp.name = "GridV";
        var vPath = vGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var vShp = new Shape();
        vShp.vertices = [[38, 12], [38, 1828]];
        vShp.closed = false;
        vPath.property("Path").setValue(vShp);
        var vStr = vGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        vStr.property("Color").setValue(COL.gridLine);
        vStr.property("Stroke Width").setValue(1.4);
        var vRep = vGrp.property("Contents").addProperty("ADBE Vector Filter - Repeater");
        vRep.property("Copies").setValue(25);
        vRep.property("Transform").property("Position").setValue([38, 0]);

        var hGrp = gridLyr.property("Contents").addProperty("ADBE Vector Group");
        hGrp.name = "GridH";
        var hPath = hGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var hShp = new Shape();
        hShp.vertices = [[12, 38], [984, 38]];
        hShp.closed = false;
        hPath.property("Path").setValue(hShp);
        var hStr = hGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        hStr.property("Color").setValue(COL.gridLine);
        hStr.property("Stroke Width").setValue(1.4);
        var hRep = hGrp.property("Contents").addProperty("ADBE Vector Filter - Repeater");
        hRep.property("Copies").setValue(47);
        hRep.property("Transform").property("Position").setValue([0, 38]);
        gridLyr.property("Opacity").setValue(62);

        // 4. Classic Red Notebook Vertical Margin Line (exact x = 124)
        var marginLyr = master.layers.addShape();
        marginLyr.name = "PAPER_Red_Margin";
        marginLyr.property("Position").setValue([0, 0]);
        var mGrp = marginLyr.property("Contents").addProperty("ADBE Vector Group");
        var mPath = mGrp.property("Contents").addProperty("ADBE Vector Shape - Group");
        var mShp = new Shape();
        mShp.vertices = [[124, 46], [124, 1874]];
        mShp.closed = false;
        mPath.property("Path").setValue(mShp);
        var mStr = mGrp.property("Contents").addProperty("ADBE Vector Graphic - Stroke");
        mStr.property("Color").setValue(COL.marginRed);
        mStr.property("Stroke Width").setValue(2.4);
        marginLyr.property("Opacity").setValue(64);

        // 5. Classic German 4-Hole Binder Punches along Left Margin (x = 80)
        var holeYs = [460, 790, 1130, 1460];
        for (var hIdx = 0; hIdx < holeYs.length; hIdx++) {
            var hole = addCircleShape(master, "PAPER_Hole_" + (hIdx + 1), 30, COL.holeFill, COL.holeRing, 2);
            hole.property("Position").setValue([80, holeYs[hIdx]]);
        }

        // 6. Scrolling Lyrics Precomp + Soft-Feathered Alpha Viewport Mask
        var lyricsPreLayer = master.layers.add(lyricsComp);
        lyricsPreLayer.name = "LYRICS_Scrolling_Content";

        var viewMask = master.layers.addSolid(COL.white, "MATTE_Lyrics_Viewport", W, H, 1.0, DUR);
        var vmAtom = viewMask.property("Masks").addProperty("ADBE Mask Atom");
        var vmShp = new Shape();
        vmShp.vertices = [[44, 360], [1036, 360], [1036, 1732], [44, 1732]];
        vmShp.closed = true;
        vmAtom.property("Mask Path").setValue(vmShp);
        vmAtom.property("Mask Feather").setValue([0, 62]);
        setTrackMatteCompat(lyricsPreLayer, viewMask, TrackMatteType.ALPHA);

        // 7. Pinned Editorial Study Header Card (Series Consistent Layout)
        var headBg = addRectShape(master, "HEADER_Card_BG", 996, 302, 34, COL.paperHeader, hexToRGB("#DFD8C8"), 1.5);
        headBg.property("Position").setValue([W / 2, 191]);
        var hDs = headBg.property("Effects").addProperty("ADBE Drop Shadow");
        hDs.property("Opacity").setValue(24);
        hDs.property("Direction").setValue(180);
        hDs.property("Distance").setValue(10);
        hDs.property("Softness").setValue(24);

        // German Flag Accent Tricolor Bar
        var flagY = 104;
        var f1 = addRectShape(master, "FLAG_Black", 34, 8, 2, COL.flagBlack, null, 0);
        f1.property("Position").setValue([104, flagY]);
        var f2 = addRectShape(master, "FLAG_Red", 34, 8, 2, COL.flagRed, null, 0);
        f2.property("Position").setValue([142, flagY]);
        var f3 = addRectShape(master, "FLAG_Gold", 34, 8, 2, COL.flagGold, null, 0);
        f3.property("Position").setValue([180, flagY]);

        // Kicker Label
        var kickerTxt = master.layers.addText("DEUTSCH B1 / B2  \u00b7  BESCHWERDE-BRIEF");
        kickerTxt.name = "HEADER_Kicker";
        var tdK = kickerTxt.property("Source Text").value;
        tdK.font = "CascadiaMono-Roman";
        tdK.fontSize = 21;
        tdK.fillColor = COL.inkMuted;
        tdK.tracking = 85;
        tdK.justification = ParagraphJustification.LEFT_JUSTIFY;
        kickerTxt.property("Source Text").setValue(tdK);
        kickerTxt.property("Position").setValue([216, 112]);

        // Bold Episode Title
        var titleTxt = master.layers.addText("Lauter Nachbar nach 22 Uhr");
        titleTxt.name = "HEADER_Title";
        var tdTitle = titleTxt.property("Source Text").value;
        tdTitle.font = "SegoeUIBlack";
        tdTitle.fontSize = 48;
        tdTitle.fillColor = COL.inkDark;
        tdTitle.tracking = -16;
        tdTitle.justification = ParagraphJustification.LEFT_JUSTIFY;
        titleTxt.property("Source Text").setValue(tdTitle);
        titleTxt.property("Position").setValue([88, 184]);

        // Dynamic Section Status Pill (snaps crisply with HOLD keyframes!)
        var dynPillBg = addRectShape(master, "HEADER_Section_Pill_BG", 460, 44, 12, COL.introAccent, null, 0);
        dynPillBg.property("Position").setValue([318, 232]);
        var pillColorProp = dynPillBg.property("Contents").property(1).property("Contents").property("ADBE Vector Graphic - Fill").property("Color");

        var dynPillTxt = master.layers.addText("INTRO  \u00b7  ANREDE");
        dynPillTxt.name = "HEADER_Section_Label";
        var tdDyn = dynPillTxt.property("Source Text").value;
        tdDyn.font = "CascadiaMono-Roman";
        tdDyn.fontSize = 20;
        tdDyn.fillColor = COL.white;
        tdDyn.tracking = 70;
        tdDyn.justification = ParagraphJustification.CENTER_JUSTIFY;
        dynPillTxt.property("Source Text").setValue(tdDyn);
        dynPillTxt.property("Position").setValue([318, 240]);

        var dynSrcProp = dynPillTxt.property("Source Text");
        for (var mIdx = 0; mIdx < HEADER_SECTIONS.length; mIdx++) {
            var sm = HEADER_SECTIONS[mIdx];
            var ck = pillColorProp.addKey(sm.start);
            pillColorProp.setValueAtKey(ck, sm.accent);
            pillColorProp.setInterpolationTypeAtKey(ck, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
            var tdStep = dynSrcProp.value;
            tdStep.text = sm.label;
            dynSrcProp.setValueAtTime(sm.start, tdStep);
        }

        // Live 98.0 BPM Mini Beat Equalizer (10 bars synced to t0=0.102s!)
        var eqBaseX = 766;
        var eqBaseY = 250;
        for (var b = 0; b < 10; b++) {
            var bar = addRectShape(master, "EQ_Bar_" + (b + 1), 9, 34, 4, COL.flagRed, null, 0);
            bar.property("Anchor Point").setValue([0, 17]);
            bar.property("Position").setValue([eqBaseX + b * 17, eqBaseY]);
            var phaseOff = (b * 0.65).toFixed(2);
            var freqMul  = (b % 2 === 0 ? 1.0 : 2.0).toFixed(1);
            bar.property("Scale").expression =
                "var active = (time > 0.1 && time < 77.9) ? 1 : 0.15; " +
                "var beat = (time - 0.102) * (98.0 / 60) * " + freqMul + "; " +
                "var v = 26 + active * (38 * Math.abs(Math.sin(beat * Math.PI + " + phaseOff + ")) + 36 * Math.pow(Math.max(0, Math.cos((time - 0.102) * (98.0 / 60) * Math.PI)), 4)); " +
                "[100, Math.min(100, v)];";
        }

        // Live MM:SS / 01:19 Timecode Display
        var timeTxt = master.layers.addText("00:00 / 01:19");
        timeTxt.name = "HEADER_Live_Time";
        var tdTime = timeTxt.property("Source Text").value;
        tdTime.font = "CascadiaMono-Roman";
        tdTime.fontSize = 20;
        tdTime.fillColor = COL.inkMuted;
        tdTime.tracking = 40;
        tdTime.justification = ParagraphJustification.RIGHT_JUSTIFY;
        timeTxt.property("Source Text").setValue(tdTime);
        timeTxt.property("Position").setValue([988, 112]);
        timeTxt.property("Source Text").expression =
            "var t = Math.min(79, Math.floor(time)); " +
            "var m = Math.floor(t / 60); var s = t % 60; " +
            "(m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + ' / 01:19';";

        // Slim Playback Progress Bar along Bottom Edge of Pinned Header
        var progTrack = addRectShape(master, "PROGRESS_Track", 900, 7, 4, hexToRGB("#E2DDD2"), null, 0);
        progTrack.property("Position").setValue([W / 2, 304]);

        var progFill = addRectShape(master, "PROGRESS_Fill", 900, 7, 4, COL.flagRed, null, 0);
        progFill.property("Anchor Point").setValue([-450, 0]);
        progFill.property("Position").setValue([90, 304]);
        progFill.property("Scale").setValueAtTime(0, [0, 100]);
        progFill.property("Scale").setValueAtTime(DUR, [100, 100]);

        // 8. Series Footer Watermark
        var footTxt = master.layers.addText("DEUTSCH LERNEN MIT MUSIK  \u00b7  FORMELLE REDEWENDUNGEN");
        footTxt.name = "FOOTER_Tag";
        var tdFoot = footTxt.property("Source Text").value;
        tdFoot.font = "CascadiaMono-Roman";
        tdFoot.fontSize = 18;
        tdFoot.fillColor = COL.inkMuted;
        tdFoot.tracking = 120;
        tdFoot.justification = ParagraphJustification.CENTER_JUSTIFY;
        footTxt.property("Source Text").setValue(tdFoot);
        footTxt.property("Position").setValue([W / 2, 1844]);
        footTxt.property("Opacity").setValue(70);

        // 9. Synchronized Original Audio Layer (48kHz Stereo WAV)
        if (audioItem) {
            var audLyr = master.layers.add(audioItem);
            audLyr.name = "AUDIO_Ep02_Laerm_Master";
            audLyr.startTime = 0;
        }

        // Configure Render Queue
        var outFile = new File(RENDER_DIR + "/Ep02_Laerm_Nachbar_9x16.mp4");
        var rqi = app.project.renderQueue.items.add(master);
        rqi.applyTemplate("Best Settings");
        var om = rqi.outputModule(1);
        om.applyTemplate("H.264 - Match Render Settings - 15 Mbps");
        try {
            om.setSettings({ "Output Audio": "On" });
        } catch (aeAudioErr) {
            log("Note: Output Audio fallback: " + aeAudioErr.toString());
        }
        om.file = outFile;

        // Save Editable .aep Project File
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
