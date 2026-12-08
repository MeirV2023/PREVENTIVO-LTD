/* ============================================================================
   UZAMUSE ("amusement provider") — Complete Logo & Animation Recreation
   Adobe After Effects 2024 — 100% Native Vector Shapes & Expressions
   Reference: FreelStep Shorts ($250 UZAMUSE Amusement Park Logo Animation)
              https://www.youtube.com/shorts/lNbdA_Tj7m0

   Choreography (9.00s @ 60fps on crisp #FFFFFF canvas):
     Beat 1 (0.00-1.10s): Oversized 3D folded UA ribbon mark rises from below
     Beat 2 (0.88-2.32s): 4-car red/white roller coaster train with waving riders
                          climbs the outer orange slope & crests the peak
     Beat 3 (2.15-4.08s): Smooth 215% camera push-in into the white U-valley,
                          3.5px crimson zipline cable stretches across, 2D rider
                          in red helmet zips down-right along the sagging cable
     Beat 4 (3.95-5.78s): Camera pulls back into rotating 18-gondola black vector
                          Ferris wheel (4 A-frame legs, counter-rotated upright
                          red/amber cabins, UA mark spinning inside white hub)
     Beat 5 (5.72-6.42s): Ferris wheel accelerates & collapses cleanly into hub;
                          UA ribbon mark expands smoothly into center stage
     Beat 6 (6.40-7.50s): UA mark glides left; sweeping curved crimson-orange arc
                          reveals bold rounded "UZAMUSE" & centered "amusement provider"
     Beat 7 (7.50-9.00s): Clean crisp static final brand lockup hold on #FFFFFF
   ============================================================================ */

(function () {
    var ROOT_DIR   = "C:/Users/PC/antigravity/PREVENTIVO_LTD/logo_animation";
    var AEP_PATH   = ROOT_DIR + "/UZAMUSE_Logo_Animation.aep";
    var SFX_PATH   = ROOT_DIR + "/sfx/uzamuse_sfx_master.wav";
    var RENDER_DIR = ROOT_DIR + "/renders";
    var LOG_PATH   = ROOT_DIR + "/uzamuse_build_log.txt";

    var renderFolderObj = new Folder(RENDER_DIR);
    if (!renderFolderObj.exists) renderFolderObj.create();

    var initLog = new File(LOG_PATH);
    initLog.open("w");
    initLog.writeln("=== UZAMUSE AE BUILD START ===");
    initLog.close();
    function log(msg) {
        var f = new File(LOG_PATH);
        f.open("a");
        f.writeln(msg);
        f.close();
    }

    function hex(h) {
        h = h.replace("#", "");
        return [
            parseInt(h.substring(0, 2), 16) / 255.0,
            parseInt(h.substring(2, 4), 16) / 255.0,
            parseInt(h.substring(4, 6), 16) / 255.0
        ];
    }

    var COL = {
        white:        hex("#FFFFFF"),
        black:        hex("#111111"),
        charcoal:     hex("#3C3C3C"),
        magentaTop:   hex("#CA0D4E"),
        magentaDeep:  hex("#780624"),
        crimsonFront: hex("#F0223A"),
        coralGlow:    hex("#FF6448"),
        rubyBridge:   hex("#80091C"),
        burntOrange:  hex("#F25E22"),
        orangeMid:    hex("#F7891E"),
        amberGold:    hex("#FFC529"),
        ziplineRed:   hex("#7B0D1E"),
        coasterRed:   hex("#E31837"),
        shirtMaroon:  hex("#8B1228"),
        pantsDark:    hex("#1E222B"),
        skinPeach:    hex("#FFD2B0"),
        gondolaAmber: hex("#F4B44C"),
        gondolaTrim:  hex("#DE8C1E"),
        steelGray:    hex("#2C313C"),
        hubGray:      hex("#B8C0CC"),
        riderTeal:    hex("#24B4A8")
    };

    var FPS = 60;
    var DUR = 9.0;

    // ------------------------------------------------------------------------
    // DIMENSION-SAFE KEYFRAME & MATTE HELPERS
    // ------------------------------------------------------------------------
    function applyEase(prop, keyIdx, inInf, outInf, inSpd, outSpd) {
        if (typeof inSpd === "undefined") inSpd = 0;
        if (typeof outSpd === "undefined") outSpd = 0;
        var eIn  = new KeyframeEase(inSpd,  Math.max(0.1, Math.min(100, inInf)));
        var eOut = new KeyframeEase(outSpd, Math.max(0.1, Math.min(100, outInf)));
        var pvt = prop.propertyValueType;
        var dim = 1;
        if (pvt === PropertyValueType.ThreeD) dim = 3;
        else if (pvt === PropertyValueType.TwoD) dim = 2;
        var aIn = [], aOut = [];
        for (var i = 0; i < dim; i++) { aIn.push(eIn); aOut.push(eOut); }
        prop.setTemporalEaseAtKey(keyIdx, aIn, aOut);
    }

    function setKeys(prop, times, vals, eases) {
        for (var i = 0; i < times.length; i++) prop.setValueAtTime(times[i], vals[i]);
        if (eases) {
            for (var k = 0; k < times.length; k++) {
                if (eases[k]) applyEase(prop, k + 1, eases[k][0], eases[k][1]);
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

    function makeShape(verts, inT, outT, closed) {
        var s = new Shape();
        s.vertices = verts;
        if (!inT) {
            inT = [];
            for (var i = 0; i < verts.length; i++) inT.push([0, 0]);
        }
        if (!outT) {
            outT = [];
            for (var j = 0; j < verts.length; j++) outT.push([0, 0]);
        }
        s.inTangents = inT;
        s.outTangents = outT;
        s.closed = closed;
        return s;
    }

    function addPathLayer(comp, name, shapeObj, fillCol, strokeCol, strokeW, labelIdx) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        if (labelIdx) lyr.label = labelIdx;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        grp.name = "PathGroup";
        var c = grp.property("ADBE Vectors Group");
        c.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(shapeObj);
        if (fillCol) {
            c.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(fillCol);
        }
        if (strokeCol && strokeW > 0) {
            var st = c.addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(strokeCol);
            st.property("ADBE Vector Stroke Width").setValue(strokeW);
            st.property("ADBE Vector Stroke Line Cap").setValue(2);  // Round Cap
            st.property("ADBE Vector Stroke Line Join").setValue(2); // Round Join
        }
        lyr.motionBlur = true;
        return lyr;
    }

    function addRect(comp, name, w, h, rnd, fillCol, strokeCol, strokeW, labelIdx) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        if (labelIdx) lyr.label = labelIdx;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var c = grp.property("ADBE Vectors Group");
        var r = c.addProperty("ADBE Vector Shape - Rect");
        r.property("ADBE Vector Rect Size").setValue([w, h]);
        if (rnd > 0) r.property("ADBE Vector Rect Roundness").setValue(rnd);
        if (fillCol) c.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(fillCol);
        if (strokeCol && strokeW > 0) {
            var st = c.addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(strokeCol);
            st.property("ADBE Vector Stroke Width").setValue(strokeW);
            st.property("ADBE Vector Stroke Line Join").setValue(2);
        }
        return lyr;
    }

    function addCircle(comp, name, d, fillCol, strokeCol, strokeW, labelIdx) {
        var lyr = comp.layers.addShape();
        lyr.name = name;
        if (labelIdx) lyr.label = labelIdx;
        var grp = lyr.property("ADBE Root Vectors Group").addProperty("ADBE Vector Group");
        var c = grp.property("ADBE Vectors Group");
        c.addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([d, d]);
        if (fillCol) c.addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").setValue(fillCol);
        if (strokeCol && strokeW > 0) {
            var st = c.addProperty("ADBE Vector Graphic - Stroke");
            st.property("ADBE Vector Stroke Color").setValue(strokeCol);
            st.property("ADBE Vector Stroke Width").setValue(strokeW);
            st.property("ADBE Vector Stroke Line Cap").setValue(2);
        }
        return lyr;
    }

    // ------------------------------------------------------------------------
    // 1. PRECOMP: EXACT 3D FOLDED UZAMUSE "UA" RIBBON MARK (2000x2000 2x 4K Supersampled!)
    //    All coordinates scaled by M = 2.0 around center [1000, 1000] so gradients,
    //    drop shadows, and continuous silhouette stay 100% locked & razor sharp at 215% zoom!
    // ------------------------------------------------------------------------
    function buildUzamuseMarkPrecomp(folder) {
        var M = 2.0;
        var SZ = 2000;
        var C = 1000;
        function sc2(arr) {
            var out = [];
            for (var i = 0; i < arr.length; i++) out.push([arr[i][0] * M, arr[i][1] * M]);
            return out;
        }

        // Sub-precomp for all sculpted 3D color fold zones
        var paintComp = app.project.items.addComp("PRE_UA_ColorFolds", SZ, SZ, 1.0, DUR, FPS);
        paintComp.parentFolder = folder;

        // Zone 1 (Back-Left Slanted Magenta Arm)
        var shLeft = makeShape(
            sc2([[-160, -180], [-258, 42], [-185, 170]]),
            sc2([[0, 0], [34, -76], [-48, -14]]),
            sc2([[-36, 76], [-24, 62], [0, 0]]),
            false
        );
        var lyrLeft = addPathLayer(paintComp, "UA_01_BackMagentaArm", shLeft, null, COL.magentaTop, 165 * M, 1);
        lyrLeft.property("Position").setValue([C, C]);
        var rLeft = lyrLeft.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        rLeft.property("ADBE Ramp-0001").setValue([335 * M, 300 * M]);
        rLeft.property("ADBE Ramp-0002").setValue(COL.magentaTop);
        rLeft.property("ADBE Ramp-0003").setValue([320 * M, 665 * M]);
        rLeft.property("ADBE Ramp-0004").setValue(COL.magentaDeep);
        rLeft.property("ADBE Ramp-0005").setValue(1);

        // Zone 2 (Front Curled U-Floor & Rising Ruby-Maroon Bridge)
        var shFrontU = makeShape(
            sc2([
                [-345, -18],
                [-145, 128],
                [  42, -255],
                [ 210, -165],
                [  55, 250],
                [-265, 290]
            ]),
            sc2([
                [-12, -90],
                [-72, -32],
                [-40, 88],
                [-52, -30],
                [ 48, -68],
                [ 96,  20]
            ]),
            sc2([
                [ 62, 110],
                [ 68, -28],
                [ 58, -16],
                [-26, 130],
                [-90, 120],
                [-95, -90]
            ]),
            true
        );
        var lyrFrontU = addPathLayer(paintComp, "UA_02_FrontU_RubyBridge", shFrontU, COL.crimsonFront, null, 0, 1);
        lyrFrontU.property("Position").setValue([C, C]);
        var rU = lyrFrontU.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        rU.property("ADBE Ramp-0001").setValue([250 * M, 690 * M]);
        rU.property("ADBE Ramp-0002").setValue(COL.crimsonFront);
        rU.property("ADBE Ramp-0003").setValue([615 * M, 360 * M]);
        rU.property("ADBE Ramp-0004").setValue(COL.rubyBridge);
        rU.property("ADBE Ramp-0005").setValue(1);
        var dsU = lyrFrontU.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
        dsU.property("ADBE Drop Shadow-0001").setValue(hex("#450212"));
        dsU.property("ADBE Drop Shadow-0002").setValue(165);
        dsU.property("ADBE Drop Shadow-0003").setValue(335);
        dsU.property("ADBE Drop Shadow-0004").setValue(14 * M);
        dsU.property("ADBE Drop Shadow-0005").setValue(32 * M);

        // Glossy Coral Highlight Crescent hugging outer bottom-left curl (extends cleanly past matte so ZERO blur-box cutoff!)
        var shCoral = makeShape(
            sc2([[-340, -10], [-290, 212], [-95, 252], [45, 118]]),
            sc2([[0, 0], [-48, -56], [-72, 18], [-38, 48]]),
            sc2([[-16, 78], [48, 56], [48, -20], [0, 0]]),
            false
        );
        var lyrCoral = addPathLayer(paintComp, "UA_02b_CoralCurlHighlight", shCoral, null, COL.coralGlow, 46 * M, 1);
        lyrCoral.property("Position").setValue([C, C]);
        lyrCoral.property("Opacity").setValue(68);
        var bCoral = lyrCoral.property("ADBE Effect Parade").addProperty("ADBE Gaussian Blur 2");
        bCoral.property("ADBE Gaussian Blur 2-0001").setValue(30 * M);

        // Zone 3 (Upper Peak Curved Burnt-Orange Fold wrapping smoothly over ruby bridge!)
        var shPeak = makeShape(
            sc2([
                [ 25, -135],
                [112, -268],
                [235, -170],
                [122, -72]
            ]),
            sc2([
                [-12, 34],
                [-52, 16],
                [-26, -64],
                [ 38, -28]
            ]),
            sc2([
                [ 22, -68],
                [ 56, -10],
                [-20, 48],
                [-42, -16]
            ]),
            true
        );
        var lyrPeak = addPathLayer(paintComp, "UA_03_PeakBurntOrangeFold", shPeak, COL.burntOrange, null, 0, 2);
        lyrPeak.property("Position").setValue([C, C]);
        var rPk = lyrPeak.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        rPk.property("ADBE Ramp-0001").setValue([535 * M, 360 * M]);
        rPk.property("ADBE Ramp-0002").setValue(COL.burntOrange);
        rPk.property("ADBE Ramp-0003").setValue([640 * M, 295 * M]);
        rPk.property("ADBE Ramp-0004").setValue(COL.orangeMid);
        rPk.property("ADBE Ramp-0005").setValue(1);
        var dsPk = lyrPeak.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
        dsPk.property("ADBE Drop Shadow-0001").setValue(hex("#42060A"));
        dsPk.property("ADBE Drop Shadow-0002").setValue(135);
        dsPk.property("ADBE Drop Shadow-0003").setValue(205);
        dsPk.property("ADBE Drop Shadow-0004").setValue(14 * M);
        dsPk.property("ADBE Drop Shadow-0005").setValue(28 * M);

        // Zone 4 (Right Front Descending Leg — Vibrant Tangerine to Golden Amber!)
        var shRight = makeShape(
            sc2([[115, -185], [310, 180]]),
            [[0, 0], [0, 0]],
            [[0, 0], [0, 0]],
            false
        );
        var lyrRight = addPathLayer(paintComp, "UA_04_RightAmberLeg", shRight, null, COL.orangeMid, 144 * M, 2);
        lyrRight.property("Position").setValue([C, C]);
        var rRt = lyrRight.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        rRt.property("ADBE Ramp-0001").setValue([600 * M, 285 * M]);
        rRt.property("ADBE Ramp-0002").setValue(COL.orangeMid);
        rRt.property("ADBE Ramp-0003").setValue([815 * M, 705 * M]);
        rRt.property("ADBE Ramp-0004").setValue(COL.amberGold);
        rRt.property("ADBE Ramp-0005").setValue(1);
        var dsRt = lyrRight.property("ADBE Effect Parade").addProperty("ADBE Drop Shadow");
        dsRt.property("ADBE Drop Shadow-0001").setValue(hex("#6B1508"));
        dsRt.property("ADBE Drop Shadow-0002").setValue(95);
        dsRt.property("ADBE Drop Shadow-0003").setValue(230);
        dsRt.property("ADBE Drop Shadow-0004").setValue(12 * M);
        dsRt.property("ADBE Drop Shadow-0005").setValue(24 * M);

        // Master Silhouette Precomp combining Paint + Continuous Smooth UA Silhouette Matte
        var markComp = app.project.items.addComp("PRE_UZAMUSE_Mark", SZ, SZ, 1.0, DUR, FPS);
        markComp.parentFolder = folder;

        var paintInst = markComp.layers.add(paintComp);
        paintInst.name = "UA_ColorFolds_Layer";
        paintInst.collapseTransformation = false; // Locks all ADBE Ramp & Drop Shadows cleanly at 2000x2000!

        var shSil = makeShape(
            sc2([
                [-160, -180],
                [-260,   42],
                [-132,  192],
                [  22,   46],
                [ 115, -185],
                [ 310,  180]
            ]),
            sc2([
                [  0,   0],
                [ 36, -74],
                [-72,  -6],
                [-40,  76],
                [-34,  68],
                [-56, -105]
            ]),
            sc2([
                [-38,  72],
                [-18,  82],
                [ 74,   6],
                [ 36, -74],
                [ 40,  74],
                [  0,   0]
            ]),
            false
        );
        var matteSil = addPathLayer(markComp, "MATTE_UA_Silhouette", shSil, null, COL.white, 138 * M, 15);
        matteSil.property("Position").setValue([C, C]);
        setTrackMatteCompat(paintInst, matteSil, TrackMatteType.ALPHA);

        return markComp;
    }

    // ------------------------------------------------------------------------
    // 2. PRECOMP: 2D ILLUSTRATED ROLLER COASTER CAR WITH 2 WAVING RIDERS
    // ------------------------------------------------------------------------
    function buildCoasterCarPrecomp(folder) {
        var c = app.project.items.addComp("PRE_CoasterCar", 180, 140, 1.0, DUR, FPS);
        c.parentFolder = folder;
        c.motionBlur = true;
        // Anchor bottom-center of car wheels around [90, 112]

        // 2 Cute Illustrated 2D Passengers sitting inside the car
        var riderSpecs = [
            { x: 64, shirt: COL.amberGold, hair: COL.black,  phase: 0.0 },
            { x: 110, shirt: COL.riderTeal, hair: COL.shirtMaroon, phase: 2.1 }
        ];
        for (var i = 0; i < riderSpecs.length; i++) {
            var rs = riderSpecs[i];
            // Excited raised left & right arms waving dynamically!
            var armL = addPathLayer(c, "RiderArmL_" + i, makeShape([[0, 0], [-14, -22]], null, null, false), null, rs.shirt, 6.5, 13);
            armL.property("Position").setValue([rs.x - 6, 66]);
            armL.property("Rotation").expression = "Math.sin(time * 15 + " + rs.phase + ") * 14;";

            var armR = addPathLayer(c, "RiderArmR_" + i, makeShape([[0, 0], [14, -22]], null, null, false), null, rs.shirt, 6.5, 13);
            armR.property("Position").setValue([rs.x + 6, 66]);
            armR.property("Rotation").expression = "-Math.sin(time * 15 + " + (rs.phase + 0.8) + ") * 14;";

            // Torso
            var torso = addRect(c, "RiderTorso_" + i, 20, 22, 8, rs.shirt, null, 0, 13);
            torso.property("Position").setValue([rs.x, 66]);

            // Head
            var head = addCircle(c, "RiderHead_" + i, 19, COL.skinPeach, null, 0, 13);
            head.property("Position").setValue([rs.x, 47]);

            // Hair / helmet cap
            var cap = addPathLayer(c, "RiderCap_" + i, makeShape([[-9, 0], [0, -10], [9, 0]], [[0, 0], [-6, 0], [0, 0]], [[0, 0], [6, 0], [0, 0]], true), rs.hair, null, 0, 13);
            cap.property("Position").setValue([rs.x, 44]);
        }

        // Coaster Car Dark Undercarriage
        var chassis = addRect(c, "Car_Chassis", 104, 16, 6, COL.steelGray, null, 0, 1);
        chassis.property("Position").setValue([90, 96]);

        // Sleek Crimson Coaster Body with rounded sports nose!
        var shBody = makeShape(
            [[-56, 12], [-56, -12], [-44, -24], [38, -24], [58, -4], [56, 12]],
            [[0, 0], [0, 0], [-8, 0], [0, 0], [-6, -12], [0, 0]],
            [[0, 0], [0, -8], [0, 0], [12, 0], [2, 8], [0, 0]],
            true
        );
        var body = addPathLayer(c, "Car_Body", shBody, COL.coasterRed, null, 0, 1);
        body.property("Position").setValue([90, 82]);

        // Crisp White Racing Stripe across the coaster car side!
        var stripe = addRect(c, "Car_WhiteStripe", 96, 8, 4, COL.white, null, 0, 9);
        stripe.property("Position").setValue([89, 82]);

        // Golden Front Headlight / Bumper Accent
        var bumper = addCircle(c, "Car_Bumper", 10, COL.amberGold, null, 0, 2);
        bumper.property("Position").setValue([144, 84]);

        // 2 Rolling Wheels right at bottom y = 106!
        var wheelX = [58, 122];
        for (var w = 0; w < 2; w++) {
            var wh = addCircle(c, "Car_Wheel_" + w, 20, COL.black, null, 0, 8);
            wh.property("Position").setValue([wheelX[w], 106]);
            var hub = addCircle(c, "Car_Hub_" + w, 8, COL.hubGray, null, 0, 8);
            hub.property("Position").setValue([wheelX[w], 106]);
        }

        return c;
    }

    // ------------------------------------------------------------------------
    // 3. PRECOMP: 2D ILLUSTRATED ZIPLINE RIDER (Red Helmet + Maroon Shirt + Trolley)
    // ------------------------------------------------------------------------
    function buildZiplineRiderPrecomp(folder) {
        var c = app.project.items.addComp("PRE_ZiplineRider", 200, 240, 1.0, DUR, FPS);
        c.parentFolder = folder;
        c.motionBlur = true;
        // Pulley contact point (where cable passes through!) is at [100, 32]!

        // Overhead Steel Pulley Trolley & Twin Rollers
        var wheelL = addCircle(c, "Pulley_WheelL", 16, COL.steelGray, COL.hubGray, 2.5, 8);
        wheelL.property("Position").setValue([86, 32]);
        var wheelR = addCircle(c, "Pulley_WheelR", 16, COL.steelGray, COL.hubGray, 2.5, 8);
        wheelR.property("Position").setValue([114, 32]);

        var trolley = addRect(c, "Pulley_Body", 44, 14, 6, COL.black, null, 0, 8);
        trolley.property("Position").setValue([100, 42]);

        // Harness Strap & T-Handlebar
        var strap = addPathLayer(c, "Zip_Strap", makeShape([[0, 0], [0, 32]], null, null, false), null, COL.steelGray, 5, 8);
        strap.property("Position").setValue([100, 46]);
        var handle = addPathLayer(c, "Zip_Handlebar", makeShape([[-18, 0], [18, 0]], null, null, false), null, COL.black, 6, 8);
        handle.property("Position").setValue([100, 76]);

        // Legs (Dark Slate Pants bent back playfully in flying zip pose!)
        var legBack = addPathLayer(c, "Rider_LegBack", makeShape([[0, 0], [-14, 28], [-34, 46]], null, null, false), null, hex("#13161D"), 13, 13);
        legBack.property("Position").setValue([94, 140]);
        var legFront = addPathLayer(c, "Rider_LegFront", makeShape([[0, 0], [4, 28], [-18, 52]], null, null, false), null, COL.pantsDark, 13.5, 13);
        legFront.property("Position").setValue([104, 140]);

        // Sneakers (Red & White)
        var shoe1 = addRect(c, "Rider_Shoe1", 18, 9, 4, COL.coasterRed, null, 0, 1);
        shoe1.property("Position").setValue([60, 189]);
        shoe1.property("Rotation").setValue(25);
        var shoe2 = addRect(c, "Rider_Shoe2", 18, 9, 4, COL.coasterRed, null, 0, 1);
        shoe2.property("Position").setValue([85, 195]);
        shoe2.property("Rotation").setValue(18);

        // Torso (Maroon Shirt angled slightly forward into flight!)
        var torso = addRect(c, "Rider_Torso", 32, 46, 13, COL.shirtMaroon, null, 0, 1);
        torso.property("Position").setValue([100, 124]);
        torso.property("Rotation").setValue(-8);

        // Harness Belt across waist
        var belt = addRect(c, "Rider_HarnessBelt", 34, 7, 3, COL.black, null, 0, 8);
        belt.property("Position").setValue([99, 138]);
        belt.property("Rotation").setValue(-8);

        // Arms reaching UP to grip handlebar!
        var armL = addPathLayer(c, "Rider_ArmL", makeShape([[-10, 32], [-16, 14], [-12, 0]], null, null, false), null, COL.shirtMaroon, 10.5, 1);
        armL.property("Position").setValue([100, 78]);
        var armR = addPathLayer(c, "Rider_ArmR", makeShape([[12, 32], [18, 14], [12, 0]], null, null, false), null, COL.shirtMaroon, 10.5, 1);
        armR.property("Position").setValue([100, 78]);

        // Hands gripping bar
        var handL = addCircle(c, "Rider_HandL", 10, COL.skinPeach, null, 0, 13);
        handL.property("Position").setValue([88, 77]);
        var handR = addCircle(c, "Rider_HandR", 10, COL.skinPeach, null, 0, 13);
        handR.property("Position").setValue([112, 77]);

        // Head
        var head = addCircle(c, "Rider_Head", 28, COL.skinPeach, null, 0, 13);
        head.property("Position").setValue([106, 94]);

        // Bright Red Safety Helmet + Gloss Highlight!
        var shHelm = makeShape(
            [[-16, 2], [-15, -13], [0, -19], [16, -12], [17, 2]],
            [[0, 0], [0, 8], [-10, 0], [-6, -7], [0, 0]],
            [[0, -8], [6, -6], [10, 0], [2, 6], [0, 0]],
            true
        );
        var helmet = addPathLayer(c, "Rider_RedHelmet", shHelm, COL.coasterRed, null, 0, 1);
        helmet.property("Position").setValue([106, 90]);
        helmet.property("Rotation").setValue(8);
        var hGloss = addCircle(c, "Rider_HelmetGloss", 7, COL.white, null, 0, 9);
        hGloss.property("Position").setValue([112, 81]);
        hGloss.property("Opacity").setValue(75);

        return c;
    }

    // ------------------------------------------------------------------------
    // 4. PRECOMP: FERRIS WHEEL PASSENGER GONDOLA (Red Canopy + Warm Amber Cabin)
    // ------------------------------------------------------------------------
    function buildGondolaPrecomp(folder) {
        var c = app.project.items.addComp("PRE_FerrisGondola", 84, 96, 1.0, DUR, FPS);
        c.parentFolder = folder;
        // Hanging pivot point (attached to rim) is at [42, 14]!

        // Black Hanger Rod & Pivot Pin
        var rod = addPathLayer(c, "Gon_Rod", makeShape([[0, 0], [0, 18]], null, null, false), null, COL.black, 4, 8);
        rod.property("Position").setValue([42, 14]);
        var pin = addCircle(c, "Gon_Pin", 9, COL.black, null, 0, 8);
        pin.property("Position").setValue([42, 14]);

        // Window Frame Back (White interior + dark vertical mullion)
        var winBg = addRect(c, "Gon_WindowBg", 38, 22, 4, COL.white, COL.black, 3, 9);
        winBg.property("Position").setValue([42, 48]);
        var mullion = addPathLayer(c, "Gon_Mullion", makeShape([[0, -10], [0, 10]], null, null, false), null, COL.black, 2.5, 8);
        mullion.property("Position").setValue([42, 48]);

        // Warm Amber/Tan Rounded Cabin Lower Hull
        var shHull = makeShape(
            [[-22, 0], [22, 0], [18, 22], [-18, 22]],
            [[0, 0], [0, 0], [4, -4], [-4, -4]],
            [[0, 0], [0, 0], [-4, 4], [4, 4]],
            true
        );
        var hull = addPathLayer(c, "Gon_AmberHull", shHull, COL.gondolaAmber, COL.black, 2.5, 2);
        hull.property("Position").setValue([42, 56]);
        var trim = addRect(c, "Gon_HullStripe", 38, 5, 2, COL.gondolaTrim, null, 0, 2);
        trim.property("Position").setValue([42, 63]);

        // Crimson Rounded Canopy Roof
        var shRoof = makeShape(
            [[-24, 6], [-18, -8], [18, -8], [24, 6]],
            [[0, 0], [-4, 2], [-4, 0], [0, 0]],
            [[0, 0], [4, 0], [4, 2], [0, 0]],
            true
        );
        var roof = addPathLayer(c, "Gon_RedCanopy", shRoof, COL.coasterRed, COL.black, 2.5, 1);
        roof.property("Position").setValue([42, 34]);

        return c;
    }

    // ------------------------------------------------------------------------
    // 5. PRECOMP: BOLD ROUNDED GEOMETRIC "UZAMUSE" LOGOTYPE (900x200 Vector)
    //    Hand-crafted Round-Cap / Round-Join letterforms matching reference 1:1!
    // ------------------------------------------------------------------------
    function buildWordmarkPrecomp(folder) {
        var c = app.project.items.addComp("PRE_Wordmark_UZAMUSE", 900, 200, 1.0, DUR, FPS);
        c.parentFolder = folder;
        c.motionBlur = true;

        var lyr = c.layers.addShape();
        lyr.name = "SHP_UZAMUSE_RoundedLetters";
        lyr.label = 8;
        // Shift X by +52 so total visual span [29.5 .. 764.5] is dead-centered at x = 450!
        lyr.property("Position").setValue([52, 100]);

        var root = lyr.property("ADBE Root Vectors Group");
        var grp = root.addProperty("ADBE Vector Group");
        grp.name = "UZAMUSE_Glyphs";
        var cont = grp.property("ADBE Vectors Group");

        function addStrokePath(sh) {
            cont.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(sh);
        }

        // U1 (x = 40..106)
        addStrokePath(makeShape(
            [[40, -37], [40, 8], [73, 38], [106, 8], [106, -37]],
            [[0, 0], [0, 0], [-22, 0], [0, 18], [0, 0]],
            [[0, 0], [0, 18], [22, 0], [0, 0], [0, 0]],
            false
        ));

        // Z (x = 148..212)
        addStrokePath(makeShape([[150, -37], [212, -37], [150, 37], [213, 37]], null, null, false));

        // A (x = 250..326)
        addStrokePath(makeShape([[252, 37], [288, -37], [324, 37]], null, null, false));
        addStrokePath(makeShape([[267, 13], [309, 13]], null, null, false));

        // M (x = 362..454)
        addStrokePath(makeShape([[364, 37], [374, -37], [408, 12], [442, -37], [452, 37]], null, null, false));

        // U2 (x = 492..558)
        addStrokePath(makeShape(
            [[492, -37], [492, 8], [525, 38], [558, 8], [558, -37]],
            [[0, 0], [0, 0], [-22, 0], [0, 18], [0, 0]],
            [[0, 0], [0, 18], [22, 0], [0, 0], [0, 0]],
            false
        ));

        // S (x = 598..660) — crisp bold geometric rounded S
        addStrokePath(makeShape(
            [[652, -26], [628, -38], [602, -19], [629, 0], [656, 19], [628, 38], [600, 26]],
            [[0, 0], [16, 0], [0, -13], [-16, -6], [0, -12], [16, 0], [8, 8]],
            [[-8, -8], [-16, 0], [0, 12], [16, 6], [0, 13], [-16, 0], [0, 0]],
            false
        ));

        // E (x = 698..754)
        addStrokePath(makeShape([[752, -37], [700, -37], [700, 37], [754, 37]], null, null, false));
        addStrokePath(makeShape([[700, 0], [744, 0]], null, null, false));

        var st = cont.addProperty("ADBE Vector Graphic - Stroke");
        st.property("ADBE Vector Stroke Color").setValue(COL.black);
        st.property("ADBE Vector Stroke Width").setValue(22);
        st.property("ADBE Vector Stroke Line Cap").setValue(2);  // Round Cap!
        st.property("ADBE Vector Stroke Line Join").setValue(2); // Round Join!

        return c;
    }

    // ------------------------------------------------------------------------
    // 6. MASTER COMPOSITION BUILDER (16:9 Landscape & 9:16 Vertical Reels)
    // ------------------------------------------------------------------------
    function buildMasterComp(folder, compName, width, height, isVertical, markPre, carPre, riderPre, gonPre, wordPre, sfxItem) {
        var comp = app.project.items.addComp(compName, width, height, 1.0, DUR, FPS);
        comp.parentFolder = folder;
        comp.motionBlur = true;
        comp.shutterAngle = 165;
        comp.bgColor = COL.white;

        var cx = width * 0.5;
        var cy = height * 0.5;

        // Pure crisp solid white background (#FFFFFF — matches FreelStep's final canvas 1:1!)
        var bg = comp.layers.addSolid(COL.white, "BG_PureWhite", width, height, 1.0);
        bg.label = 9;

        // ====================================================================
        // SCENE A RIG (Beats 1–3: Mountain Rise -> Roller Coaster -> Zipline Zoom)
        // ====================================================================
        var camSceneA = comp.layers.addNull();
        camSceneA.name = "CTRL_SceneA_Camera";
        camSceneA.label = 11;

        var baseHeroScale = isVertical ? 96.0 : 120.0; // % of 1000x1000 local rig
        var wheelY = isVertical ? cy - 60 : cy - 45;
        // Beat 1: Rises cleanly from below -> Beat 2: Holds steady for coaster ->
        // Beat 3: Smooth 215% zoom into the white U-valley -> Beat 4: Pulls back & hands off seamlessly to Ferris Hub!
        var valleyFocusX = isVertical ? cx + 38 : cx + 52;
        var valleyFocusY = isVertical ? cy + 165 : cy + 190;

        setKeys(camSceneA.property("Position"),
            [0.00, 0.92, 2.15, 2.70, 3.88, 4.32],
            [
                [cx, cy + height * 0.72],
                [cx, cy + 45],
                [cx, cy + 45],
                [valleyFocusX, valleyFocusY],
                [valleyFocusX - 45, valleyFocusY - 22],
                [cx, wheelY]
            ],
            [[16, 86], [86, 20], [22, 82], [84, 24], [25, 80], [82, 20]]
        );
        setKeys(camSceneA.property("Scale"),
            [0.00, 2.15, 2.70, 3.88, 4.32],
            [
                [baseHeroScale, baseHeroScale],
                [baseHeroScale, baseHeroScale],
                [baseHeroScale * 2.08, baseHeroScale * 2.08],
                [baseHeroScale * 2.16, baseHeroScale * 2.16],
                [baseHeroScale * 0.14, baseHeroScale * 0.14]
            ],
            [[30, 30], [20, 84], [84, 25], [22, 84], [86, 18]]
        );

        // Hero UA Ribbon Mark inside Scene A (2000x2000 2x supersampled -> Scale 50% matches 1000x1000 local rig!)
        var sceneAMark = comp.layers.add(markPre);
        sceneAMark.name = "ACT1_3_Hero_UA_Mountain";
        sceneAMark.label = 1;
        sceneAMark.parent = camSceneA;
        sceneAMark.property("Position").setValue([0, 0]);
        sceneAMark.property("Scale").setValue([50, 50]);
        sceneAMark.collapseTransformation = false; // 2x 4K supersampled -> razor sharp & gradients 100% locked!
        sceneAMark.motionBlur = true;
        setKeys(sceneAMark.property("Opacity"), [4.16, 4.30], [100, 0], null);

        // --- BEAT 2: 4-CAR ROLLER COASTER TRAIN CLIMBING OUTER ORANGE SLOPE ---
        // Exact outer-right slope path offset outward by R+10 along normal (+0.882, -0.471) of leg P5->P4:
        // Bottom-right entry -> up the steep orange leg -> curving over the top peak -> dipping left!
        var coasterVerts = [
            [ 435,  245], // approach from bottom-right off orange tip
            [ 368,  125], // climbing lower orange slope
            [ 272,  -55], // mid-climb along exact outer orange edge
            [ 184, -220], // reaching orange shoulder
            [ 108, -264], // cresting directly over the top orange peak!
            [  36, -214], // dipping down the inner crest!
            [ -10, -108]  // diving smoothly toward valley & vanishing
        ];
        var coasterInT = [
            [  0,   0],
            [ 24,  44],
            [ 32,  60],
            [ 26,  48],
            [ 36,   0],
            [ 22, -32],
            [ 16, -34]
        ];
        var coasterOutT = [
            [-24, -44],
            [-32, -60],
            [-32, -60],
            [-24, -44],
            [-38,   0],
            [-20,  34],
            [  0,   0]
        ];

        for (var ci = 0; ci < 4; ci++) {
            var carLyr = comp.layers.add(carPre);
            carLyr.name = "ACT2_CoasterCar_0" + (ci + 1);
            carLyr.label = 2;
            carLyr.parent = camSceneA;
            carLyr.collapseTransformation = true;
            carLyr.motionBlur = true;
            carLyr.property("Anchor Point").setValue([90, 112]); // Wheels sit directly on track!
            // Scale Y = -56 so when Auto-Orienting UP-LEFT along the outer orange slope,
            // the nose points UP-LEFT and the waving riders sit UPRIGHT OUTSIDE on top of the ribbon!
            carLyr.property("Scale").setValue([56, -56]);
            carLyr.autoOrient = AutoOrientType.ALONG_PATH;

            // Each car follows the exact curved slope staggered by 0.115s!
            var tOff = ci * 0.115;
            var tBase = [0.82 + tOff, 1.12 + tOff, 1.44 + tOff, 1.72 + tOff, 1.92 + tOff, 2.08 + tOff, 2.24 + tOff];
            var pProp = carLyr.property("Position");
            for (var kp = 0; kp < coasterVerts.length; kp++) {
                pProp.setValueAtTime(tBase[kp], coasterVerts[kp]);
            }
            for (var ks = 0; ks < coasterVerts.length; ks++) {
                pProp.setSpatialTangentsAtKey(ks + 1,
                    [coasterInT[ks][0], coasterInT[ks][1], 0],
                    [coasterOutT[ks][0], coasterOutT[ks][1], 0]
                );
            }
            applyEase(pProp, 1, 30, 55);
            applyEase(pProp, 5, 50, 50); // slight realistic gravity slow-down at crest!
            applyEase(pProp, 7, 55, 30);

            setKeys(carLyr.property("Opacity"),
                [0.80 + tOff, 0.90 + tOff, 2.02 + tOff, 2.18 + tOff],
                [0, 100, 100, 0],
                null
            );
        }

        // Subtle kinetic wind-rush trace trailing the coaster crest
        var coasterWind = addPathLayer(comp, "ACT2_CoasterSpeedTrace", makeShape(coasterVerts.slice(1, 6), coasterInT.slice(1, 6), coasterOutT.slice(1, 6), false), null, COL.amberGold, 5, 2);
        coasterWind.parent = camSceneA;
        coasterWind.property("Scale").setValue([100, 100]);
        coasterWind.property("Position").setValue([14, -22]);
        var cwTrim = coasterWind.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        setKeys(cwTrim.property("ADBE Vector Trim End"),   [1.15, 2.05], [0, 100], [[20, 75], [80, 20]]);
        setKeys(cwTrim.property("ADBE Vector Trim Start"), [1.38, 2.24], [0, 100], [[20, 75], [80, 20]]);
        setKeys(coasterWind.property("Opacity"), [1.14, 1.24, 2.12, 2.26], [0, 55, 50, 0], null);

        // --- BEAT 3: CRIMSON ZIPLINE CABLE (3.5px #7B0D1E) & 2D ZIPLINE RIDER ---
        // Cable stretches tightly from right inner edge of magenta lobe to left inner edge of orange peak!
        var zipStart = [-122, -162];
        var zipMid   = [ -26, -112]; // natural downward catenary sag!
        var zipEnd   = [  64, -124];
        var shCable = makeShape(
            [zipStart, zipMid, zipEnd],
            [[0, 0], [-48, -10], [-42, 6]],
            [[44, 26], [46, 10], [0, 0]],
            false
        );
        var cableLyr = addPathLayer(comp, "ACT3_ZiplineCable_3px", shCable, null, COL.ziplineRed, 3.5, 1);
        cableLyr.parent = camSceneA;
        cableLyr.property("Scale").setValue([100, 100]); // Reset scale so cable aligns 1:1 with rider path!
        cableLyr.property("Position").setValue([0, 0]);
        var cabTrim = cableLyr.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        setKeys(cabTrim.property("ADBE Vector Trim End"), [2.42, 2.74], [0, 100], [[14, 88], [88, 14]]);
        setKeys(cableLyr.property("Opacity"), [2.40, 2.46, 3.96, 4.14], [0, 100, 100, 0], null);

        // 2D Illustrated Zipline Rider zipping smoothly down-right along the EXACT sagging cable!
        var riderLyr = comp.layers.add(riderPre);
        riderLyr.name = "ACT3_ZiplineRider_2D";
        riderLyr.label = 1;
        riderLyr.parent = camSceneA;
        riderLyr.collapseTransformation = false;
        riderLyr.motionBlur = true;
        riderLyr.property("Anchor Point").setValue([100, 32]); // Overhead steel pulley wheels sit DIRECTLY ON the crimson cable!
        riderLyr.property("Scale").setValue([38, 38]);

        var rPos = riderLyr.property("Position");
        rPos.setValueAtTime(2.68, zipStart);
        rPos.setValueAtTime(3.32, zipMid);
        rPos.setValueAtTime(3.92, zipEnd);
        rPos.setSpatialTangentsAtKey(1, [0, 0, 0], [44, 26, 0]);
        rPos.setSpatialTangentsAtKey(2, [-48, -10, 0], [46, 10, 0]);
        rPos.setSpatialTangentsAtKey(3, [-42, 6, 0], [0, 0, 0]);
        applyEase(rPos, 1, 20, 72);
        applyEase(rPos, 2, 42, 42);
        applyEase(rPos, 3, 84, 18);

        // Natural pendulum flight tilt + subtle sway!
        riderLyr.property("Rotation").expression =
            "var baseTilt = linear(time, 2.68, 3.85, -14, 12); " +
            "var sway = Math.sin((time - 2.68) * 10.5) * linear(time, 2.68, 3.92, 6, 1.5); " +
            "baseTilt + sway;";
        setKeys(riderLyr.property("Opacity"), [2.66, 2.76, 3.84, 3.98], [0, 100, 100, 0], null);

        // Crisp subtle wind-lines streaking above/behind zipline rider
        for (var wl = 0; wl < 2; wl++) {
            var wy = -142 + wl * 56;
            var wLyr = addPathLayer(comp, "ACT3_ZipWind_" + (wl + 1), makeShape([[-82, wy], [14, wy + 12]], null, null, false), null, COL.hubGray, 2.2, 9);
            wLyr.parent = camSceneA;
            wLyr.property("Scale").setValue([100, 100]);
            wLyr.property("Position").setValue([0, 0]);
            var wTr = wLyr.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
            setKeys(wTr.property("ADBE Vector Trim End"),   [2.85 + wl * 0.16, 3.55 + wl * 0.16], [0, 100], [[18, 82], [82, 18]]);
            setKeys(wTr.property("ADBE Vector Trim Start"), [3.02 + wl * 0.16, 3.74 + wl * 0.16], [0, 100], [[18, 82], [82, 18]]);
            setKeys(wLyr.property("Opacity"), [2.84 + wl * 0.16, 2.94 + wl * 0.16, 3.68 + wl * 0.16, 3.80 + wl * 0.16], [0, 48, 42, 0], null);
        }

        // ====================================================================
        // SCENE B RIG (Beats 4–5: 18-Gondola Black Vector Ferris Wheel!)
        // ====================================================================
        var wheelScale = isVertical ? 96.0 : 102.0;

        var ferrisMaster = comp.layers.addNull();
        ferrisMaster.name = "CTRL_FerrisMaster";
        ferrisMaster.label = 11;
        ferrisMaster.property("Position").setValue([cx, wheelY]);

        // 4 Black Architectural A-Frame Support Legs anchored from center hub to bottom edge!
        var legsLyr = comp.layers.addShape();
        legsLyr.name = "ACT4_Ferris_AFrameLegs";
        legsLyr.label = 8;
        legsLyr.parent = ferrisMaster;
        legsLyr.property("Scale").setValue([100, 100]);
        legsLyr.property("Position").setValue([0, 0]);
        var lRoot = legsLyr.property("ADBE Root Vectors Group");
        var legDefs = [
            // [xTop, yTop, xBot, yBot, strokeW]
            [-28,  10, -295, 680, 18], // Left wide outer leg
            [ 28,  10,  295, 680, 18], // Right wide outer leg
            [-14,  18, -145, 680, 12], // Left steeper inner strut
            [ 14,  18,  145, 680, 12], // Right steeper inner strut
            [-165, 370, 165, 370,  8]  // Horizontal structural crossbar
        ];
        for (var lg = 0; lg < legDefs.length; lg++) {
            var ld = legDefs[lg];
            var lGrp = lRoot.addProperty("ADBE Vector Group");
            var lc = lGrp.property("ADBE Vectors Group");
            lc.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(makeShape([[ld[0], ld[1]], [ld[2], ld[3]]], null, null, false));
            var lst = lc.addProperty("ADBE Vector Graphic - Stroke");
            lst.property("ADBE Vector Stroke Color").setValue(COL.black);
            lst.property("ADBE Vector Stroke Width").setValue(ld[4]);
            lst.property("ADBE Vector Stroke Line Cap").setValue(2);
        }
        setKeys(legsLyr.property("Position"),
            [3.98, 4.42, 5.72, 6.26],
            [[0, 620], [0, 0], [0, 0], [0, 680]],
            [[16, 86], [86, 20], [22, 84], [86, 16]]
        );
        setKeys(legsLyr.property("Opacity"), [3.98, 4.18, 6.08, 6.26], [0, 100, 100, 0], null);

        // Rotating Wheel Hub Null (IMPORTANT: Parent all children BEFORE animating wheelSpin Scale!)
        var wheelSpin = comp.layers.addNull();
        wheelSpin.name = "CTRL_FerrisWheel_Spin";
        wheelSpin.label = 11;
        wheelSpin.parent = ferrisMaster;
        wheelSpin.property("Position").setValue([0, 0]);
        wheelSpin.property("Scale").setValue([100, 100]);

        // Wheel Black Rims (Double Outer + 2 Inner Concentric Rings) + 18 Radial Spokes!
        var rimLyr = comp.layers.addShape();
        rimLyr.name = "ACT4_Ferris_RimsAnd18Spokes";
        rimLyr.label = 8;
        rimLyr.parent = wheelSpin;
        rimLyr.property("Scale").setValue([100, 100]);
        rimLyr.property("Position").setValue([0, 0]);
        rimLyr.motionBlur = true;
        var wRoot = rimLyr.property("ADBE Root Vectors Group");

        var rings = [[680, 11], [634, 6.5], [440, 5.5], [254, 5.5]];
        for (var rg = 0; rg < rings.length; rg++) {
            var rGrp = wRoot.addProperty("ADBE Vector Group");
            var rc = rGrp.property("ADBE Vectors Group");
            rc.addProperty("ADBE Vector Shape - Ellipse").property("ADBE Vector Ellipse Size").setValue([rings[rg][0], rings[rg][0]]);
            var rst = rc.addProperty("ADBE Vector Graphic - Stroke");
            rst.property("ADBE Vector Stroke Color").setValue(COL.black);
            rst.property("ADBE Vector Stroke Width").setValue(rings[rg][1]);
        }

        // 18 Crisp Radial Spokes (20 deg apart)
        for (var sp = 0; sp < 18; sp++) {
            var ang = (sp * 20) * Math.PI / 180.0;
            var sGrp = wRoot.addProperty("ADBE Vector Group");
            var sc = sGrp.property("ADBE Vectors Group");
            sc.addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(
                makeShape([[Math.cos(ang) * 78, Math.sin(ang) * 78], [Math.cos(ang) * 338, Math.sin(ang) * 338]], null, null, false)
            );
            var sst = sc.addProperty("ADBE Vector Graphic - Stroke");
            sst.property("ADBE Vector Stroke Color").setValue(COL.black);
            sst.property("ADBE Vector Stroke Width").setValue(4.5);
        }
        setKeys(rimLyr.property("Opacity"), [3.98, 4.18, 6.18, 6.32], [0, 100, 100, 0], null);

        // 18 Red & Warm-Amber Passenger Gondolas hanging 100% GRAVITY-UPRIGHT around the R=329 rim!
        for (var g = 0; g < 18; g++) {
            var gAng = (g * 20) * Math.PI / 180.0;
            var gx = Math.cos(gAng) * 329;
            var gy = Math.sin(gAng) * 329;
            var gon = comp.layers.add(gonPre);
            gon.name = "ACT4_Gondola_" + (g < 9 ? "0" : "") + (g + 1);
            gon.label = 2;
            gon.parent = wheelSpin;
            gon.collapseTransformation = false;
            gon.motionBlur = true;
            gon.property("Anchor Point").setValue([42, 14]); // Hanger pin sits right on the rim!
            gon.property("Position").setValue([gx, gy]);
            gon.property("Scale").setValue([94, 94]);
            // Counter-rotate smoothly against wheelSpin so EVERY gondola hangs upright + gentle natural sway!
            gon.property("Rotation").expression =
                "-thisComp.layer('CTRL_FerrisWheel_Spin').transform.rotation + Math.sin(time * 3.4 + " + (g * 0.7).toFixed(2) + ") * 2.8;";
            setKeys(gon.property("Opacity"), [4.02, 4.24, 6.14, 6.30], [0, 100, 100, 0], null);
        }

        // White Circular Center Hub Disk (houses the UA logo mark inside the Ferris wheel!)
        var hubDisk = addCircle(comp, "ACT4_Ferris_CenterHub", 174, COL.white, COL.black, 7, 9);
        hubDisk.parent = wheelSpin;
        hubDisk.property("Scale").setValue([100, 100]);
        hubDisk.property("Position").setValue([0, 0]);
        setKeys(hubDisk.property("Opacity"), [4.00, 4.20, 6.16, 6.32], [0, 100, 100, 0], null);

        // NOW keyframe wheelSpin Rotation & Scale AFTER all children are parented at 100% scale!
        setKeys(wheelSpin.property("Rotation"),
            [4.00, 5.72, 6.32],
            [-28, 46, 138],
            [[35, 35], [45, 72], [85, 18]]
        );
        setKeys(wheelSpin.property("Scale"),
            [3.98, 4.46, 5.70, 5.88, 6.32],
            [[16, 16], [wheelScale, wheelScale], [wheelScale, wheelScale], [wheelScale * 1.07, wheelScale * 1.07], [0, 0]],
            [[14, 88], [86, 20], [25, 70], [60, 75], [88, 16]]
        );

        // ====================================================================
        // SCENE C RIG (Beats 5–7: UA Hub Expansion -> Left Slide -> Sweeping Arc -> Final Lockup!)
        // ====================================================================
        var lockupRig = comp.layers.addNull();
        lockupRig.name = "CTRL_FinalLockup";
        lockupRig.label = 11;
        lockupRig.property("Position").setValue([cx, cy]);

        // Final Hero UA Ribbon Mark (2000x2000 2x supersampled -> scales halved cleanly for 4K crispness!)
        var finalMark = comp.layers.add(markPre);
        finalMark.name = "HERO_UZAMUSE_FinalMark";
        finalMark.label = 1;
        finalMark.parent = lockupRig;
        finalMark.collapseTransformation = false;
        finalMark.motionBlur = true;

        var lockupMarkPos   = isVertical ? [0, -145] : [-345, 0];
        var lockupMarkScale = isVertical ? [17.0, 17.0] : [13.75, 13.75]; // 2000px * 13.75% = 275px box -> ~155x195px mark!
        var expandMarkScale = isVertical ? [23.0, 23.0] : [21.0, 21.0];
        var hubMarkScale    = isVertical ? [6.25, 6.25] : [7.25, 7.25];

        setKeys(finalMark.property("Opacity"), [4.18, 4.28], [0, 100], null);
        setKeys(finalMark.property("Position"),
            [4.20, 5.75, 6.32, 6.50, 7.16],
            [
                [0, wheelY - cy],
                [0, wheelY - cy],
                [0, 0],
                [0, 0],
                lockupMarkPos
            ],
            [[30, 30], [22, 82], [86, 20], [16, 86], [88, 16]]
        );
        setKeys(finalMark.property("Scale"),
            [4.20, 5.75, 6.26, 6.46, 7.16],
            [
                hubMarkScale,
                hubMarkScale,
                [expandMarkScale[0] * 1.07, expandMarkScale[1] * 1.07],
                expandMarkScale,
                lockupMarkScale
            ],
            [[30, 30], [18, 86], [62, 62], [75, 25], [88, 16]]
        );
        // Subtle joyful twist as it emerges from the spinning wheel hub!
        setKeys(finalMark.property("Rotation"),
            [4.20, 5.75, 6.32],
            [0, 0, 360],
            [[30, 30], [18, 86], [88, 16]]
        );

        // --- BEAT 6: ROUNDED BOLD "UZAMUSE" + CENTERED "amusement provider" ---
        var wordLyr = comp.layers.add(wordPre);
        wordLyr.name = "HERO_Wordmark_UZAMUSE";
        wordLyr.label = 2;
        wordLyr.parent = lockupRig;
        wordLyr.collapseTransformation = true;
        wordLyr.motionBlur = true;

        var wordScaleVal = isVertical ? 82.0 : 84.0; // 735 * 0.84 = 617px wide!
        var wordCenterX  = isVertical ? 0 : 128;     // lockup total: mark [-422..-228], gap 46px, word [-182..+436] => DEAD CENTERED!
        var wordFinalY   = isVertical ? 65 : -24;

        wordLyr.property("Scale").setValue([wordScaleVal, wordScaleVal]);
        setKeys(wordLyr.property("Position"),
            [6.56, 7.22],
            [isVertical ? [wordCenterX, wordFinalY + 75] : [wordCenterX - 110, wordFinalY], [wordCenterX, wordFinalY]],
            [[14, 88], [88, 14]]
        );
        setKeys(wordLyr.property("Opacity"), [6.56, 6.72], [0, 100], null);

        // Clean Left-to-Right Wiping Alpha Matte for UZAMUSE (starts right after mark clears center!)
        var matteWord = addRect(comp, "MATTE_UZAMUSE_Wordmark", 720, 160, 0, COL.white, null, 0, 15);
        matteWord.parent = lockupRig;
        if (!isVertical) {
            setKeys(matteWord.property("Position"),
                [6.64, 7.26],
                [[wordCenterX - 710, wordFinalY], [wordCenterX, wordFinalY]],
                [[16, 86], [88, 16]]
            );
        } else {
            matteWord.property("Position").setValue([wordCenterX, wordFinalY]);
        }
        setTrackMatteCompat(wordLyr, matteWord, TrackMatteType.ALPHA);

        // Lowercase "amusement provider" — 100% HORIZONTALLY CENTERED directly beneath UZAMUSE (Client Revision!)
        var txtSub = comp.layers.addText("amusement provider");
        txtSub.name = "HERO_Subtitle_AmusementProvider";
        txtSub.label = 2;
        txtSub.parent = lockupRig;
        txtSub.motionBlur = true;

        var tdSub = txtSub.property("Source Text").value;
        tdSub.font = "Bahnschrift-SemiLight";
        tdSub.fontSize = isVertical ? 54 : 56;
        tdSub.fillColor = COL.charcoal;
        tdSub.tracking = 22;
        tdSub.justification = ParagraphJustification.CENTER_JUSTIFY;
        txtSub.property("Source Text").setValue(tdSub);

        var subY = isVertical ? 148 : 60;
        txtSub.property("Position").setValue([wordCenterX, subY]);
        setKeys(txtSub.property("Opacity"), [6.68, 6.82], [0, 100], null);

        // Left-to-right wiping Alpha Matte for "amusement provider" (just like step_211_shot_7 -> step_1268_shot_3!)
        var matteSub = addRect(comp, "MATTE_Subtitle_Wipe", 740, 100, 0, COL.white, null, 0, 15);
        matteSub.parent = lockupRig;
        setKeys(matteSub.property("Position"),
            [6.68, 7.42],
            [[wordCenterX - 730, subY - 16], [wordCenterX, subY - 16]],
            [[16, 86], [88, 16]]
        );
        setTrackMatteCompat(txtSub, matteSub, TrackMatteType.ALPHA);

        // Signature Sweeping Curved Trim-Path Reveal Arc racing across the wordmark & vanishing cleanly!
        var arcPts = isVertical
            ? [[-340, 118], [0, 166], [350, 96]]
            : [[-225, 22], [115, 92], [472, 24]];
        var arcIn  = [[0, 0], [-145, 0], [-90, 36]];
        var arcOut = [[85, 42], [145, 0], [0, 0]];
        var sweepArc = addPathLayer(comp, "ACT6_SweepingRevealArc", makeShape(arcPts, arcIn, arcOut, false), null, COL.crimsonFront, 7, 1);
        sweepArc.parent = lockupRig;
        sweepArc.property("Position").setValue([0, 0]);
        var arcRamp = sweepArc.property("ADBE Effect Parade").addProperty("ADBE Ramp");
        arcRamp.property("ADBE Ramp-0001").setValue([cx - 220, cy + 20]);
        arcRamp.property("ADBE Ramp-0002").setValue(COL.crimsonFront);
        arcRamp.property("ADBE Ramp-0003").setValue([cx + 460, cy + 20]);
        arcRamp.property("ADBE Ramp-0004").setValue(COL.amberGold);
        arcRamp.property("ADBE Ramp-0005").setValue(1);

        var arcTrim = sweepArc.property("ADBE Root Vectors Group").property(1).property("ADBE Vectors Group").addProperty("ADBE Vector Filter - Trim");
        setKeys(arcTrim.property("ADBE Vector Trim End"),   [6.52, 7.30], [0, 100], [[16, 86], [86, 16]]);
        setKeys(arcTrim.property("ADBE Vector Trim Start"), [6.76, 7.56], [0, 100], [[18, 84], [88, 16]]);
        setKeys(sweepArc.property("Opacity"), [6.50, 6.58, 7.46, 7.58], [0, 95, 90, 0], null);

        // Keep Hero Final Mark cleanly on top of text mattes
        finalMark.moveToBeginning();
        sweepArc.moveToBeginning();

        // Synchronized Amusement Park Sound Design Audio Layer
        if (sfxItem) {
            var audioLyr = comp.layers.add(sfxItem);
            audioLyr.name = "SFX_UZAMUSE_Master_48kHz";
            audioLyr.label = 7;
            audioLyr.startTime = 0;
        }

        return comp;
    }

    // ------------------------------------------------------------------------
    // MAIN ASSEMBLY & SAVE .AEP
    // ------------------------------------------------------------------------
    try {
        log("Initializing clean AE project...");
        if (app.project && app.project.numItems > 0) {
            app.project.close(CloseOptions.DO_NOT_SAVE_CHANGES);
            app.newProject();
        } else if (!app.project) {
            app.newProject();
        }
        app.project.bitsPerChannel = 16;

        var fMaster   = app.project.items.addFolder("01_Master_Comps");
        var fPrecomps = app.project.items.addFolder("02_Precomps");
        var fAudio    = app.project.items.addFolder("03_Audio");

        var sfxItem = null;
        var sfxFile = new File(SFX_PATH);
        if (sfxFile.exists) {
            sfxItem = app.project.importFile(new ImportOptions(sfxFile));
            sfxItem.parentFolder = fAudio;
            log("Imported SFX: " + SFX_PATH);
        }

        log("Building vector Precomps (UA Mark, Coaster Car, Zipline Rider, Gondola, Wordmark)...");
        var markPre  = buildUzamuseMarkPrecomp(fPrecomps);
        var carPre   = buildCoasterCarPrecomp(fPrecomps);
        var riderPre = buildZiplineRiderPrecomp(fPrecomps);
        var gonPre   = buildGondolaPrecomp(fPrecomps);
        var wordPre  = buildWordmarkPrecomp(fPrecomps);

        log("Building Master Comps (16:9 Landscape & 9:16 Vertical)...");
        var comp16x9 = buildMasterComp(fMaster, "01_MASTER_UZAMUSE_16x9",          1920, 1080, false, markPre, carPre, riderPre, gonPre, wordPre, sfxItem);
        var comp9x16 = buildMasterComp(fMaster, "02_MASTER_UZAMUSE_Vertical_9x16", 1080, 1920, true,  markPre, carPre, riderPre, gonPre, wordPre, sfxItem);

        // Queue both Master Comps for H.264 60fps 15 Mbps MP4 + 48kHz Audio
        var jobs = [
            { comp: comp16x9, out: RENDER_DIR + "/UZAMUSE_Logo_Animation_1080p60.mp4" },
            { comp: comp9x16, out: RENDER_DIR + "/UZAMUSE_Logo_Animation_Vertical_9x16_60fps.mp4" }
        ];
        for (var j = 0; j < jobs.length; j++) {
            var rqi = app.project.renderQueue.items.add(jobs[j].comp);
            rqi.applyTemplate("Best Settings");
            var om = rqi.outputModule(1);
            om.applyTemplate("H.264 - Match Render Settings - 15 Mbps");
            try { om.setSettings({ "Output Audio": "On" }); } catch (ae) {}
            om.file = new File(jobs[j].out);
        }

        app.project.save(new File(AEP_PATH));
        log("Saved AEP: " + AEP_PATH);
        log("UZAMUSE_BUILD_SUCCESS");
    } catch (err) {
        log("UZAMUSE_BUILD_ERROR: " + err.toString() + " line " + err.line);
    }

    app.quit();
})();
