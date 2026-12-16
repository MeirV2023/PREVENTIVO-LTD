/* ============================================================================
   DEUTSCH B1/B2 — FORMELLE E-MAIL & BRIEF (KARAOKE LYRIC VIDEO BUILDER)
   Adobe After Effects 2024 ExtendScript (.jsx)

   Generates:
     - Project:  Deutsch_Brief_Lyrics_Sync.aep
     - Comp:     01_MASTER_Deutsch_Brief_9x16  (1080x1920, 30fps, 152.5s)
     - Render:   renders/Deutsch_Brief_Lyrics_9x16.mp4 (H.264 15 Mbps + 48kHz Audio)

   Aesthetic: Modern Editorial German Study Notebook (Kariertes Papier),
   real-time left-to-right marker highlighter sweep per sung line, automatic
   smooth scroll rig, color-coded section pills, margin tracker arrow &
   beat-reactive header equalizer synced to 104.6 BPM.
   ============================================================================ */

(function () {
    var ROOT_DIR   = "C:/Users/PC/antigravity/PREVENTIVO_LTD/deutsch_brief_lyric_video";
    var AEP_PATH   = ROOT_DIR + "/Deutsch_Brief_Lyrics_Sync.aep";
    var AUDIO_PATH = ROOT_DIR + "/audio/deutsch_brief_song_48k.wav";
    var RENDER_DIR = ROOT_DIR + "/renders";
    var LOG_PATH   = ROOT_DIR + "/build_log.txt";

    var renderFolder = new Folder(RENDER_DIR);
    if (!renderFolder.exists) { renderFolder.create(); }

    var lfInit = new File(LOG_PATH);
    lfInit.open("w");
    lfInit.writeln("=== DEUTSCH BRIEF LYRIC VIDEO AE BUILD START ===");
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
    // EDITORIAL NOTEBOOK PALETTE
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
        // Section Accent & Highlighter Marker Colors
        introAccent:   hexToRGB("#D97706"),
        introMark:     hexToRGB("#FDE047"),
        v1Accent:      hexToRGB("#2563EB"),
        v1Mark:        hexToRGB("#93C5FD"),
        chAccent:      hexToRGB("#059669"),
        chMark:        hexToRGB("#6EE7B7"),
        v2Accent:      hexToRGB("#E11D48"),
        v2Mark:        hexToRGB("#FDA4AF"),
        brAccent:      hexToRGB("#7C3AED"),
        brMark:        hexToRGB("#C4B5FD"),
        outroAccent:   hexToRGB("#0F172A"),
        outroMark:     hexToRGB("#FDE68A")
    };

    var SECTIONS_META = {
        intro:  { label: "INTRO  \u00b7  ANREDE",              accent: COL.introAccent, mark: COL.introMark, start: 0.00,   end: 9.15   },
        verse1: { label: "VERSE 1  \u00b7  ANFRAGE & INFOS",   accent: COL.v1Accent,    mark: COL.v1Mark,    start: 9.15,   end: 29.85  },
        chorus1:{ label: "CHORUS  \u00b7  DANK & GRUSSFORMEL", accent: COL.chAccent,    mark: COL.chMark,    start: 29.85,  end: 66.05  },
        verse2: { label: "VERSE 2  \u00b7  REKLAMATION",       accent: COL.v2Accent,    mark: COL.v2Mark,    start: 66.05,  end: 84.30  },
        bridge: { label: "BRIDGE  \u00b7  TERMIN VEREINBAREN", accent: COL.brAccent,    mark: COL.brMark,    start: 84.30,  end: 102.90 },
        chorus2:{ label: "CHORUS  \u00b7  DANK & GRUSSFORMEL", accent: COL.chAccent,    mark: COL.chMark,    start: 102.90, end: 139.50 },
        outro:  { label: "OUTRO  \u00b7  ABSCHLUSS",           accent: COL.outroAccent, mark: COL.outroMark, start: 139.50, end: 152.50 }
    };

    // ------------------------------------------------------------------------
    // EXACT SYNCHRONIZED LYRICS TIMELINE (Verified against 48kHz WAV chunks)
    // Every German character encoded with Unicode escapes for bulletproof AE rendering
    // ------------------------------------------------------------------------
    var LYRICS = [
        // [Intro]
        { sec: "intro",  newSec: true,  t0: 2.60,   t1: 4.70,   txt: "Sehr geehrte Damen und Herren," },
        { sec: "intro",  newSec: false, t0: 4.90,   t1: 6.85,   txt: "Sehr geehrter Herr M\u00fcller," },
        { sec: "intro",  newSec: false, t0: 7.15,   t1: 8.95,   txt: "Sehr geehrte Frau M\u00fcller!" },

        // [Verse 1]
        { sec: "verse1", newSec: true,  t0: 9.25,   t1: 10.20,  txt: "Ich schreibe Ihnen," },
        { sec: "verse1", newSec: false, t0: 10.20,  t1: 11.55,  txt: "weil ich etwas wissen mag," },
        { sec: "verse1", newSec: false, t0: 11.55,  t1: 12.65,  txt: "Ich wende mich an Sie," },
        { sec: "verse1", newSec: false, t0: 12.65,  t1: 13.90,  txt: "da ich eine Frage hab." },
        { sec: "verse1", newSec: false, t0: 13.90,  t1: 16.25,  txt: "Ich interessiere mich f\u00fcr Ihren Kurs," },
        { sec: "verse1", newSec: false, t0: 16.25,  t1: 17.50,  txt: "und m\u00f6chte mich erkundigen," },
        { sec: "verse1", newSec: false, t0: 17.50,  t1: 18.60,  txt: "was ich machen muss." },
        { sec: "verse1", newSec: false, t0: 18.60,  t1: 19.95,  txt: "K\u00f6nnten Sie mir bitte mitteilen," },
        { sec: "verse1", newSec: false, t0: 19.95,  t1: 20.85,  txt: "wie das geht?" },
        { sec: "verse1", newSec: false, t0: 20.85,  t1: 21.95,  txt: "Ich w\u00fcrde gern wissen," },
        { sec: "verse1", newSec: false, t0: 21.95,  t1: 23.15,  txt: "ob der Platz noch steht." },
        { sec: "verse1", newSec: false, t0: 23.15,  t1: 24.30,  txt: "Bitte teilen Sie mir mit," },
        { sec: "verse1", newSec: false, t0: 24.30,  t1: 25.45,  txt: "wann, wo und wie," },
        { sec: "verse1", newSec: false, t0: 25.45,  t1: 26.55,  txt: "W\u00e4ren Sie so freundlich," },
        { sec: "verse1", newSec: false, t0: 26.55,  t1: 27.70,  txt: "mir das zu schicken?" },
        { sec: "verse1", newSec: false, t0: 27.70,  t1: 28.75,  txt: "Ich w\u00e4re Ihnen dankbar," },
        { sec: "verse1", newSec: false, t0: 28.75,  t1: 30.00,  txt: "wenn Sie mir das schicken k\u00f6nnten!" },

        // [Chorus 1]
        { sec: "chorus1",newSec: true,  t0: 29.95,  t1: 31.85,  txt: "Vielen Dank im Voraus" },
        { sec: "chorus1",newSec: false, t0: 31.85,  t1: 33.90,  txt: "f\u00fcr Ihre Bem\u00fchungen," },
        { sec: "chorus1",newSec: false, t0: 33.95,  t1: 37.60,  txt: "Ich bedanke mich f\u00fcr Ihre Hilfe," },
        { sec: "chorus1",newSec: false, t0: 38.95,  t1: 41.15,  txt: "Vielen Dank f\u00fcr Ihre schnelle Antwort!" },
        { sec: "chorus1",newSec: false, t0: 41.15,  t1: 43.55,  txt: "Ich freue mich auf Ihre Antwort," },
        { sec: "chorus1",newSec: false, t0: 43.55,  t1: 45.65,  txt: "F\u00fcr R\u00fcckfragen stehe ich Ihnen" },
        { sec: "chorus1",newSec: false, t0: 45.65,  t1: 47.55,  txt: "gern zur Verf\u00fcgung!" },
        { sec: "chorus1",newSec: false, t0: 47.65,  t1: 49.65,  txt: "Bitte antworten Sie mir" },
        { sec: "chorus1",newSec: false, t0: 49.65,  t1: 51.60,  txt: "bis zum zehnten Mai," },
        { sec: "chorus1",newSec: false, t0: 51.60,  t1: 54.15,  txt: "\u00dcber eine baldige Antwort" },
        { sec: "chorus1",newSec: false, t0: 54.15,  t1: 56.60,  txt: "w\u00fcrde ich mich freuen!" },
        { sec: "chorus1",newSec: false, t0: 56.70,  t1: 59.35,  txt: "Mit freundlichen Gr\u00fc\u00dfen," },
        { sec: "chorus1",newSec: false, t0: 59.40,  t1: 61.90,  txt: "freundliche Gr\u00fc\u00dfe," },
        { sec: "chorus1",newSec: false, t0: 61.95,  t1: 63.95,  txt: "Mit besten Gr\u00fc\u00dfen \u2014" },
        { sec: "chorus1",newSec: false, t0: 64.00,  t1: 66.10,  txt: "Vor- und Nachname!" },

        // [Verse 2]
        { sec: "verse2", newSec: true,  t0: 66.15,  t1: 67.45,  txt: "Ich bin damit nicht zufrieden," },
        { sec: "verse2", newSec: false, t0: 67.45,  t1: 68.55,  txt: "weil hier etwas nicht stimmt," },
        { sec: "verse2", newSec: false, t0: 68.55,  t1: 69.75,  txt: "Das Ger\u00e4t, das Produkt" },
        { sec: "verse2", newSec: false, t0: 69.75,  t1: 70.75,  txt: "funktioniert nicht!" },
        { sec: "verse2", newSec: false, t0: 70.75,  t1: 71.85,  txt: "Ich habe eins bestellt," },
        { sec: "verse2", newSec: false, t0: 71.85,  t1: 73.05,  txt: "aber das falsche erhalten," },
        { sec: "verse2", newSec: false, t0: 73.05,  t1: 74.15,  txt: "So kann ich das leider" },
        { sec: "verse2", newSec: false, t0: 74.15,  t1: 75.35,  txt: "wirklich nicht behalten." },
        { sec: "verse2", newSec: false, t0: 75.35,  t1: 77.35,  txt: "Ich erwarte, dass Sie das Problem" },
        { sec: "verse2", newSec: false, t0: 77.35,  t1: 79.05,  txt: "so schnell wie m\u00f6glich l\u00f6sen," },
        { sec: "verse2", newSec: false, t0: 79.10,  t1: 81.10,  txt: "Ich bitte Sie, mir das Geld" },
        { sec: "verse2", newSec: false, t0: 81.10,  t1: 82.45,  txt: "zur\u00fcckzuerstatten \u2014" },
        { sec: "verse2", newSec: false, t0: 82.50,  t1: 83.90,  txt: "ja, zur\u00fcckzuerstatten!" },

        // [Bridge]
        { sec: "bridge", newSec: true,  t0: 84.60,  t1: 85.90,  txt: "Leider kann ich nicht teilnehmen," },
        { sec: "bridge", newSec: false, t0: 85.90,  t1: 86.80,  txt: "da ich krank bin," },
        { sec: "bridge", newSec: false, t0: 86.80,  t1: 88.25,  txt: "Ich muss den Termin leider absagen," },
        { sec: "bridge", newSec: false, t0: 88.25,  t1: 89.30,  txt: "weil ich unterwegs bin." },
        { sec: "bridge", newSec: false, t0: 89.30,  t1: 90.65,  txt: "Ich bitte um Entschuldigung" },
        { sec: "bridge", newSec: false, t0: 90.65,  t1: 91.80,  txt: "f\u00fcr die Unannehmlichkeiten," },
        { sec: "bridge", newSec: false, t0: 91.80,  t1: 93.10,  txt: "K\u00f6nnten wir einen neuen Termin" },
        { sec: "bridge", newSec: false, t0: 93.10,  t1: 94.00,  txt: "vereinbaren?" },
        { sec: "bridge", newSec: false, t0: 94.00,  t1: 96.10,  txt: "Ich m\u00f6chte einen Termin vereinbaren," },
        { sec: "bridge", newSec: false, t0: 96.10,  t1: 97.10,  txt: "Ich h\u00e4tte am Montag" },
        { sec: "bridge", newSec: false, t0: 97.10,  t1: 98.25,  txt: "oder Dienstag Zeit." },
        { sec: "bridge", newSec: false, t0: 98.25,  t1: 100.65, txt: "Passt Ihnen der zehnte um zehn Uhr?" },
        { sec: "bridge", newSec: false, t0: 100.65, t1: 101.85, txt: "K\u00f6nnten wir den Termin" },
        { sec: "bridge", newSec: false, t0: 101.85, t1: 102.95, txt: "auf morgen verschieben?" },

        // [Chorus 2]
        { sec: "chorus2",newSec: true,  t0: 103.00, t1: 104.90, txt: "Vielen Dank im Voraus" },
        { sec: "chorus2",newSec: false, t0: 104.90, t1: 106.85, txt: "f\u00fcr Ihre Bem\u00fchungen," },
        { sec: "chorus2",newSec: false, t0: 106.90, t1: 110.60, txt: "Ich bedanke mich f\u00fcr Ihre Hilfe," },
        { sec: "chorus2",newSec: false, t0: 111.95, t1: 114.20, txt: "Vielen Dank f\u00fcr Ihre schnelle Antwort!" },
        { sec: "chorus2",newSec: false, t0: 114.20, t1: 116.60, txt: "Ich freue mich auf Ihre Antwort," },
        { sec: "chorus2",newSec: false, t0: 116.60, t1: 118.65, txt: "F\u00fcr R\u00fcckfragen stehe ich Ihnen" },
        { sec: "chorus2",newSec: false, t0: 118.65, t1: 120.55, txt: "gern zur Verf\u00fcgung!" },
        { sec: "chorus2",newSec: false, t0: 120.70, t1: 122.70, txt: "Bitte antworten Sie mir" },
        { sec: "chorus2",newSec: false, t0: 122.70, t1: 124.75, txt: "bis zum zehnten Mai," },
        { sec: "chorus2",newSec: false, t0: 124.75, t1: 127.20, txt: "\u00dcber eine baldige Antwort" },
        { sec: "chorus2",newSec: false, t0: 127.20, t1: 129.65, txt: "w\u00fcrde ich mich freuen!" },
        { sec: "chorus2",newSec: false, t0: 129.75, t1: 132.40, txt: "Mit freundlichen Gr\u00fc\u00dfen," },
        { sec: "chorus2",newSec: false, t0: 132.45, t1: 135.00, txt: "freundliche Gr\u00fc\u00dfe," },
        { sec: "chorus2",newSec: false, t0: 135.05, t1: 137.05, txt: "Mit besten Gr\u00fc\u00dfen \u2014" },
        { sec: "chorus2",newSec: false, t0: 137.10, t1: 139.25, txt: "Vor- und Nachname!" },

        // [Outro]
        { sec: "outro",  newSec: true,  t0: 140.00, t1: 142.30, txt: "Sehr geehrte Damen und Herren..." },
        { sec: "outro",  newSec: false, t0: 142.45, t1: 144.65, txt: "Mit freundlichen Gr\u00fc\u00dfen," },
        { sec: "outro",  newSec: false, t0: 145.25, t1: 147.80, txt: "Vor- und Nachname!" }
    ];

    var W   = 1080;
    var H   = 1920;
    var FPS = 30;
    var DUR = 152.5;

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
        log("Initializing fresh AE 2024 project...");
        if (app.project && app.project.numItems > 0) {
            app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
            app.newProject();
        } else if (!app.project) {
            app.newProject();
        }
        app.project.bitsPerChannel = 8; // Fast clean 8-bpc for 2m32s editorial render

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
        // PRECOMP 1: SCROLLING LYRICS SHEET (masked cleanly inside master!)
        // --------------------------------------------------------------------
        var lyricsComp = app.project.items.addComp("PRE_Scrolling_Lyrics_Sheet", W, H, 1.0, DUR, FPS);
        lyricsComp.parentFolder = fPrecomp;

        var scrollRig = lyricsComp.layers.addNull();
        scrollRig.name = "SCROLL_RIG";
        scrollRig.property("Position").setValue([0, 0]);

        // Layout geometry inside the 1080x1920 squared notebook sheet
        var TEXT_X     = 150;    // Right of red margin rule (x=124), safe from binder holes
        var ROW_STEP   = 76;     // Crisp vertical spacing aligned to 38px squared grid
        var SEC_GAP    = 62;     // Extra breathing room before each new section pill
        var START_Y    = 430;    // Top start Y cleanly below the pinned header (y=340)
        var FOCUS_Y    = 840;    // Golden reading focus zone on mobile 9:16 screens

        var cursorY = START_Y;
        var rowYList = [];
        var secOrder = ["intro", "verse1", "chorus1", "verse2", "bridge", "chorus2", "outro"];

        log("Building " + LYRICS.length + " synchronized lyric rows + highlighters...");

        for (var i = 0; i < LYRICS.length; i++) {
            var item = LYRICS[i];
            var meta = SECTIONS_META[item.sec];

            if (item.newSec) {
                if (i > 0) cursorY += SEC_GAP;

                // Section Divider Tag Pill on the Notebook Sheet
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
                secPill.inPoint  = Math.max(0, meta.start - 20);
                secPill.outPoint = Math.min(DUR, meta.end + 18);

                secTxt.property("Position").setValue([TEXT_X + 7, secY]);
                secTxt.parent = scrollRig;
                secTxt.inPoint  = secPill.inPoint;
                secTxt.outPoint = secPill.outPoint;
                secTxt.moveBefore(secPill);

                cursorY += 74;
            }

            var rowY = cursorY;
            rowYList.push(rowY);

            // Create Text Layer first to measure exact pixel width via sourceRectAtTime!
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
            var hlW = Math.min(815, Math.round(bounds.width + 28));
            var hlH = 54;

            // Anchor text at left baseline so micro-scale pop expands cleanly rightward!
            txtLyr.property("Anchor Point").setValue([0, -14]);
            txtLyr.property("Position").setValue([TEXT_X, rowY - 14]);
            txtLyr.parent = scrollRig;

            // Trim layer active span strictly to viewport visibility window (8x faster render!)
            var visIn  = (i < 15) ? 0 : Math.max(0, item.t0 - 24);
            var visOut = (i > LYRICS.length - 15) ? DUR : Math.min(DUR, item.t1 + 22);
            txtLyr.inPoint  = visIn;
            txtLyr.outPoint = visOut;

            // Text Opacity choreography: 34% upcoming -> 100% active -> 56% sung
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

            // Real-Time Left-to-Right Karaoke Marker Highlighter Bar behind Text
            var hlLyr = addRectShape(lyricsComp, "HL_" + (i + 1), hlW, hlH, 10, meta.mark, null, 0);
            hlLyr.property("Anchor Point").setValue([-hlW / 2.0, 0]); // Left-edge anchor for L->R sweep!
            hlLyr.property("Position").setValue([TEXT_X - 14, rowY - 12]);
            hlLyr.property("Rotation").setValue((i % 2 === 0) ? -0.35 : 0.25); // Organic Stabilo marker feel!
            hlLyr.parent = scrollRig;
            hlLyr.moveAfter(txtLyr); // Place strictly behind the text layer!
            hlLyr.inPoint  = Math.max(0, item.t0 - 0.15);
            hlLyr.outPoint = visOut;

            // Sweep highlighter width from 0% -> 100% across [t0 .. t1] in sync with voice!
            var hlSc = hlLyr.property("Scale");
            hlSc.setValueAtTime(Math.max(0, item.t0 - 0.04), [0, 100]);
            hlSc.setValueAtTime(item.t1, [100, 100]);
            applyEase(hlSc, 1, 15, 25);
            applyEase(hlSc, 2, 25, 15);

            // Highlighter opacity: crisp 94% while singing -> soft 28% tinted residue after sung!
            var hlOp = hlLyr.property("Opacity");
            hlOp.setValueAtTime(Math.max(0, item.t0 - 0.08), 0);
            hlOp.setValueAtTime(item.t0, 94);
            hlOp.setValueAtTime(item.t1, 94);
            hlOp.setValueAtTime(Math.min(DUR - 0.05, item.t1 + 0.42), 28);

            cursorY += ROW_STEP;
        }

        // Compute smooth HOLD + GLIDE automatic page scroll keyframes on SCROLL_RIG
        var scrollPos = scrollRig.property("Position");
        var maxScroll = Math.max(0, cursorY - 1350);
        scrollPos.setValueAtTime(0, [0, 0]);
        var lastScrollY = 0;
        var lastScrollArrive = 0.0;

        for (var s = 0; s < LYRICS.length; s++) {
            var desiredScroll = Math.max(0, Math.min(maxScroll, rowYList[s] - FOCUS_Y));
            if (Math.abs(desiredScroll - lastScrollY) > 1.5) {
                var arriveTime = Math.max(0.50, LYRICS[s].t0 - 0.14);
                var departTime = arriveTime - 0.44;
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
        // Hold smoothly until end
        var endKey = scrollPos.addKey(DUR);
        scrollPos.setValueAtKey(endKey, [0, -lastScrollY]);

        // Margin Tracker Arrow (modern section-colored pointer locked to active line!)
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

        // Color-sync margin pointer cleanly with each section using HOLD keyframes
        var ptrColProp = ptrFill.property("Color");
        for (var pcIdx = 0; pcIdx < secOrder.length; pcIdx++) {
            var smP = SECTIONS_META[secOrder[pcIdx]];
            var pck = ptrColProp.addKey(smP.start);
            ptrColProp.setValueAtKey(pck, smP.accent);
            ptrColProp.setInterpolationTypeAtKey(pck, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }

        var ptrPos = ptrLyr.property("Position");
        var ptrOp  = ptrLyr.property("Opacity");
        ptrOp.setValueAtTime(0, 0);
        ptrOp.setValueAtTime(2.30, 0);
        ptrOp.setValueAtTime(2.58, 100);
        ptrOp.setValueAtTime(148.20, 100);
        ptrOp.setValueAtTime(149.20, 0);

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
                var ptDepart = Math.max(lastPtrArrive + 0.05, ptArrive - 0.18);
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
        // Subtle beat pulse on margin pointer (104.6 BPM synced to t0=0.305s)
        ptrLyr.property("Scale").expression =
            "var beat = (time - 0.305) * (104.6 / 60); var p = Math.pow(Math.max(0, Math.cos(beat * Math.PI)), 6); var s = 100 + p * 16; [s, s];";

        // --------------------------------------------------------------------
        // MASTER COMP: 01_MASTER_Deutsch_Brief_9x16 (1080x1920, 30fps)
        // --------------------------------------------------------------------
        var master = app.project.items.addComp("01_MASTER_Deutsch_Brief_9x16", W, H, 1.0, DUR, FPS);
        master.parentFolder = fMaster;

        // 1. Warm Desk Background Solid + Subtle Radial Vignette
        var deskSolid = master.layers.addSolid(COL.deskBg, "BG_Desk_Surface", W, H, 1.0, DUR);
        var vigFx = deskSolid.property("Effects").addProperty("ADBE Ramp");
        vigFx.property("Ramp Shape").setValue(2); // Radial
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

        // 3. Procedural Kariertes Papier (Squared Notebook Grid using fast AE Repeaters!)
        var gridLyr = master.layers.addShape();
        gridLyr.name = "PAPER_Kariert_Grid";
        gridLyr.property("Position").setValue([42, 40]);

        // Vertical grid lines (every 38px across 996px -> 26 lines)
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

        // Horizontal grid lines (every 38px down 1840px -> 48 lines)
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

        // 4. Classic Red Notebook Vertical Margin Line (x = 124)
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
        // Fades exiting lyrics softly beneath the header card and incoming lyrics cleanly at the bottom
        // while keeping the squared notebook grid & rounded corners 100% visible!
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

        // 7. Pinned Editorial Study Header Card (y = 40 .. 340, always crystal clear!)
        var headBg = addRectShape(master, "HEADER_Card_BG", 996, 302, 34, COL.paperHeader, hexToRGB("#DFD8C8"), 1.5);
        headBg.property("Position").setValue([W / 2, 191]);
        var hDs = headBg.property("Effects").addProperty("ADBE Drop Shadow");
        hDs.property("Opacity").setValue(24);
        hDs.property("Direction").setValue(180);
        hDs.property("Distance").setValue(10);
        hDs.property("Softness").setValue(24);

        // German Flag Accent Tricolor Bar (top-left of header card)
        var flagY = 104;
        var f1 = addRectShape(master, "FLAG_Black", 34, 8, 2, COL.flagBlack, null, 0);
        f1.property("Position").setValue([104, flagY]);
        var f2 = addRectShape(master, "FLAG_Red", 34, 8, 2, COL.flagRed, null, 0);
        f2.property("Position").setValue([142, flagY]);
        var f3 = addRectShape(master, "FLAG_Gold", 34, 8, 2, COL.flagGold, null, 0);
        f3.property("Position").setValue([180, flagY]);

        // Kicker Label next to Flag
        var kickerTxt = master.layers.addText("DEUTSCH B1 / B2  \u00b7  FORMELLE E-MAIL");
        kickerTxt.name = "HEADER_Kicker";
        var tdK = kickerTxt.property("Source Text").value;
        tdK.font = "CascadiaMono-Roman";
        tdK.fontSize = 21;
        tdK.fillColor = COL.inkMuted;
        tdK.tracking = 85;
        tdK.justification = ParagraphJustification.LEFT_JUSTIFY;
        kickerTxt.property("Source Text").setValue(tdK);
        kickerTxt.property("Position").setValue([216, 112]);

        // Bold Header Song Title
        var titleTxt = master.layers.addText("Sehr geehrte Damen & Herren");
        titleTxt.name = "HEADER_Title";
        var tdTitle = titleTxt.property("Source Text").value;
        tdTitle.font = "SegoeUIBlack";
        tdTitle.fontSize = 48;
        tdTitle.fillColor = COL.inkDark;
        tdTitle.tracking = -16;
        tdTitle.justification = ParagraphJustification.LEFT_JUSTIFY;
        titleTxt.property("Source Text").setValue(tdTitle);
        titleTxt.property("Position").setValue([88, 184]);

        // Dynamic Section Status Pill (changes color & text live per section!)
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
        for (var mIdx = 0; mIdx < secOrder.length; mIdx++) {
            var sm = SECTIONS_META[secOrder[mIdx]];
            var ck = pillColorProp.addKey(sm.start);
            pillColorProp.setValueAtKey(ck, sm.accent);
            pillColorProp.setInterpolationTypeAtKey(ck, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
            var tdStep = dynSrcProp.value;
            tdStep.text = sm.label;
            dynSrcProp.setValueAtTime(sm.start, tdStep);
        }

        // Live 104.6 BPM Mini Beat Equalizer (10 bars on right side of header!)
        var eqBaseX = 766;
        var eqBaseY = 250;
        for (var b = 0; b < 10; b++) {
            var bar = addRectShape(master, "EQ_Bar_" + (b + 1), 9, 34, 4, COL.flagRed, null, 0);
            bar.property("Anchor Point").setValue([0, 17]); // Bottom anchor so bars bounce upward!
            bar.property("Position").setValue([eqBaseX + b * 17, eqBaseY]);
            var phaseOff = (b * 0.65).toFixed(2);
            var freqMul  = (b % 2 === 0 ? 1.0 : 2.0).toFixed(1);
            bar.property("Scale").expression =
                "var active = (time > 0.2 && time < 149.0) ? 1 : 0.15; " +
                "var beat = (time - 0.305) * (104.6 / 60) * " + freqMul + "; " +
                "var v = 26 + active * (38 * Math.abs(Math.sin(beat * Math.PI + " + phaseOff + ")) + 36 * Math.pow(Math.max(0, Math.cos((time - 0.305) * (104.6 / 60) * Math.PI)), 4)); " +
                "[100, Math.min(100, v)];";
        }

        // Live MM:SS / 02:32 Timecode Display
        var timeTxt = master.layers.addText("00:00 / 02:32");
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
            "var t = Math.min(152, Math.floor(time)); " +
            "var m = Math.floor(t / 60); var s = t % 60; " +
            "(m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s + ' / 02:32';";

        // Slim Playback Progress Bar along Bottom Edge of Pinned Header (y = 304)
        var progTrack = addRectShape(master, "PROGRESS_Track", 900, 7, 4, hexToRGB("#E2DDD2"), null, 0);
        progTrack.property("Position").setValue([W / 2, 304]);

        var progFill = addRectShape(master, "PROGRESS_Fill", 900, 7, 4, COL.flagRed, null, 0);
        progFill.property("Anchor Point").setValue([-450, 0]);
        progFill.property("Position").setValue([90, 304]);
        progFill.property("Scale").setValueAtTime(0, [0, 100]);
        progFill.property("Scale").setValueAtTime(DUR, [100, 100]);

        // 8. Subtle Editorial Footer Watermark at Very Bottom of Sheet (y = 1838)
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
            audLyr.name = "AUDIO_Deutsch_Brief_Master";
            audLyr.startTime = 0;
        }

        // Configure Render Queue: H.264 15 Mbps MP4 + 48kHz Audio
        var outFile = new File(RENDER_DIR + "/Deutsch_Brief_Lyrics_9x16.mp4");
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
