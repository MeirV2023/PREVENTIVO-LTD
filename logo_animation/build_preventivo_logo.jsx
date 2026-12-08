/* ============================================================================
   PREVENTIVO LTD — Official Logo Animation Builder (Adobe After Effects 2024)
   Concept: "The Trade Fold" (Global Securities & Investment Advisory)
   Style DNA: Conceptual story-driven motion design (FreelStep Shorts rhythm +
              Swiss institutional fintech craft from preventivo-ltd.vercel.app)

   Generates:
     - 01_MASTER_Dark_Obsidian_16x9   (1920x1080, 60fps, 6.5s)
     - 02_MASTER_Light_Studio_16x9    (1920x1080, 60fps, 6.5s)
     - 03_MASTER_Vertical_Reels_9x16  (1080x1920, 60fps, 6.5s)
   ============================================================================ */

(function () {
    var ROOT_DIR = "C:/Users/PC/antigravity/PREVENTIVO_LTD/logo_animation";
    var AEP_PATH = ROOT_DIR + "/PREVENTIVO_LTD_Logo_Animation.aep";
    var SFX_PATH = ROOT_DIR + "/sfx/preventivo_sfx_master.wav";
    var RENDER_DIR = ROOT_DIR + "/renders";
    var LOG_PATH = ROOT_DIR + "/build_log.txt";

    var renderFolderObj = new Folder(RENDER_DIR);
    if (!renderFolderObj.exists) {
        renderFolderObj.create();
    }

    var logFile = new File(LOG_PATH);
    logFile.open("w");
    logFile.writeln("=== PREVENTIVO LTD AE BUILD START ===");
    logFile.close();
    function log(msg) {
        var lf = new File(LOG_PATH);
        lf.open("a");
        lf.writeln(msg);
        lf.close();
    }

    // ------------------------------------------------------------------------
    // COLOR PALETTE (Exact website CSS tokens from preventivo-ltd.vercel.app)
    // ------------------------------------------------------------------------
    function hexToRGB(hex) {
        hex = hex.replace("#", "");
        var r = parseInt(hex.substring(0, 2), 16) / 255.0;
        var g = parseInt(hex.substring(2, 4), 16) / 255.0;
        var b = parseInt(hex.substring(4, 6), 16) / 255.0;
        return [r, g, b];
    }

    var COL = {
        obsidian:       hexToRGB("#050709"),
        obsidianElev:   hexToRGB("#0D131F"),
        studioLight:    hexToRGB("#F4F5F7"),
        studioEdge:     hexToRGB("#E4E8F0"),
        white:          hexToRGB("#FFFFFF"),
        ink:            hexToRGB("#0B0E14"),
        inkMuted:       hexToRGB("#4B5568"),
        inkLightMuted:  hexToRGB("#9AA6BA"),
        vermilionTop:   hexToRGB("#FF4738"),
        vermilionMid:   hexToRGB("#F22938"),
        vermilionDeep:  hexToRGB("#C91628"),
        emerald:        hexToRGB("#22E584"),
        emeraldBright:  hexToRGB("#4EFFA6"),
        cobalt:         hexToRGB("#3B6BFF"),
        gridDark:       hexToRGB("#8AA4C8"),
        gridLight:      hexToRGB("#0B0E14")
    };

    var FPS = 60;
    var DUR = 6.5;

    // ------------------------------------------------------------------------
    // KEYFRAME & EASING HELPERS (Dimension-safe for AE 2024)
    // ------------------------------------------------------------------------
    function applyEase(prop, keyIndex, inInf, outInf, inSpd, outSpd) {
        if (typeof inSpd === "undefined") inSpd = 0;
        if (typeof outSpd === "undefined") outSpd = 0;
        var eIn = new KeyframeEase(inSpd, Math.max(0.1, Math.min(100, inInf)));
        var eOut = new KeyframeEase(outSpd, Math.max(0.1, Math.min(100, outInf)));
        var pvt = prop.propertyValueType;
        var dim = 1;
        if (pvt === PropertyValueType.ThreeD) {
            dim = 3;
        } else if (pvt === PropertyValueType.TwoD) {
            dim = 2;
        } else {
            // OneD, TwoD_SPATIAL, ThreeD_SPATIAL all expect 1-element ease arrays
            dim = 1;
        }
        var arrIn = [];
        var arrOut = [];
        for (var i = 0; i < dim; i++) {
            arrIn.push(eIn);
            arrOut.push(eOut);
        }
        prop.setTemporalEaseAtKey(keyIndex, arrIn, arrOut);
    }

    function setKeys(prop, times, values, easePairs) {
        for (var i = 0; i < times.length; i++) {
            prop.setValueAtTime(times[i], values[i]);
        }
        if (easePairs) {
            for (var k = 0; k < times.length; k++) {
                var ep = easePairs[k];
                if (ep) {
                    applyEase(prop, k + 1, ep[0], ep[1], ep.length > 2 ? ep[2] : 0, ep.length > 3 ? ep[3] : 0);
                }
            }
        }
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
    // EXACT SVG -> CUBIC BEZIER CONVERSION FOR PREVENTIVO FOLDED-RIBBON MARK
    // Exact paths from index.html & assets/favicon.svg:
    //   Top: M 3.50 29.00 L 3.50 11.00 A 9.50 9.50 0 1 1 18.36 18.84 Z
    //   Bot: M 16.67 20.00 L 18.36 21.16 A 9.50 9.50 0 1 1 3.50 29.00 Z
    // Centered at SVG (13.00, 20.00), scaled by U pixels per unit.
    // ------------------------------------------------------------------------
    function buildArcSegments(cx, cy, r, degStart, degEnd, segs, U) {
        var radStart = degStart * Math.PI / 180.0;
        var radEnd = degEnd * Math.PI / 180.0;
        var dTheta = (radEnd - radStart) / segs;
        var k = (4.0 / 3.0) * Math.tan(dTheta / 4.0);

        var verts = [];
        var inT = [];
        var outT = [];

        for (var i = 0; i <= segs; i++) {
            var th = radStart + i * dTheta;
            var sx = cx + r * Math.cos(th);
            var sy = cy + r * Math.sin(th);
            var px = (sx - 13.0) * U;
            var py = (sy - 20.0) * U;
            verts.push([px, py]);

            var tx = -r * k * Math.sin(th) * U;
            var ty = r * k * Math.cos(th) * U;

            inT.push(i === 0 ? [0, 0] : [-tx, -ty]);
            outT.push(i === segs ? [0, 0] : [tx, ty]);
        }
        return { verts: verts, inT: inT, outT: outT };
    }

    function createTopLobeShape(U) {
        var aEnd = Math.atan2(18.84 - 11.00, 18.36 - 13.00) * 180.0 / Math.PI; // +55.6406 deg
        var arc = buildArcSegments(13.0, 11.0, 9.5, 180.0, 360.0 + aEnd, 3, U);

        var verts = [[(3.50 - 13.0) * U, (29.00 - 20.0) * U]];
        var inT = [[0, 0]];
        var outT = [[0, 0]];

        for (var i = 0; i < arc.verts.length; i++) {
            verts.push(arc.verts[i]);
            inT.push(arc.inT[i]);
            outT.push(arc.outT[i]);
        }

        var sh = new Shape();
        sh.vertices = verts;
        sh.inTangents = inT;
        sh.outTangents = outT;
        sh.closed = true;
        return sh;
    }

    function createBottomLobeShape(U) {
        var aStart = Math.atan2(21.16 - 29.00, 18.36 - 13.00) * 180.0 / Math.PI; // -55.6406 deg
        var arc = buildArcSegments(13.0, 29.0, 9.5, aStart, 180.0, 3, U);

        var verts = [[(16.67 - 13.0) * U, (20.00 - 20.0) * U]];
        var inT = [[0, 0]];
        var outT = [[0, 0]];

        for (var i = 0; i < arc.verts.length; i++) {
            verts.push(arc.verts[i]);
            inT.push(arc.inT[i]);
            outT.push(arc.outT[i]);
        }

        var sh = new Shape();
        sh.vertices = verts;
        sh.inTangents = inT;
        sh.outTangents = outT;
        sh.closed = true;
        return sh;
    }

    function addPathShapeLayer(comp, name, shapeObj, fillCol, strokeCol, strokeW, labelIdx) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        if (labelIdx) lyr.label = labelIdx;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        grp.name = "PathGroup";
        var contents = grp.property("ADBE Vectors Group");
        var pathProp = contents.addProperty("ADBE Vector Shape - Group");
        pathProp.property("ADBE Vector Shape").setValue(shapeObj);

        if (fillCol) {
            var fill = contents.addProperty("ADBE Vector Graphic - Fill");
            fill.property("ADBE Vector Fill Color").setValue(fillCol);
        }
        if (strokeCol && strokeW > 0) {
            var stroke = contents.addProperty("ADBE Vector Graphic - Stroke");
            stroke.property("ADBE Vector Stroke Color").setValue(strokeCol);
            stroke.property("ADBE Vector Stroke Width").setValue(strokeW);
            stroke.property("ADBE Vector Stroke Line Cap").setValue(2); // Round Cap
            stroke.property("ADBE Vector Stroke Line Join").setValue(2); // Round Join
        }
        lyr.motionBlur = true;
        return lyr;
    }

    function addRectLayer(comp, name, w, h, roundness, fillCol, strokeCol, strokeW, labelIdx) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        if (labelIdx) lyr.label = labelIdx;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        grp.name = "RectGroup";
        var contents = grp.property("ADBE Vectors Group");
        var rect = contents.addProperty("ADBE Vector Shape - Rect");
        rect.property("ADBE Vector Rect Size").setValue([w, h]);
        if (roundness > 0) {
            rect.property("ADBE Vector Rect Roundness").setValue(roundness);
        }
        if (fillCol) {
            var fill = contents.addProperty("ADBE Vector Graphic - Fill");
            fill.property("ADBE Vector Fill Color").setValue(fillCol);
        }
        if (strokeCol && strokeW > 0) {
            var stroke = contents.addProperty("ADBE Vector Graphic - Stroke");
            stroke.property("ADBE Vector Stroke Color").setValue(strokeCol);
            stroke.property("ADBE Vector Stroke Width").setValue(strokeW);
        }
        return lyr;
    }

    function addCircleLayer(comp, name, diameter, fillCol, strokeCol, strokeW, labelIdx) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        if (labelIdx) lyr.label = labelIdx;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        grp.name = "CircleGroup";
        var contents = grp.property("ADBE Vectors Group");
        var ell = contents.addProperty("ADBE Vector Shape - Ellipse");
        ell.property("ADBE Vector Ellipse Size").setValue([diameter, diameter]);
        if (fillCol) {
            var fill = contents.addProperty("ADBE Vector Graphic - Fill");
            fill.property("ADBE Vector Fill Color").setValue(fillCol);
        }
        if (strokeCol && strokeW > 0) {
            var stroke = contents.addProperty("ADBE Vector Graphic - Stroke");
            stroke.property("ADBE Vector Stroke Color").setValue(strokeCol);
            stroke.property("ADBE Vector Stroke Width").setValue(strokeW);
            stroke.property("ADBE Vector Stroke Line Cap").setValue(2);
        }
        return lyr;
    }

    function addPolylineLayer(comp, name, points, closed, strokeCol, strokeW, labelIdx) {
        var sh = new Shape();
        sh.vertices = points;
        var z = [];
        for (var i = 0; i < points.length; i++) z.push([0, 0]);
        sh.inTangents = z;
        sh.outTangents = z;
        sh.closed = closed;
        var lyr = addPathShapeLayer(comp, name, sh, null, strokeCol, strokeW, labelIdx);
        var grp = lyr.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group");
        var trim = grp.addProperty("ADBE Vector Filter - Trim");
        trim.name = "Trim Paths 1";
        return { layer: lyr, trim: trim };
    }

    // ------------------------------------------------------------------------
    // PRECOMP BUILDER: 1000x1000 2x SUPERSAMPLED ANIMATED PREVENTIVO MARK
    // ------------------------------------------------------------------------
    function buildLogoMarkPrecomp(folder, name, isDark) {
        var comp = app.project.items.addComp(name, 1000, 1000, 1.0, DUR, FPS);
        comp.parentFolder = folder;
        comp.motionBlur = true;
        comp.shutterAngle = 160;
        var U = 18.0; // 19*18 = 342px wide, 37*18 = 666px tall

        // Master fold controller inside precomp
        var rig = comp.layers.addNull();
        rig.name = "CTRL_MarkInternal";
        rig.label = 11;
        rig.property("Position").setValue([500, 500]);

        // --- 1. LOWER LOBE (White on Dark / Obsidian #0B0E14 on Light) ---
        var botCol = isDark ? COL.white : COL.ink;
        var botLobe = addPathShapeLayer(comp, "SHP_Logo_LowerLobe", createBottomLobeShape(U), botCol, null, 0, 9);
        botLobe.parent = rig;
        botLobe.property("Position").setValue([0, 0]);

        // Radial Wipe sweep clockwise from crease (centered at C2 = [500, 662])
        // Wipe = 2 (Counterclockwise) means animating Completion 100 -> 0 REVEALS CLOCKWISE!
        var rwBot = botLobe.property("ADBE Effect Parade").addProperty("ADBE Radial Wipe");
        rwBot.property("ADBE Radial Wipe-0001").setValue(100); // Transition Completion
        rwBot.property("ADBE Radial Wipe-0002").setValue(34);  // Start Angle (diagonal crease ~1 o'clock)
        rwBot.property("ADBE Radial Wipe-0003").setValue([500, 662]); // Wipe Center = C2
        rwBot.property("ADBE Radial Wipe-0004").setValue(2);   // 2 = Counterclockwise wipe -> Clockwise reveal!
        rwBot.property("ADBE Radial Wipe-0005").setValue(5);   // Slight crisp feather
        setKeys(rwBot.property("ADBE Radial Wipe-0001"), [1.56, 2.24], [100, 0], [[20, 82], [88, 20]]);

        // Subtle counterbalance scale/rotation settle
        setKeys(botLobe.property("Scale"), [1.56, 2.18, 2.38], [[88, 88], [103.5, 103.5], [100, 100]], [[20, 80], [72, 60], [80, 20]]);
        setKeys(botLobe.property("Rotation"), [1.56, 2.26], [-10, 0], [[20, 80], [85, 20]]);
        setKeys(botLobe.property("Opacity"), [1.54, 1.62], [0, 100], [[30, 30], [30, 30]]);

        // Subtle drop shadow for sculptural fold depth between lobes
        var dsBot = botLobe.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
        dsBot.property("ADBE Drop Shadow-0001").setValue(isDark ? [0, 0, 0] : [0.04, 0.05, 0.08]);
        dsBot.property("ADBE Drop Shadow-0002").setValue(isDark ? 95 : 42); // Opacity (0-255)
        dsBot.property("ADBE Drop Shadow-0003").setValue(140); // Direction
        dsBot.property("ADBE Drop Shadow-0004").setValue(10);  // Distance
        dsBot.property("ADBE Drop Shadow-0005").setValue(28);  // Softness

        // --- 2. UPPER LOBE (Vermilion Gradient #FF4738 -> #C91628) ---
        var topLobe = addPathShapeLayer(comp, "SHP_Logo_UpperLobe", createTopLobeShape(U), COL.vermilionMid, null, 0, 1);
        topLobe.parent = rig;
        topLobe.property("Position").setValue([0, 0]);

        // Locked exact 2-stop Vermilion Linear Gradient Ramp matching website logoFoldHeader
        var rampTop = topLobe.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        rampTop.property("ADBE Ramp-0001").setValue([340, 195]);      // Start of Ramp (upper-left)
        rampTop.property("ADBE Ramp-0002").setValue(COL.vermilionTop); // #FF4738
        rampTop.property("ADBE Ramp-0003").setValue([540, 680]);      // End of Ramp (bottom-right)
        rampTop.property("ADBE Ramp-0004").setValue(COL.vermilionDeep); // #C91628
        rampTop.property("ADBE Ramp-0005").setValue(1);               // Linear Ramp

        // Radial Wipe sweep clockwise from vertical spine (centered at C1 = [500, 338])
        // Exact angle from C1=(13,11) to bottom spine tip (3.5,29) is 208 deg (AE clockwise from 12 o'clock).
        // Wipe = 2 (Counterclockwise) means Completion 100 -> 0 REVEALS CLOCKWISE cleanly up the spine & over the arch!
        var rwTop = topLobe.property("ADBE Effect Parade").addProperty("ADBE Radial Wipe");
        rwTop.property("ADBE Radial Wipe-0001").setValue(100);
        rwTop.property("ADBE Radial Wipe-0002").setValue(208); // Exact bottom-left spine tip!
        rwTop.property("ADBE Radial Wipe-0003").setValue([500, 338]); // Wipe Center = C1
        rwTop.property("ADBE Radial Wipe-0004").setValue(2);   // 2 = Counterclockwise wipe -> Clockwise reveal!
        rwTop.property("ADBE Radial Wipe-0005").setValue(6);
        setKeys(rwTop.property("ADBE Radial Wipe-0001"), [1.46, 2.20], [100, 0], [[20, 82], [88, 20]]);

        setKeys(topLobe.property("Scale"), [1.46, 2.15, 2.36], [[86, 86], [104.5, 104.5], [100, 100]], [[20, 82], [70, 60], [80, 20]]);
        setKeys(topLobe.property("Rotation"), [1.46, 2.22], [11, 0], [[20, 82], [85, 20]]);
        setKeys(topLobe.property("Opacity"), [1.44, 1.52], [0, 100], [[30, 30], [30, 30]]);

        // Subtle fold shadow cast by upper vermilion lobe onto lower lobe (real origami depth!)
        var dsTop = topLobe.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
        dsTop.property("ADBE Drop Shadow-0001").setValue([0.02, 0.02, 0.04]);
        dsTop.property("ADBE Drop Shadow-0002").setValue(isDark ? 115 : 64);
        dsTop.property("ADBE Drop Shadow-0003").setValue(148);
        dsTop.property("ADBE Drop Shadow-0004").setValue(12);
        dsTop.property("ADBE Drop Shadow-0005").setValue(30);

        // --- 3. LUMINOUS RIM CHASE TRACES (FreelStep Kinetic Vector Accents) ---
        var topRim = addPathShapeLayer(comp, "FX_RimTrace_Upper", createTopLobeShape(U), null, COL.vermilionTop, 6, 10);
        topRim.parent = rig;
        topRim.property("Position").setValue([0, 0]);
        var topRimTrim = topRim.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        setKeys(topRimTrim.property("ADBE Vector Trim End"),   [1.40, 2.18], [0, 100], [[20, 82], [85, 20]]);
        setKeys(topRimTrim.property("ADBE Vector Trim Start"), [1.56, 2.32], [0, 100], [[20, 80], [85, 20]]);
        setKeys(topRim.property("Opacity"), [1.38, 1.48, 2.22, 2.40], [0, 100, 95, 0], [[30, 30], [30, 30], [30, 30], [30, 30]]);
        if (isDark) {
            var glTopRim = topRim.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            glTopRim.property("ADBE Glo2-0002").setValue(40);  // Glow Threshold
            glTopRim.property("ADBE Glo2-0003").setValue(38);  // Glow Radius
            glTopRim.property("ADBE Glo2-0004").setValue(1.4); // Glow Intensity
        }

        var botRimCol = isDark ? COL.emeraldBright : COL.vermilionTop;
        var botRim = addPathShapeLayer(comp, "FX_RimTrace_Lower", createBottomLobeShape(U), null, botRimCol, 5, 10);
        botRim.parent = rig;
        botRim.property("Position").setValue([0, 0]);
        var botRimTrim = botRim.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        setKeys(botRimTrim.property("ADBE Vector Trim End"),   [1.52, 2.24], [0, 100], [[20, 82], [85, 20]]);
        setKeys(botRimTrim.property("ADBE Vector Trim Start"), [1.68, 2.38], [0, 100], [[20, 80], [85, 20]]);
        setKeys(botRim.property("Opacity"), [1.50, 1.60, 2.24, 2.42], [0, 90, 85, 0], [[30, 30], [30, 30], [30, 30], [30, 30]]);
        if (isDark) {
            var glBotRim = botRim.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            glBotRim.property("ADBE Glo2-0002").setValue(45);
            glBotRim.property("ADBE Glo2-0003").setValue(30);
            glBotRim.property("ADBE Glo2-0004").setValue(1.2);
        }

        // --- 4. DIAGONAL CREASE ENERGY SEAM (Flashes at impact beat 2.22s) ---
        var creasePts = [
            [(3.50 - 13.0) * U, (29.00 - 20.0) * U],
            [(18.36 - 13.0) * U, (18.84 - 20.0) * U]
        ];
        var creaseSeam = addPolylineLayer(comp, "FX_CreaseFlash", creasePts, false, isDark ? COL.white : COL.vermilionTop, 7, 10);
        creaseSeam.layer.parent = rig;
        creaseSeam.layer.property("Position").setValue([0, 0]);
        setKeys(creaseSeam.trim.property("ADBE Vector Trim End"),   [1.42, 2.15], [0, 100], [[20, 85], [85, 20]]);
        setKeys(creaseSeam.trim.property("ADBE Vector Trim Start"), [2.22, 2.52], [0, 100], [[20, 85], [85, 20]]);
        setKeys(creaseSeam.layer.property("Opacity"), [1.40, 1.48, 2.24, 2.54], [0, 100, 100, 0], [[30, 30], [30, 30], [30, 30], [30, 30]]);

        // --- 5. LUXURY METALLIC LIGHT SWEEP (2.22s Lock Impact + 4.25s Finale Glint) ---
        // Applied strictly inside the alpha-bounded precomp; BOTH Sweep & Edge Intensity drop to 0 when idle!
        var sweepAdj = comp.layers.addSolid([1, 1, 1], "FX_MarkLightSweep", 1000, 1000, 1.0);
        sweepAdj.adjustmentLayer = true;
        sweepAdj.label = 5;
        var ls = sweepAdj.property("ADBE Effect Parade").addProperty("CC Light Sweep");
        ls.property("CC Light Sweep-0002").setValue(-28); // Direction
        ls.property("CC Light Sweep-0003").setValue(1);   // Shape: Linear
        ls.property("CC Light Sweep-0004").setValue(90);  // Width
        ls.property("CC Light Sweep-0005").setValue(0);   // Sweep Intensity (keyframed)
        ls.property("CC Light Sweep-0006").setValue(0);   // Edge Intensity (keyframed -> 0 when idle!)
        ls.property("CC Light Sweep-0007").setValue(10);  // Edge Thickness
        ls.property("CC Light Sweep-0008").setValue(COL.white);
        // Pass 1 at Lock Impact (2.18 -> 2.75), Pass 2 at Hero Finale (4.20 -> 4.92)
        setKeys(ls.property("CC Light Sweep-0001"),
            [2.16, 2.74, 4.18, 4.94],
            [[160, 860], [880, 140], [140, 880], [900, 120]],
            [[30, 75], [82, 20], [30, 75], [82, 20]]
        );
        setKeys(ls.property("CC Light Sweep-0005"),
            [2.12, 2.22, 2.64, 2.78, 4.16, 4.28, 4.82, 4.98],
            [0, isDark ? 48 : 34, isDark ? 42 : 28, 0, 0, isDark ? 40 : 28, isDark ? 34 : 24, 0],
            null
        );
        setKeys(ls.property("CC Light Sweep-0006"),
            [2.12, 2.22, 2.64, 2.78, 4.16, 4.28, 4.82, 4.98],
            [0, 18, 16, 0, 0, 16, 14, 0],
            null
        );

        // Lock Impact Micro-Punch on internal rig
        setKeys(rig.property("Scale"), [2.18, 2.26, 2.48], [[100, 100], [106, 106], [100, 100]], [[25, 78], [55, 55], [82, 20]]);

        return comp;
    }

    // ------------------------------------------------------------------------
    // MASTER COMPOSITION BUILDER (Handles 16:9 Dark, 16:9 Light, AND 9:16 Vertical)
    // ------------------------------------------------------------------------
    function buildMasterComp(folder, compName, width, height, isDark, isVertical, logoPrecomp, sfxItem) {
        var comp = app.project.items.addComp(compName, width, height, 1.0, DUR, FPS);
        comp.parentFolder = folder;
        comp.motionBlur = true;
        comp.shutterAngle = 170;
        comp.bgColor = isDark ? COL.obsidian : COL.studioLight;

        var cx = width * 0.5;
        var cy = height * 0.5;

        // Global subtle breathing camera rig (all foreground scenes parented here)
        var camRig = comp.layers.addNull();
        camRig.name = "CTRL_CameraPush";
        camRig.label = 11;
        camRig.property("Position").setValue([cx, cy]);
        setKeys(camRig.property("Scale"), [0.0, 2.22, 2.45, 6.5], [[98.0, 98.0], [100.8, 100.8], [100.2, 100.2], [103.0, 103.0]], [[30, 30], [50, 50], [45, 45], [30, 30]]);

        // ====================================================================
        // 1. STUDIO / OBSIDIAN ATMOSPHERIC BACKGROUND
        // ====================================================================
        var bg = comp.layers.addSolid(isDark ? COL.obsidian : COL.studioLight, "BG_Backdrop", width, height, 1.0);
        bg.label = 8;
        var bgRamp = bg.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        bgRamp.property("ADBE Ramp-0001").setValue([cx, cy * 0.85]);
        bgRamp.property("ADBE Ramp-0002").setValue(isDark ? COL.obsidianElev : COL.white);
        bgRamp.property("ADBE Ramp-0003").setValue([cx, height * 1.15]);
        bgRamp.property("ADBE Ramp-0004").setValue(isDark ? COL.obsidian : COL.studioEdge);
        bgRamp.property("ADBE Ramp-0005").setValue(2); // Radial Ramp

        // Soft seamless volumetric brand aura orbs (oversized Solids + feathered elliptical masks -> 100% ZERO clipping!)
        function addSeamlessAura(auraName, auraCol, centerX, centerY, rx, ry, blendMode, opTimes, opVals, driftX, driftY) {
            var pad = 240;
            var aSol = comp.layers.addSolid(auraCol, auraName, width + pad * 2, height + pad * 2, 1.0);
            aSol.label = 8;
            aSol.blendingMode = blendMode;
            aSol.property("Position").setValue([cx, cy]);
            var aMask = aSol.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
            var ams = new Shape();
            var k = 0.5522847;
            var mx = centerX + pad;
            var my = centerY + pad;
            ams.vertices = [[mx, my - ry], [mx + rx, my], [mx, my + ry], [mx - rx, my]];
            ams.inTangents = [[-rx * k, 0], [0, -ry * k], [rx * k, 0], [0, ry * k]];
            ams.outTangents = [[rx * k, 0], [0, ry * k], [-rx * k, 0], [0, -ry * k]];
            ams.closed = true;
            aMask.property("ADBE Mask Shape").setValue(ams);
            aMask.property("ADBE Mask Feather").setValue([360, 360]);
            aSol.property("Position").expression = "value + [Math.sin(time*0.65)*" + driftX + ", Math.cos(time*0.52)*" + driftY + "];";
            setKeys(aSol.property("Opacity"), opTimes, opVals, null);
            return aSol;
        }

        addSeamlessAura(
            "BG_Aura_Vermilion", COL.vermilionTop,
            cx - width * 0.24, cy - height * 0.20,
            width * 0.24, height * 0.26,
            isDark ? BlendingMode.SCREEN : BlendingMode.NORMAL,
            [0.0, 1.6, 2.25, 6.5],
            [isDark ? 6 : 2.5, isDark ? 12 : 4.5, isDark ? 16 : 5.5, isDark ? 11 : 3.5],
            26, 20
        );

        addSeamlessAura(
            "BG_Aura_Emerald", isDark ? COL.emerald : COL.cobalt,
            cx + width * 0.26, cy + height * 0.22,
            width * 0.24, height * 0.26,
            isDark ? BlendingMode.SCREEN : BlendingMode.NORMAL,
            [0.0, 0.9, 2.25, 4.5, 6.5],
            [isDark ? 10 : 2.5, isDark ? 14 : 3.5, isDark ? 9 : 2.5, isDark ? 10 : 3.0, isDark ? 8 : 2.5],
            30, 22
        );

        // ====================================================================
        // 2. ARCHITECTURAL SWISS FINANCIAL COORDINATE GRID (Symmetrically centered!)
        // ====================================================================
        var gridLyr = comp.layers.addShape();
        gridLyr.name = "BG_FinancialGrid";
        gridLyr.label = 8;
        gridLyr.property("Position").setValue([cx, cy]);
        var gRoot = gridLyr.property("ADBE Root Vectors Group");
        var step = 96;
        var halfW = Math.ceil(width * 0.55);
        var halfH = Math.ceil(height * 0.55);

        var gridGrp = gRoot.addProperty("ADBE Vector Group");
        gridGrp.name = "GridLines";
        var gridContents = gridGrp.property("ADBE Vectors Group");
        for (var gx = -halfW; gx <= halfW; gx += step) {
            var vPath = gridContents.addProperty("ADBE Vector Shape - Group");
            var vs = new Shape();
            vs.vertices = [[gx, -halfH], [gx, halfH]];
            vs.inTangents = [[0, 0], [0, 0]];
            vs.outTangents = [[0, 0], [0, 0]];
            vs.closed = false;
            vPath.property("ADBE Vector Shape").setValue(vs);
        }
        for (var gy = -halfH; gy <= halfH; gy += step) {
            var hPath = gridContents.addProperty("ADBE Vector Shape - Group");
            var hs = new Shape();
            hs.vertices = [[-halfW, gy], [halfW, gy]];
            hs.inTangents = [[0, 0], [0, 0]];
            hs.outTangents = [[0, 0], [0, 0]];
            hs.closed = false;
            hPath.property("ADBE Vector Shape").setValue(hs);
        }
        var gridStroke = gridContents.addProperty("ADBE Vector Graphic - Stroke");
        gridStroke.property("ADBE Vector Stroke Color").setValue(isDark ? COL.gridDark : COL.gridLight);
        gridStroke.property("ADBE Vector Stroke Width").setValue(1.0);

        // Soft elliptical Track Matte Solid (100% immune to Shape-Layer mask coordinate quirks!)
        var gridMatte = comp.layers.addSolid(COL.white, "MATTE_FinancialGrid", width, height, 1.0);
        gridMatte.label = 15;
        var gm = gridMatte.property("ADBE Mask Parade").addProperty("ADBE Mask Atom");
        var gmShape = new Shape();
        var mrx = width * 0.42;
        var mry = height * 0.40;
        var mk = 0.5522847;
        gmShape.vertices = [[cx, cy - mry], [cx + mrx, cy], [cx, cy + mry], [cx - mrx, cy]];
        gmShape.inTangents = [[-mrx * mk, 0], [0, -mry * mk], [mrx * mk, 0], [0, mry * mk]];
        gmShape.outTangents = [[mrx * mk, 0], [0, mry * mk], [-mrx * mk, 0], [0, -mry * mk]];
        gmShape.closed = true;
        gm.property("ADBE Mask Shape").setValue(gmShape);
        gm.property("ADBE Mask Feather").setValue([260, 260]);
        setTrackMatteCompat(gridLyr, gridMatte, TrackMatteType.ALPHA);
        setKeys(gridLyr.property("Opacity"), [0.0, 0.45, 2.35, 3.6], [0, isDark ? 10 : 6, isDark ? 9 : 5, isDark ? 6 : 3.5], null);

        // ====================================================================
        // 3. FLOATING LUMINOUS STARDUST / MARKET SPARKS (FreelStep "Vognyky")
        // ====================================================================
        var sparkCount = 14;
        var sparkSeeds = [
            [-0.36, -0.26, 6, true],  [-0.28,  0.22, 5, false], [-0.18, -0.34, 4, false],
            [-0.12,  0.30, 7, true],  [ 0.04, -0.29, 5, true],  [ 0.14,  0.27, 6, false],
            [ 0.25, -0.22, 5, false], [ 0.34,  0.18, 7, true],  [ 0.39, -0.30, 4, true],
            [-0.38,  0.04, 5, false], [ 0.37, -0.05, 5, false], [-0.06,  0.19, 4, true],
            [ 0.19, -0.11, 4, true],  [-0.24, -0.09, 6, false]
        ];
        for (var sp = 0; sp < sparkCount; sp++) {
            var sd = sparkSeeds[sp];
            var isEm = sd[3];
            var spCol = isEm ? (isDark ? COL.emeraldBright : COL.cobalt) : COL.vermilionTop;
            var spLyr = addCircleLayer(comp, "FX_Spark_" + (sp + 1), sd[2], spCol, null, 0, 10);
            spLyr.parent = camRig;
            var sx0 = sd[0] * width;
            var sy0 = sd[1] * height;
            spLyr.property("Position").setValue([sx0, sy0]);
            var driftY = -(18 + (sp % 5) * 9);
            var wigFreq = (0.42 + (sp % 4) * 0.14).toFixed(2);
            var wigAmp = 14 + (sp % 3) * 8;
            spLyr.property("Position").expression =
                "seedRandom(" + (100 + sp) + ", true); " +
                "var p = wiggle(" + wigFreq + ", " + wigAmp + "); " +
                "[p[0], p[1] + time * " + driftY + "];";
            var baseOp = isDark ? (28 + (sp % 3) * 14) : (16 + (sp % 3) * 8);
            spLyr.property("Opacity").expression =
                "var fade = linear(time, 0.2, 1.0, 0, 1); " +
                "fade * (" + baseOp + " + Math.sin(time * " + (2.0 + (sp % 4) * 0.6).toFixed(2) + " + " + sp + ") * " + Math.round(baseOp * 0.45) + ");";
            var spBlur = spLyr.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
            spBlur.property("ADBE Gaussian Blur 2-0001").setValue(sp % 2 === 0 ? 3 : 6);
        }

        // ====================================================================
        // 4. ACT I (0.00s - 1.55s): MARKET SIGNAL, CANDLESTICKS & BREAKOUT
        //    Precisely aligned to the exact spine & +34.36 deg fold crease!
        // ====================================================================
        var heroMarkScale = isVertical ? 48.0 : 42.0; // % of 1000x1000 precomp (U=18)
        var sFactor = heroMarkScale / 100.0;
        var heroMarkCenterY = isVertical ? -60 : 0; // relative to camRig [cx, cy]

        // Exact coordinates of the Logo Spine & Diagonal Crease in camRig space:
        var spineX    = (-9.50 * 18.0) * sFactor;                  // -71.82 px (16:9)
        var spineTopY = heroMarkCenterY + (-9.00 * 18.0) * sFactor; // -68.04 px
        var spineBotY = heroMarkCenterY + ( 9.00 * 18.0) * sFactor; // +68.04 px
        var creaseX2  = ( 5.36 * 18.0) * sFactor;                  // +40.52 px
        var creaseY2  = heroMarkCenterY + (-1.16 * 18.0) * sFactor; // -8.77 px

        // Market Chart Rig (gently collapses into the logo spine during 1.18 -> 1.54s)
        var chartRig = comp.layers.addNull();
        chartRig.name = "CTRL_Act1_MarketChart";
        chartRig.label = 13;
        chartRig.parent = camRig;
        chartRig.property("Position").setValue([0, heroMarkCenterY]);

        var spanX = isVertical ? 310 : 390;

        // 4a. Emerald Execution Signal Ping Dot + Sonar Ripples (0.00s - 0.85s)
        var pingPos = [-spanX, 85];
        var pingDot = addCircleLayer(comp, "ACT1_SignalDot", 18, COL.emerald, null, 0, 13);
        pingDot.parent = chartRig;
        pingDot.property("Position").setValue(pingPos);
        setKeys(pingDot.property("Scale"), [0.02, 0.16, 0.28, 1.18, 1.46], [[0, 0], [135, 135], [100, 100], [100, 100], [0, 0]], [[15, 85], [60, 60], [70, 30], [30, 80], [80, 20]]);
        if (isDark) {
            var glDot = pingDot.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            glDot.property("ADBE Glo2-0002").setValue(30);
            glDot.property("ADBE Glo2-0003").setValue(32);
            glDot.property("ADBE Glo2-0004").setValue(1.5);
        }

        for (var rIdx = 0; rIdx < 2; rIdx++) {
            var rDelay = rIdx * 0.14;
            var ripple = addCircleLayer(comp, "ACT1_SonarRipple_" + (rIdx + 1), 90, null, COL.emerald, 4, 13);
            ripple.parent = chartRig;
            ripple.property("Position").setValue(pingPos);
            setKeys(ripple.property("Scale"), [0.04 + rDelay, 0.72 + rDelay], [[18, 18], [260, 260]], [[15, 85], [88, 15]]);
            setKeys(ripple.property("Opacity"), [0.04 + rDelay, 0.14 + rDelay, 0.72 + rDelay], [0, 82, 0], [[30, 30], [20, 75], [80, 20]]);
            var rStroke = ripple.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Width");
            setKeys(rStroke, [0.04 + rDelay, 0.72 + rDelay], [4.5, 0.5], [[20, 80], [80, 20]]);
        }

        // 4b. 5 Minimalist Architectural Candlesticks marching across & collapsing into spine
        var candleSpecs = [
            // [xRatio, centerY, bodyH, wickH, isBullish, isVermilion, tStart]
            [-0.78,  52, 46,  92, true,  false, 0.20],
            [-0.46,  18, 56, 108, false, false, 0.35],
            [-0.14, -12, 64, 118, true,  false, 0.50],
            [ 0.18, -32, 54, 106, true,  false, 0.65],
            [ 0.52, -76, 86, 148, true,  true,  0.82]
        ];
        for (var c = 0; c < candleSpecs.length; c++) {
            var cs = candleSpecs[c];
            var cxCandle = cs[0] * spanX;
            var cyCandle = cs[1];
            var bodyH = cs[2];
            var wickH = cs[3];
            var isBull = cs[4];
            var isVerm = cs[5];
            var t0 = cs[6];

            var cCol = isVerm ? COL.vermilionTop : (isBull ? COL.emerald : (isDark ? COL.white : COL.ink));
            var cLyr = comp.layers.addShape();
            cLyr.name = "ACT1_Candle_0" + (c + 1);
            cLyr.label = isVerm ? 1 : 13;
            cLyr.parent = chartRig;
            cLyr.motionBlur = true;

            // Wick group
            var wGrp = cLyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            wGrp.name = "Wick";
            var wCont = wGrp.property("ADBE Vectors Group");
            var wRect = wCont.addProperty("ADBE Vector Shape - Rect");
            wRect.property("ADBE Vector Rect Size").setValue([3, wickH]);
            var wFill = wCont.addProperty("ADBE Vector Graphic - Fill");
            wFill.property("ADBE Vector Fill Color").setValue(cCol);
            wFill.property("ADBE Vector Fill Opacity").setValue(65);

            // Body group
            var bGrp = cLyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
            bGrp.name = "Body";
            var bCont = bGrp.property("ADBE Vectors Group");
            var bRect = bCont.addProperty("ADBE Vector Shape - Rect");
            bRect.property("ADBE Vector Rect Size").setValue([22, bodyH]);
            bRect.property("ADBE Vector Rect Roundness").setValue(5);
            var bFill = bCont.addProperty("ADBE Vector Graphic - Fill");
            bFill.property("ADBE Vector Fill Color").setValue(cCol);

            // Pop in cleanly -> then converge horizontally into exact Logo Spine X!
            setKeys(cLyr.property("Position"),
                [t0, t0 + 0.24, 1.18, 1.50],
                [[cxCandle, cyCandle + 38], [cxCandle, cyCandle], [cxCandle, cyCandle], [spineX, 0]],
                [[15, 85], [82, 20], [20, 82], [85, 20]]
            );
            setKeys(cLyr.property("Scale"),
                [t0, t0 + 0.20, t0 + 0.30, 1.22, 1.50],
                [[100, 0], [100, 114], [100, 100], [100, 100], [18, 130]],
                [[15, 85], [60, 60], [75, 25], [20, 80], [85, 20]]
            );
            setKeys(cLyr.property("Opacity"),
                [t0, t0 + 0.08, 1.34, 1.52],
                [0, isBull || isVerm ? 95 : 55, isBull || isVerm ? 95 : 55, 0],
                null
            );
        }

        // 4c. Live Securities Trace Line sweeping across candlesticks (0.14s - 1.38s)
        var chartPts = [
            [-spanX,        85],
            [-0.78 * spanX, 46],
            [-0.46 * spanX, 32],
            [-0.14 * spanX, -8],
            [ 0.18 * spanX, -22],
            [ 0.52 * spanX, -82],
            [ 0.86 * spanX, -138]
        ];
        var chartLine = addPolylineLayer(comp, "ACT1_SecuritiesTrace", chartPts, false, COL.emerald, 4.5, 13);
        chartLine.layer.parent = chartRig;
        chartLine.layer.property("Position").setValue([0, 0]);
        setKeys(chartLine.trim.property("ADBE Vector Trim End"),   [0.14, 1.04], [0, 100], [[18, 82], [84, 18]]);
        setKeys(chartLine.trim.property("ADBE Vector Trim Start"), [1.02, 1.46], [0, 100], [[20, 82], [86, 18]]);
        setKeys(chartLine.layer.property("Opacity"), [0.14, 0.22, 1.32, 1.48], [0, 95, 95, 0], null);
        if (isDark) {
            var glChart = chartLine.layer.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            glChart.property("ADBE Glo2-0002").setValue(35);
            glChart.property("ADBE Glo2-0003").setValue(28);
            glChart.property("ADBE Glo2-0004").setValue(1.3);
        }

        // 4d. Exact Vertical Spine Beam & +34.36 deg Breakout Trendline locking directly into Logo!
        var spineBeam = addPolylineLayer(comp, "ACT2_LogoSpineBeam", [[spineX, spineBotY], [spineX, spineTopY]], false, COL.vermilionTop, 8, 1);
        spineBeam.layer.parent = camRig;
        spineBeam.layer.property("Position").setValue([0, 0]);
        setKeys(spineBeam.trim.property("ADBE Vector Trim End"),   [1.24, 1.56], [0, 100], [[18, 85], [85, 18]]);
        setKeys(spineBeam.trim.property("ADBE Vector Trim Start"), [1.62, 1.98], [0, 100], [[20, 80], [85, 20]]);
        setKeys(spineBeam.layer.property("Opacity"), [1.22, 1.28, 1.78, 2.02], [0, 100, 90, 0], null);

        // Breakout vector shooting at the EXACT +34.36 deg angle of Preventivo's diagonal fold!
        var diagStart = [spineX - 95, spineBotY + 64.95]; // extended back along exact slope
        var diagEnd   = [creaseX2, creaseY2];
        var breakoutBeam = addPolylineLayer(comp, "ACT2_BreakoutCreaseVector", [diagStart, [spineX, spineBotY], diagEnd], false, COL.vermilionTop, 6, 1);
        breakoutBeam.layer.parent = camRig;
        breakoutBeam.layer.property("Position").setValue([0, 0]);
        setKeys(breakoutBeam.trim.property("ADBE Vector Trim End"),   [0.94, 1.42], [0, 100], [[15, 86], [85, 18]]);
        setKeys(breakoutBeam.trim.property("ADBE Vector Trim Start"), [1.26, 1.66], [0, 48],  [[20, 82], [85, 20]]);
        setKeys(breakoutBeam.layer.property("Opacity"), [0.92, 1.00, 1.72, 2.15], [0, 100, 100, 0], null);
        if (isDark) {
            var glBrk = breakoutBeam.layer.property("ADBE Effect Parade").addProperty("ADBE Glo2");
            glBrk.property("ADBE Glo2-0002").setValue(35);
            glBrk.property("ADBE Glo2-0003").setValue(34);
            glBrk.property("ADBE Glo2-0004").setValue(1.4);
        }

        // ====================================================================
        // 5. ACT II -> III: HERO FOLDED-RIBBON LOGO MARK PRECOMP
        // ====================================================================
        var logoLyr = comp.layers.add(logoPrecomp);
        logoLyr.name = "HERO_PREVENTIVO_LogoMark";
        logoLyr.label = 1;
        logoLyr.parent = camRig;
        logoLyr.motionBlur = true;
        logoLyr.quality = LayerQuality.BEST;

        var lockupMarkPos;
        var lockupMarkScale;
        if (!isVertical) {
            // Landscape 1920x1080: Slides gracefully from center [0, 0] -> left lockup [-392, 0]
            lockupMarkPos = [-392, 0];
            lockupMarkScale = [26.8, 26.8]; // 178px tall, 92px wide beside wordmark
        } else {
            // Vertical 1080x1920: Glides gracefully upward [0, -60] -> [0, -185] above stacked wordmark
            lockupMarkPos = [0, -185];
            lockupMarkScale = [34.5, 34.5]; // 230px tall above centered text
        }

        setKeys(logoLyr.property("Position"),
            [1.40, 2.66, 3.40],
            [[0, heroMarkCenterY], [0, heroMarkCenterY], lockupMarkPos],
            [[30, 30], [16, 86], [88, 16]]
        );
        setKeys(logoLyr.property("Scale"),
            [1.40, 2.66, 3.40],
            [[heroMarkScale, heroMarkScale], [heroMarkScale, heroMarkScale], lockupMarkScale],
            [[30, 30], [16, 86], [88, 16]]
        );

        // ====================================================================
        // 6. IMPACT BEAT FX (2.22s): SHOCKWAVE RINGS + 6 ARCHITECTURAL SPARK RAYS
        // ====================================================================
        var ring1 = addCircleLayer(comp, "FX_ImpactRing_Vermilion", 210, null, COL.vermilionTop, 5, 10);
        ring1.parent = camRig;
        ring1.property("Position").setValue([0, heroMarkCenterY]);
        setKeys(ring1.property("Scale"), [2.22, 2.86], [[45, 45], [225, 225]], [[14, 88], [88, 14]]);
        setKeys(ring1.property("Opacity"), [2.21, 2.24, 2.86], [0, isDark ? 85 : 65, 0], [[30, 30], [20, 80], [80, 20]]);
        var r1Sw = ring1.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Width");
        setKeys(r1Sw, [2.22, 2.86], [5.5, 0.4], [[18, 84], [84, 18]]);

        var ring2 = addCircleLayer(comp, "FX_ImpactRing_Emerald", 210, null, isDark ? COL.emerald : COL.ink, 3, 10);
        ring2.parent = camRig;
        ring2.property("Position").setValue([0, heroMarkCenterY]);
        setKeys(ring2.property("Scale"), [2.28, 2.94], [[55, 55], [260, 260]], [[14, 88], [88, 14]]);
        setKeys(ring2.property("Opacity"), [2.27, 2.31, 2.94], [0, isDark ? 55 : 28, 0], [[30, 30], [20, 80], [80, 20]]);
        var r2Sw = ring2.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").property("ADBE Vector Graphic - Stroke").property("ADBE Vector Stroke Width");
        setKeys(r2Sw, [2.28, 2.94], [3.5, 0.3], [[18, 84], [84, 18]]);

        // 6 Kinetic Burst Rays around lock beat (classic FreelStep crisp micro-accent)
        var burstLyr = comp.layers.addShape();
        burstLyr.name = "FX_ImpactSparkRays";
        burstLyr.label = 10;
        burstLyr.parent = camRig;
        burstLyr.property("Position").setValue([0, heroMarkCenterY]);
        var bRoot = burstLyr.property("ADBE Root Vectors Group");
        var bAngles = [-145, -85, -34.4, 28, 95, 145.6]; // aligned with logo diagonal!
        for (var bi = 0; bi < bAngles.length; bi++) {
            var rad = bAngles[bi] * Math.PI / 180.0;
            var rInner = 122 * (isVertical ? 1.12 : 1.0);
            var rOuter = 235 * (isVertical ? 1.12 : 1.0);
            var rayGrp = bRoot.addProperty("ADBE Vector Group");
            rayGrp.name = "Ray_" + (bi + 1);
            var rc = rayGrp.property("ADBE Vectors Group");
            var rp = rc.addProperty("ADBE Vector Shape - Group");
            var rs = new Shape();
            rs.vertices = [
                [Math.cos(rad) * rInner, Math.sin(rad) * rInner],
                [Math.cos(rad) * rOuter, Math.sin(rad) * rOuter]
            ];
            rs.inTangents = [[0, 0], [0, 0]];
            rs.outTangents = [[0, 0], [0, 0]];
            rs.closed = false;
            rp.property("ADBE Vector Shape").setValue(rs);
            var rst = rc.addProperty("ADBE Vector Graphic - Stroke");
            rst.property("ADBE Vector Stroke Color").setValue(bi % 2 === 0 ? COL.vermilionTop : (isDark ? COL.emeraldBright : COL.ink));
            rst.property("ADBE Vector Stroke Width").setValue(4.8);
            rst.property("ADBE Vector Stroke Line Cap").setValue(2);
            var rtr = rc.addProperty("ADBE Vector Filter - Trim");
            setKeys(rtr.property("ADBE Vector Trim End"),   [2.22, 2.52], [0, 100], [[15, 88], [88, 15]]);
            setKeys(rtr.property("ADBE Vector Trim Start"), [2.30, 2.66], [0, 100], [[18, 84], [86, 18]]);
        }
        setKeys(burstLyr.property("Opacity"), [2.21, 2.24, 2.62, 2.68], [0, 95, 85, 0], null);

        // ====================================================================
        // 7. ACT III (2.82s - 4.18s): MASKED EDITORIAL TYPOGRAPHY LOCKUP
        //    Exact website identity: "Preventivo" + "LTD"
        //    + Accent Rule + "GLOBAL SECURITIES · INVESTMENT ADVISORY"
        // ====================================================================
        var mainTextCol = isDark ? COL.white : COL.ink;
        var mutedTextCol = isDark ? COL.inkLightMuted : COL.inkMuted;

        // 7a. Main Brand Wordmark: "Preventivo"
        var txtMain = comp.layers.addText("Preventivo");
        txtMain.name = "TXT_Preventivo";
        txtMain.label = 2;
        txtMain.parent = camRig;
        txtMain.motionBlur = true;

        var tdMain = txtMain.property("Source Text").value;
        tdMain.font = "SegoeUIVariable-BoldDisplay";
        tdMain.fontSize = isVertical ? 116 : 128;
        tdMain.fillColor = mainTextCol;
        tdMain.tracking = -24;
        tdMain.justification = isVertical ? ParagraphJustification.CENTER_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY;
        txtMain.property("Source Text").setValue(tdMain);

        // Tracking tightening animator (Swiss typographic finesse)
        var animTrack = txtMain.property("ADBE Text Properties").property("ADBE Text Animators").addProperty("ADBE Text Animator");
        animTrack.name = "TrackingSettle";
        var trProp = animTrack.property("ADBE Text Animator Properties").addProperty("ADBE Text Tracking Amount");
        setKeys(trProp, [2.86, 3.62], [38, 0], [[18, 86], [88, 16]]);

        // 7b. Secondary Legal Suffix: "LTD"
        var txtLtd = comp.layers.addText("LTD");
        txtLtd.name = "TXT_LTD";
        txtLtd.label = 2;
        txtLtd.parent = camRig;
        txtLtd.motionBlur = true;

        var tdLtd = txtLtd.property("Source Text").value;
        tdLtd.font = "Bahnschrift-SemiBold";
        tdLtd.fontSize = isVertical ? 40 : 44;
        tdLtd.fillColor = mainTextCol;
        tdLtd.tracking = 180;
        tdLtd.justification = ParagraphJustification.LEFT_JUSTIFY;
        txtLtd.property("Source Text").setValue(tdLtd);

        // 7c. Vermilion Signature Square Dot beside LTD (echoes website hero "Capital.")
        var brandDot = addRectLayer(comp, "SHP_BrandAccentDot", 12, 12, 3, COL.vermilionTop, null, 0, 1);
        brandDot.parent = camRig;

        // 7d. Accent Rule (Vermilion -> Emerald precision hairline)
        var ruleHalfW = isVertical ? 295 : 372;
        var ruleStartX = isVertical ? -ruleHalfW : -312;
        var ruleEndX   = isVertical ?  ruleHalfW :  432;
        var ruleY      = isVertical ?  158 : 42;
        var accentRule = addPolylineLayer(comp, "SHP_AccentRule", [[ruleStartX, ruleY], [ruleEndX, ruleY]], false, COL.vermilionTop, 3.0, 1);
        accentRule.layer.parent = camRig;
        accentRule.layer.property("Position").setValue([0, 0]);
        var ruleRamp = accentRule.layer.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        ruleRamp.property("ADBE Ramp-0001").setValue([cx + ruleStartX, cy + ruleY]);
        ruleRamp.property("ADBE Ramp-0002").setValue(COL.vermilionTop);
        ruleRamp.property("ADBE Ramp-0003").setValue([cx + ruleEndX, cy + ruleY]);
        ruleRamp.property("ADBE Ramp-0004").setValue(isDark ? COL.emerald : COL.cobalt);
        ruleRamp.property("ADBE Ramp-0005").setValue(1);
        setKeys(accentRule.trim.property("ADBE Vector Trim End"), [3.38, 4.02], [0, 100], [[16, 86], [88, 16]]);
        setKeys(accentRule.layer.property("Opacity"), [3.36, 3.44], [0, 100], null);

        // 7e. Institutional Descriptor Subtitle
        var subString = isVertical
            ? "GLOBAL SECURITIES\rINVESTMENT ADVISORY"
            : "GLOBAL SECURITIES   \u00B7   INVESTMENT ADVISORY";
        var txtSub = comp.layers.addText(subString);
        txtSub.name = "TXT_Subtitle";
        txtSub.label = 2;
        txtSub.parent = camRig;
        txtSub.motionBlur = true;

        var tdSub = txtSub.property("Source Text").value;
        tdSub.font = "Bahnschrift-SemiBold";
        tdSub.fontSize = isVertical ? 25 : 23;
        tdSub.fillColor = mutedTextCol;
        tdSub.tracking = isVertical ? 220 : 210;
        tdSub.leading = 38;
        tdSub.justification = isVertical ? ParagraphJustification.CENTER_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY;
        txtSub.property("Source Text").setValue(tdSub);

        // 7f. READY-TO-ENABLE FUTURE DOMAIN LAYER (Opacity 0% — easy 1-click edit!)
        var txtDom = comp.layers.addText("PREVENTIVO.COM  //  ENABLE WHEN DOMAIN READY");
        txtDom.name = "EDIT_ME_FutureDomain_Hidden";
        txtDom.label = 14;
        txtDom.parent = camRig;
        var tdDom = txtDom.property("Source Text").value;
        tdDom.font = "CascadiaMonoRoman-SemiBold";
        tdDom.fontSize = 19;
        tdDom.fillColor = isDark ? COL.emerald : COL.vermilionDeep;
        tdDom.tracking = 160;
        tdDom.justification = isVertical ? ParagraphJustification.CENTER_JUSTIFY : ParagraphJustification.LEFT_JUSTIFY;
        txtDom.property("Source Text").setValue(tdDom);
        txtDom.property("Position").setValue(isVertical ? [0, 290] : [-310, 128]);
        txtDom.property("Opacity").setValue(0);
        txtDom.enabled = false;

        // --- LAYOUT & TRACK MATTES (Landscape vs Vertical) ---
        if (!isVertical) {
            // LANDSCAPE 16:9:
            // Logo Mark slides cleanly [0, 0] -> [-392, 0] during 2.66s -> 3.40s.
            // MATTE_Preventivo tracks the moving Logo Mark's exact right edge via expression so
            // "Preventivo" cleanly UNZIPS out from behind the logo with ZERO overlap!
            var mainFinalPos = [-312, 14];
            setKeys(txtMain.property("Position"),
                [2.92, 3.62],
                [[-520, 14], mainFinalPos],
                [[14, 88], [88, 14]]
            );
            setKeys(txtMain.property("Opacity"), [2.90, 3.04], [0, 100], null);

            // Dynamic Alpha Matte whose left edge stays locked 22px to the right of the moving Logo Mark!
            var matteMain = addRectLayer(comp, "MATTE_Preventivo", 960, 240, 0, COL.white, null, 0, 15);
            matteMain.parent = camRig;
            matteMain.property("Position").expression =
                "var lp = thisComp.layer('HERO_PREVENTIVO_LogoMark').transform.position; " +
                "var ls = thisComp.layer('HERO_PREVENTIVO_LogoMark').transform.scale[0] / 100.0; " +
                "var logoRightEdge = lp[0] + (171.0 * ls); " +
                "[logoRightEdge + 16 + 480, -22];"; // left edge = logoRightEdge + 16!
            setTrackMatteCompat(txtMain, matteMain, TrackMatteType.ALPHA);

            // "LTD" dynamically positioned right after "Preventivo"'s exact right edge via expression!
            txtLtd.property("Position").expression =
                "var m = thisComp.layer('TXT_Preventivo'); " +
                "var r = m.sourceRectAtTime(4.5, false); " +
                "var xBase = -312 + r.left + r.width + 20; " +
                "var yOff = easeOut(time, 3.10, 3.68, 56, 0); " +
                "[xBase, 14 + yOff];";
            setKeys(txtLtd.property("Opacity"), [3.10, 3.26], [0, isDark ? 64 : 58], null);

            var matteLtd = addRectLayer(comp, "MATTE_LTD", 420, 100, 0, COL.white, null, 0, 15);
            matteLtd.parent = camRig;
            matteLtd.property("Position").setValue([380, -26]); // bottom edge = +24, crisp baseline slot!
            setTrackMatteCompat(txtLtd, matteLtd, TrackMatteType.ALPHA);

            // Vermilion Accent Square Dot sits right after LTD!
            brandDot.property("Position").expression =
                "var m = thisComp.layer('TXT_Preventivo'); " +
                "var l = thisComp.layer('TXT_LTD'); " +
                "var rm = m.sourceRectAtTime(4.5, false); " +
                "var rl = l.sourceRectAtTime(4.5, false); " +
                "var xPos = -312 + rm.left + rm.width + 20 + rl.width + 18; " +
                "[xPos, 6];";
            setKeys(brandDot.property("Scale"), [3.28, 3.46, 3.58], [[0, 0], [135, 135], [100, 100]], [[15, 85], [60, 60], [75, 25]]);

            // Subtitle glides UP from beneath an invisible slot right below the accent rule
            setKeys(txtSub.property("Position"), [3.48, 4.10], [[-310, 122], [-310, 82]], [[16, 86], [88, 16]]);
            setKeys(txtSub.property("Opacity"), [3.48, 3.64], [0, isDark ? 82 : 76], null);

            var matteSub = addRectLayer(comp, "MATTE_Subtitle", 900, 44, 0, COL.white, null, 0, 15);
            matteSub.parent = camRig;
            matteSub.property("Position").setValue([120, 70]); // spans y = +48 .. +92
            setTrackMatteCompat(txtSub, matteSub, TrackMatteType.ALPHA);
        } else {
            // VERTICAL 9:16 (1080x1920): Clean stacked centered lockup
            // Logo Mark sits at [0, -185] (height 230 => bottom edge = -70)
            // "Preventivo" centered at [-56, 105] so "Preventivo LTD." as a pair is 100% optically centered!
            setKeys(txtMain.property("Position"), [2.88, 3.60], [[-56, 224], [-56, 105]], [[14, 88], [88, 14]]);
            setKeys(txtMain.property("Opacity"), [2.88, 3.04], [0, 100], null);

            var matteMainV = addRectLayer(comp, "MATTE_Preventivo", 920, 126, 0, COL.white, null, 0, 15);
            matteMainV.parent = camRig;
            matteMainV.property("Position").setValue([0, 56]); // spans y = -7 .. +119
            setTrackMatteCompat(txtMain, matteMainV, TrackMatteType.ALPHA);

            txtLtd.property("Position").expression =
                "var m = thisComp.layer('TXT_Preventivo'); " +
                "var r = m.sourceRectAtTime(4.5, false); " +
                "var xBase = -56 + (r.width * 0.5) + 18; " +
                "var yOff = easeOut(time, 3.08, 3.68, 62, 0); " +
                "[xBase, 105 + yOff];";
            setKeys(txtLtd.property("Opacity"), [3.08, 3.24], [0, isDark ? 64 : 58], null);

            var matteLtdV = addRectLayer(comp, "MATTE_LTD", 920, 100, 0, COL.white, null, 0, 15);
            matteLtdV.parent = camRig;
            matteLtdV.property("Position").setValue([0, 66]); // bottom edge = +116
            setTrackMatteCompat(txtLtd, matteLtdV, TrackMatteType.ALPHA);

            brandDot.property("Position").expression =
                "var m = thisComp.layer('TXT_Preventivo'); " +
                "var l = thisComp.layer('TXT_LTD'); " +
                "var rm = m.sourceRectAtTime(4.5, false); " +
                "var rl = l.sourceRectAtTime(4.5, false); " +
                "var xPos = -56 + (rm.width * 0.5) + 18 + rl.width + 16; " +
                "[xPos, 98];";
            setKeys(brandDot.property("Scale"), [3.26, 3.44, 3.56], [[0, 0], [135, 135], [100, 100]], [[15, 85], [60, 60], [75, 25]]);

            setKeys(txtSub.property("Position"), [3.48, 4.10], [[0, 296], [0, 206]], [[16, 86], [88, 16]]);
            setKeys(txtSub.property("Opacity"), [3.48, 3.64], [0, isDark ? 82 : 76], null);

            var matteSubV = addRectLayer(comp, "MATTE_Subtitle", 900, 88, 0, COL.white, null, 0, 15);
            matteSubV.parent = camRig;
            matteSubV.property("Position").setValue([0, 216]); // spans y = +172 .. +260
            setTrackMatteCompat(txtSub, matteSubV, TrackMatteType.ALPHA);
        }

        // Keep Hero Logo Mark ABOVE typography so it is always the foreground hero!
        logoLyr.moveToBeginning();

        // ====================================================================
        // 8. ACT IV (4.20s - 6.50s): LUXURY LETTER-LOCKED SHEEN + CINEMA POLISH
        //    Applied DIRECTLY to TXT_Preventivo (alpha-locked, ZERO background stripe!)
        // ====================================================================
        var txtLs = txtMain.property("ADBE Effect Parade").addProperty("CC Light Sweep");
        txtLs.property("CC Light Sweep-0002").setValue(-26);
        txtLs.property("CC Light Sweep-0003").setValue(1);
        txtLs.property("CC Light Sweep-0004").setValue(90);
        txtLs.property("CC Light Sweep-0005").setValue(0);
        txtLs.property("CC Light Sweep-0006").setValue(0); // 0 when idle -> ZERO stray edge glow!
        txtLs.property("CC Light Sweep-0007").setValue(8);
        txtLs.property("CC Light Sweep-0008").setValue(isDark ? COL.white : COL.vermilionTop);
        // Layer-space coordinates for CC Light Sweep on TXT_Preventivo:
        var lsStart = isVertical ? [-420, 40] : [-120, 40];
        var lsEnd   = isVertical ? [ 420, -110] : [ 760, -110];
        setKeys(txtLs.property("CC Light Sweep-0001"),
            [4.34, 5.18],
            [lsStart, lsEnd],
            [[25, 72], [80, 25]]
        );
        setKeys(txtLs.property("CC Light Sweep-0005"),
            [4.30, 4.44, 5.04, 5.20],
            [0, isDark ? 55 : 42, isDark ? 48 : 36, 0],
            null
        );
        setKeys(txtLs.property("CC Light Sweep-0006"),
            [4.30, 4.44, 5.04, 5.20],
            [0, isDark ? 20 : 14, isDark ? 18 : 12, 0],
            null
        );

        // Subtle institutional film-grade anti-banding texture (1.6% Noise)
        var gradeAdj = comp.layers.addSolid([1, 1, 1], "FX_CinemaGrade_AntiBanding", width, height, 1.0);
        gradeAdj.adjustmentLayer = true;
        gradeAdj.label = 5;
        var noiseFx = gradeAdj.property("ADBE Effect Parade").addProperty("ADBE Noise2");
        noiseFx.property("ADBE Noise2-0001").setValue(isDark ? 1.8 : 0.9); // Amount of Noise
        noiseFx.property("ADBE Noise2-0002").setValue(0); // Monochromatic (Use Color Noise = Off)

        // Subtle top/bottom micro-accent ticker telemetry bar (fades out cleanly before hero hold)
        var tickerStr = isVertical
            ? "S&P 500  \u00B7  US & EU EQUITIES  \u00B7  ETFs  \u00B7  BONDS\rNICOSIA  \u00B7  CYPRUS  \u00B7  EU"
            : "S&P 500  \u00B7  US & EU EQUITIES  \u00B7  ETFs  \u00B7  SOVEREIGN BONDS  \u00B7  NICOSIA CYPRUS";
        var tickerTxt = comp.layers.addText(tickerStr);
        tickerTxt.name = "ACT1_MicroTelemetryTag";
        tickerTxt.label = 13;
        var tdTick = tickerTxt.property("Source Text").value;
        tdTick.font = "CascadiaMonoRoman-SemiBold";
        tdTick.fontSize = isVertical ? 15 : 16;
        tdTick.fillColor = isDark ? COL.emerald : COL.inkMuted;
        tdTick.tracking = isVertical ? 160 : 220;
        tdTick.leading = 26;
        tdTick.justification = ParagraphJustification.CENTER_JUSTIFY;
        tickerTxt.property("Source Text").setValue(tdTick);
        tickerTxt.property("Position").setValue([cx, height - (isVertical ? 175 : 68)]);
        setKeys(tickerTxt.property("Opacity"),
            [0.25, 0.55, 2.05, 2.55],
            [0, isDark ? 58 : 48, isDark ? 58 : 48, 0],
            null
        );

        // ====================================================================
        // 9. SYNCHRONIZED STUDIO SOUND DESIGN LAYER
        // ====================================================================
        if (sfxItem) {
            var audioLyr = comp.layers.add(sfxItem);
            audioLyr.name = "SFX_Preventivo_Master_48kHz";
            audioLyr.label = 7;
            audioLyr.startTime = 0;
        }

        return comp;
    }

    // ------------------------------------------------------------------------
    // MAIN PROJECT ASSEMBLY
    // ------------------------------------------------------------------------
    try {
        log("Starting fresh AE project...");
        if (app.project && app.project.numItems > 0) {
            app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
            app.newProject();
        } else if (!app.project) {
            app.newProject();
        }
        app.project.bitsPerChannel = 16; // Smooth 16-bpc gradients (zero banding!)

        // Organize Project Panel cleanly like a senior motion designer
        var fMaster   = app.project.items.addFolder("01_Master_Comps");
        var fPrecomps = app.project.items.addFolder("02_Precomps");
        var fAudio    = app.project.items.addFolder("03_Audio");

        // Import synchronized SFX WAV
        var sfxItem = null;
        var sfxFile = new File(SFX_PATH);
        if (sfxFile.exists) {
            var impOpts = new ImportOptions(sfxFile);
            sfxItem = app.project.importFile(impOpts);
            sfxItem.parentFolder = fAudio;
            log("Imported SFX WAV: " + SFX_PATH);
        } else {
            log("WARNING: SFX WAV not found at " + SFX_PATH);
        }

        // Build 2x supersampled Folded-Ribbon Logo Mark Precomps (Dark & Light)
        log("Building PRE_LogoMark_Dark...");
        var preDark  = buildLogoMarkPrecomp(fPrecomps, "PRE_LogoMark_Dark", true);
        log("Building PRE_LogoMark_Light...");
        var preLight = buildLogoMarkPrecomp(fPrecomps, "PRE_LogoMark_Light", false);
        log("Built supersampled Logo Mark Precomps");

        // Build 3 Production Master Comps
        log("Building 01_MASTER_Dark_Obsidian_16x9...");
        var compDark  = buildMasterComp(fMaster, "01_MASTER_Dark_Obsidian_16x9",   1920, 1080, true,  false, preDark,  sfxItem);
        log("Building 02_MASTER_Light_Studio_16x9...");
        var compLight = buildMasterComp(fMaster, "02_MASTER_Light_Studio_16x9",    1920, 1080, false, false, preLight, sfxItem);
        log("Building 03_MASTER_Vertical_Reels_9x16...");
        var compVert  = buildMasterComp(fMaster, "03_MASTER_Vertical_Reels_9x16",  1080, 1920, true,  true,  preDark,  sfxItem);
        log("Built all 3 Master Compositions");

        // Configure Render Queue for all 3 Master Comps (H.264 15 Mbps MP4 + Audio)
        var renderJobs = [
            { comp: compDark,  file: RENDER_DIR + "/PREVENTIVO_LTD_Logo_Dark_1080p60.mp4" },
            { comp: compLight, file: RENDER_DIR + "/PREVENTIVO_LTD_Logo_Light_1080p60.mp4" },
            { comp: compVert,  file: RENDER_DIR + "/PREVENTIVO_LTD_Logo_Vertical_9x16_60fps.mp4" }
        ];

        for (var j = 0; j < renderJobs.length; j++) {
            var rqi = app.project.renderQueue.items.add(renderJobs[j].comp);
            rqi.applyTemplate("Best Settings");
            var om = rqi.outputModule(1);
            om.applyTemplate("H.264 - Match Render Settings - 15 Mbps");
            try {
                om.setSettings({ "Output Audio": "On" });
            } catch (audioErr) {
                log("Note: Output Audio setting fallback: " + audioErr.toString());
            }
            om.file = new File(renderJobs[j].file);
        }
        log("Configured Render Queue (3 H.264 60fps MP4 jobs)");

        // Save .aep project file
        var aepFile = new File(AEP_PATH);
        app.project.save(aepFile);
        log("Saved AEP project: " + AEP_PATH);

        log("BUILD_SUCCESS");
    } catch (err) {
        log("BUILD_ERROR: " + err.toString() + " at line " + err.line);
    }

    app.quit();
})();
