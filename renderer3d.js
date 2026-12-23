(() => {
  "use strict";

  const ARENA_W = 960;
  const GROUND_Y = 415;
  const SCALE = 0.025;

  function toWorldX(px) {
    return (px - ARENA_W * 0.5) * SCALE;
  }

  function toWorldY(py) {
    return Math.max(0, (GROUND_Y - py) * SCALE);
  }

  function makeWetCobbleTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const g = c.getContext("2d");
    g.fillStyle = "#0e0c1a";
    g.fillRect(0, 0, 512, 512);

    const rows = 10;
    const cols = 5;
    const rh = 512 / rows;
    const cw = 512 / cols;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const x = col * cw + off;
        const y = r * rh;
        const v = 22 + ((r * 23 + col * 37 + 90) % 24);
        const grad = g.createLinearGradient(x, y, x + cw, y + rh);
        grad.addColorStop(0, `rgb(${v + 8}, ${v + 6}, ${v + 24})`);
        grad.addColorStop(1, `rgb(${v - 4}, ${v - 5}, ${v + 8})`);
        g.fillStyle = grad;
        g.fillRect(x + 2, y + 2, cw - 4, rh - 4);
        g.strokeStyle = "rgba(180, 205, 255, 0.14)";
        g.lineWidth = 1.5;
        g.strokeRect(x + 3, y + 3, cw - 6, rh - 6);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 4);
    return tex;
  }

  function makeShadowBlobTexture() {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(64, 64, 6, 64, 64, 60);
    grad.addColorStop(0, "rgba(0,0,0,0.82)");
    grad.addColorStop(0.6, "rgba(0,0,0,0.35)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function makeAuraFlameTexture(colorHex) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 256;
    const g = c.getContext("2d");
    const grad = g.createRadialGradient(64, 150, 10, 64, 130, 110);
    grad.addColorStop(0, "rgba(255,255,255,0.65)");
    grad.addColorStop(0.38, colorHex);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 256);
    return new THREE.CanvasTexture(c);
  }

  class JoJo3DRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.enabled = false;
      if (typeof THREE === "undefined" || !canvas) return;

      try {
        this.renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        });
        const initialDprCap = window.matchMedia && window.matchMedia("(pointer: coarse)").matches ? 1.5 : 2;
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, initialDprCap));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.1;

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x090416);
        this.scene.fog = new THREE.FogExp2(0x130826, 0.014);

        this.camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.2, 160);
        this.camera.position.set(0, 2.55, 11.2);

        this.shadowTex = makeShadowBlobTexture();
        this.spriteTextures = new Map(); // spriteKey:version -> THREE.CanvasTexture

        this.buildLights();
        this.buildCairoStage();
        this.buildSharedFX();

        this.fighters = { 1: this.createAnimeFighterPlane(), 2: this.createAnimeFighterPlane() };
        this.projPool = [];
        this.camPos = new THREE.Vector3(0, 2.55, 11.2);
        this.camLook = new THREE.Vector3(0, 1.85, 0);

        this.enabled = true;
      } catch (err) {
        console.warn("3D WebGL init fallback to 2D:", err);
        this.enabled = false;
      }
    }

    resize(w, h) {
      if (!this.enabled || !w || !h) return;
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
    }

    buildLights() {
      this.ambientLight = new THREE.AmbientLight(0x9a88c8, 0.9);
      this.scene.add(this.ambientLight);

      this.moonLight = new THREE.DirectionalLight(0xe0f2fe, 1.35);
      this.moonLight.position.set(7, 15, 11);
      this.scene.add(this.moonLight);

      this.p1Light = new THREE.PointLight(0xa855f7, 1.2, 9);
      this.p2Light = new THREE.PointLight(0xfacc15, 1.2, 9);
      this.scene.add(this.p1Light, this.p2Light);
    }

    buildCairoStage() {
      this.texLoader = new THREE.TextureLoader();
      this.stageConfigs = {
        cairo: { url: "assets/stages_opt/stage-cairo.jpg", tex: null, fog: 0x130826, bg: 0x130826, ambient: 0x9a88c8, floorTint: 0xffffff, showLamps: true },
        morioh: { url: "assets/stages_opt/stage-morioh.jpg", tex: null, fog: 0x3b1f0f, bg: 0x3b1f0f, ambient: 0xfde68a, floorTint: 0xd6b89c, showLamps: false },
        colosseum: { url: "assets/stages_opt/stage-colosseum.jpg", tex: null, fog: 0x1c0814, bg: 0x1c0814, ambient: 0xfca5a5, floorTint: 0xc2a88d, showLamps: false },
        mansion: { url: "assets/stages_opt/stage-mansion.jpg", tex: null, fog: 0x14061f, bg: 0x14061f, ambient: 0xc4b5fd, floorTint: 0x94a3b8, showLamps: false },
        prison: { url: "assets/stages_opt/stage-prison.jpg", tex: null, fog: 0x0e1d30, bg: 0x0e1d30, ambient: 0x7dd3fc, floorTint: 0x8fa3b8, showLamps: false },
        canaveral: { url: "assets/stages_opt/stage-canaveral.jpg", tex: null, fog: 0x26142e, bg: 0x26142e, ambient: 0xfde68a, floorTint: 0xb8b0c4, showLamps: false },
        dreamworld: { url: "assets/stages_opt/stage-dreamworld.jpg", tex: null, fog: 0x28073d, bg: 0x1a042b, ambient: 0xf0abfc, floorTint: 0x7e22ce, showLamps: false },
      };
      this.activeStageId = null;

      const bgMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.BackSide,
        fog: false,
      });
      this.backdrop = new THREE.Mesh(
        new THREE.CylinderGeometry(36, 36, 26, 44, 1, true, Math.PI * 0.65, Math.PI * 0.7),
        bgMat
      );
      this.backdrop.position.set(0, 8.2, 6);
      this.scene.add(this.backdrop);

      this.floorMat = new THREE.MeshStandardMaterial({
        map: makeWetCobbleTexture(),
        roughness: 0.36,
        metalness: 0.32,
      });
      const deck = new THREE.Mesh(new THREE.BoxGeometry(38, 1.2, 11.5), this.floorMat);
      deck.position.set(0, -0.6, 0);
      this.scene.add(deck);

      this.cairoProps = new THREE.Group();
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0x221b33, roughness: 0.75 });
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(38, 0.72, 0.52), stoneMat);
      parapet.position.set(0, 0.35, -4.8);
      this.cairoProps.add(parapet);

      const lampMetal = new THREE.MeshStandardMaterial({ color: 0x161224, metalness: 0.7, roughness: 0.3 });
      const glowMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
      for (const lx of [-10.5, -3.5, 3.5, 10.5]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.095, 4.6, 8), lampMetal);
        pole.position.set(lx, 2.3, -4.6);
        this.cairoProps.add(pole);
        const lantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), glowMat);
        lantern.position.set(lx, 4.65, -4.6);
        this.cairoProps.add(lantern);
      }
      this.scene.add(this.cairoProps);

      const warmL = new THREE.PointLight(0xf59e0b, 1.5, 14);
      warmL.position.set(-6, 4.2, -3.4);
      const warmR = new THREE.PointLight(0xf59e0b, 1.5, 14);
      warmR.position.set(6, 4.2, -3.4);
      this.scene.add(warmL, warmR);

      // Giant Rotating 3D Celestial Time Stop Clock
      this.clockGroup = new THREE.Group();
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
      this.clockGroup.add(new THREE.Mesh(new THREE.RingGeometry(3.6, 3.9, 48), ringMat));
      this.clockGroup.add(new THREE.Mesh(new THREE.RingGeometry(2.8, 2.92, 48), ringMat));
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.5, 0.08), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
      h1.position.y = 1.05;
      const h2 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
      h2.position.set(0.7, 0, 0);
      this.clockGroup.add(h1, h2);
      this.clockGroup.position.set(0, 4.5, -4.0);
      this.clockGroup.visible = false;
      this.scene.add(this.clockGroup);
    }

    setStage(stageId) {
      if (!this.enabled || !this.stageConfigs) return;
      const key = this.stageConfigs[stageId] ? stageId : "cairo";
      if (this.activeStageId === key && this.stageConfigs[key].tex) return;
      this.activeStageId = key;
      const cfg = this.stageConfigs[key];
      if (!cfg.tex) {
        const tex = this.texLoader.load(cfg.url, (loaded) => {
          loaded.minFilter = THREE.LinearFilter;
          loaded.magFilter = THREE.LinearFilter;
          loaded.generateMipmaps = false;
          loaded.needsUpdate = true;
          if (this.activeStageId === key) {
            this.backdrop.material.map = loaded;
            this.backdrop.material.needsUpdate = true;
          }
        });
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        cfg.tex = tex;
      }
      this.backdrop.material.map = cfg.tex;
      this.backdrop.material.needsUpdate = true;
      this.scene.background.setHex(cfg.bg || cfg.fog);
      this.floorMat.color.setHex(cfg.floorTint);
      this.cairoProps.visible = Boolean(cfg.showLamps);
    }

    buildSharedFX() {
      // 3D Road Roller
      this.rollerGroup = new THREE.Group();
      const rBody = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 1.5, 2.1),
        new THREE.MeshStandardMaterial({ color: 0xeab308, metalness: 0.35, roughness: 0.35 })
      );
      rBody.position.y = 0.72;
      const rCab = new THREE.Mesh(
        new THREE.BoxGeometry(1.7, 1.15, 1.85),
        new THREE.MeshStandardMaterial({ color: 0xca8a04, metalness: 0.3, roughness: 0.4 })
      );
      rCab.position.set(-0.7, 1.85, 0);
      const drumMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 });
      const d1 = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 2.3, 18), drumMat);
      d1.rotation.x = Math.PI * 0.5;
      d1.position.set(-1.4, 0, 0);
      const d2 = d1.clone();
      d2.position.set(1.4, 0, 0);
      this.rollerGroup.add(rBody, rCab, d1, d2);
      this.rollerGroup.visible = false;
      this.scene.add(this.rollerGroup);

      // 3D Requiem / Hamon / Hellfire / Emerald Beam
      this.beamMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.48, 0.48, 1, 14),
        new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.9 })
      );
      this.beamMesh.rotation.z = Math.PI * 0.5;
      this.beamMesh.visible = false;
      this.scene.add(this.beamMesh);

      // 3D Bites The Dust / Hellfire Sphere
      this.bitesMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1, 20, 20),
        new THREE.MeshBasicMaterial({ color: 0xf472b6, transparent: true, opacity: 0.65 })
      );
      this.bitesMesh.visible = false;
      this.scene.add(this.bitesMesh);

      // 3D Stage Hazard Falling Pillar (DIO's Mansion!)
      this.hazardPillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.7, 0.78, 5.2, 12),
        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.75 })
      );
      this.hazardPillar.visible = false;
      this.scene.add(this.hazardPillar);

      // 3D Chariot Phantom Clones
      this.phantomMeshes = [];
      for (let i = 0; i < 3; i++) {
        const pm = new THREE.Mesh(
          new THREE.ConeGeometry(0.45, 2.8, 8),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.82 })
        );
        pm.rotation.z = -Math.PI * 0.5;
        pm.visible = false;
        this.scene.add(pm);
        this.phantomMeshes.push(pm);
      }
    }

    createAnimeFighterPlane() {
      const root = new THREE.Group();

      // Ground contact shadow on the 3D cobblestones
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 1.3),
        new THREE.MeshBasicMaterial({ map: this.shadowTex, transparent: true, depthWrite: false })
      );
      shadow.rotation.x = -Math.PI * 0.5;
      shadow.position.y = 0.02;
      this.scene.add(shadow);

      // Glowing 3D Stand Energy Floor Ring
      const floorRing = new THREE.Mesh(
        new THREE.RingGeometry(0.85, 1.15, 32),
        new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0, side: THREE.DoubleSide })
      );
      floorRing.rotation.x = -Math.PI * 0.5;
      floorRing.position.y = 0.04;
      this.scene.add(floorRing);

      // Glowing Aura Backplate behind fighter when Stand ON or Attacking
      const auraPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 4.5),
        new THREE.MeshBasicMaterial({
          color: 0xa855f7,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      auraPlane.position.set(0, 2.1, -0.22);
      root.add(auraPlane);

      // Main HD Transparent JoJo Anime Fighter Sprite Plane (pivot anchored at feet!)
      const spriteMat = new THREE.MeshBasicMaterial({
        transparent: true,
        alphaTest: 0.06,
        side: THREE.DoubleSide,
      });
      const spriteMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), spriteMat);
      spriteMesh.position.y = 1.75;
      root.add(spriteMesh);

      // DEDICATED REAL ANIME STAND SPIRIT PLANE (Star Platinum, The World, Killer Queen, King Crimson, etc.!)
      const standMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        alphaTest: 0.06,
        side: THREE.DoubleSide,
      });
      const standMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), standMat);
      standMesh.position.set(-1.1, 2.3, -0.18);
      standMesh.visible = false;
      root.add(standMesh);

      // 2 Translucent Anime Afterimage Ghost Trails (for dashes, barrages, teleports, Stand ON!)
      const ghosts = [];
      for (let i = 0; i < 2; i++) {
        const gMat = new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: 0,
          alphaTest: 0.06,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        const gm = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), gMat);
        gm.position.set(0, 1.75, -0.14 - i * 0.12);
        root.add(gm);
        ghosts.push({ mesh: gm, mat: gMat });
      }

      // 3D Energy Shield (Guard / Life Reflector / Epitaph / Armor)
      const shield = new THREE.Mesh(
        new THREE.SphereGeometry(1.65, 18, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.28, wireframe: true })
      );
      shield.position.set(0, 1.8, 0.1);
      shield.visible = false;
      root.add(shield);

      // 3D Variety Attack Energy Beam (Star Finger, Eye Laser, Vine Pull, Hermit Vine, Red Bind)
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 1, 12),
        new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.92 })
      );
      beam.rotation.z = Math.PI * 0.5;
      beam.visible = false;
      root.add(beam);

      // 3D Barrage Energy Fists / Streaks
      const barrageOrbs = [];
      for (let i = 0; i < 6; i++) {
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 10, 10),
          new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.85 })
        );
        orb.visible = false;
        root.add(orb);
        barrageOrbs.push(orb);
      }

      this.scene.add(root);
      return {
        root,
        shadow,
        floorRing,
        auraPlane,
        spriteMesh,
        spriteMat,
        standMesh,
        standMat,
        standTexKey: "",
        ghosts,
        shield,
        beam,
        barrageOrbs,
        texKey: "",
        auraColor: "",
      };
    }

    getSpriteTexture(entry) {
      const cacheKey = `${entry.key}:${entry.version}`;
      if (this.spriteTextures.has(cacheKey)) return this.spriteTextures.get(cacheKey);
      const tex = new THREE.Texture(entry.canvas);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      tex.needsUpdate = true;
      this.spriteTextures.set(cacheKey, tex);
      return tex;
    }

    updateAnimeFighter(fp, f, light, zOffset) {
      const wx = toWorldX(f.x);
      const wy = toWorldY(f.y);
      const t = f.animTime || 0;
      const dir = f.facing >= 0 ? 1 : -1;

      // Ground shadow & Stand floor ring
      const shadowScale = Math.max(0.45, 1 - wy / 6.5);
      fp.shadow.position.set(wx, 0.02, zOffset);
      fp.shadow.scale.set(shadowScale, shadowScale, 1);

      fp.floorRing.position.set(wx, 0.04, zOffset);
      fp.floorRing.material.color.set(f.cfg.standPrimary);
      fp.floorRing.material.opacity = f.standOn ? 0.65 + Math.sin(t * 8) * 0.2 : f.standAlpha > 0.2 ? 0.35 : 0;
      fp.floorRing.rotation.z = t * 1.4;

      // Load real transparent JoJo anime sprite texture (supports Ultimate Lifeform Kars!)
      const isKarsUlt = f.cfg.id === "kars" && (f.karsUltTimer || 0) > 0;
      const spriteEntry = window.JoJoSprites ? window.JoJoSprites.get(f.cfg.id, isKarsUlt) : null;
      if (spriteEntry && spriteEntry.ready) {
        const key = `${spriteEntry.key}:${spriteEntry.version}`;
        if (fp.texKey !== key) {
          const tex = this.getSpriteTexture(spriteEntry);
          fp.spriteMat.map = tex;
          fp.spriteMat.needsUpdate = true;
          for (const g of fp.ghosts) {
            g.mat.map = tex;
            g.mat.needsUpdate = true;
          }
          fp.texKey = key;
        }

        const aspect = spriteEntry.width / Math.max(1, spriteEntry.height);
        const targetH = isKarsUlt ? 4.25 : f.cfg.id === "iggy" ? 2.3 : f.cfg.id === "petshop" ? 2.85 : 3.55;
        const targetW = targetH * aspect;
        const falconHover =
          (f.cfg.id === "petshop" || isKarsUlt) && f.state !== "ko" ? 0.62 + Math.sin(t * 7) * 0.14 : 0;

        // Dynamic Fighting-Game Animation (Breathing, Stride Bounce, Attack Lunge, Recoil, K.O.!)
        let sx = targetW;
        let sy = targetH;
        let tiltZ = 0;
        let lungeX = 0;
        let bobY = Math.sin(t * 5) * 0.04;

        if (f.state === "ko") {
          tiltZ = -dir * 1.42;
          bobY = -1.1;
        } else if (f.state === "hitstun") {
          tiltZ = -dir * 0.26;
          lungeX = -dir * 0.22;
        } else if (f.state === "walk") {
          bobY = Math.abs(Math.sin(t * 15)) * 0.16;
          tiltZ = -dir * 0.1;
        } else if (f.state === "barrage") {
          lungeX = dir * (0.45 + Math.sin(t * 48) * 0.14);
          tiltZ = -dir * 0.16;
          sx *= 1.07;
        } else if (f.state === "attack") {
          const prog = Math.min(1, (f.attackElapsed || 0) / Math.max(0.08, (f.attackDuration || 0.25) * 0.5));
          const lungeAmt = f.attackType === "barge" || f.attackType === "flash_pierce" ? 0.95 : 0.58;
          lungeX = dir * Math.sin(prog * Math.PI) * lungeAmt;
          tiltZ = -dir * 0.18 * Math.sin(prog * Math.PI);
          sx *= 1 + 0.08 * Math.sin(prog * Math.PI);
          sy *= 1 - 0.04 * Math.sin(prog * Math.PI);
        } else if (wy > 0.12) {
          tiltZ = -dir * 0.12;
        } else {
          // Subtle anime fighting stance breathing
          sy *= 1 + Math.sin(t * 4.5) * 0.018;
          sx *= 1 - Math.sin(t * 4.5) * 0.012;
        }

        fp.root.position.set(wx + lungeX, wy + bobY + falconHover, zOffset);
        fp.spriteMesh.scale.set(dir * sx, sy, 1);
        fp.spriteMesh.position.y = sy * 0.5;
        fp.spriteMesh.rotation.z = tiltZ;

        // Flash white on hit, translucent crimson on Diavolo phase, icy blue on Time Stop freeze
        if (f.flashTimer > 0) {
          fp.spriteMat.color.setHex(0xffffff);
          fp.spriteMat.opacity = 1;
        } else if (f.phaseTimer > 0) {
          fp.spriteMat.color.setHex(0xf87171);
          fp.spriteMat.opacity = 0.45;
        } else {
          fp.spriteMat.color.setHex(0xffffff);
          fp.spriteMat.opacity = 1;
        }

        // Translucent Colored Anime Ghost Afterimages (Stand ON / Barrage / Dash / Attacks!)
        const showGhosts = f.standOn || f.state === "barrage" || f.state === "attack" || f.hairRage;
        for (let i = 0; i < fp.ghosts.length; i++) {
          const g = fp.ghosts[i];
          if (showGhosts) {
            g.mesh.visible = true;
            const ghostScale = f.standOn ? 1.12 + i * 0.07 : 1.03;
            g.mesh.scale.set(dir * sx * ghostScale, sy * ghostScale, 1);
            g.mesh.position.set(
              -dir * (0.45 + i * 0.42) + Math.sin(t * 9 + i) * 0.08,
              sy * 0.5 + (f.standOn ? 0.16 : 0),
              -0.16 - i * 0.12
            );
            g.mesh.rotation.z = tiltZ;
            g.mat.color.set(i === 0 ? f.cfg.standPrimary : f.cfg.standSecondary);
            g.mat.opacity = f.standOn ? 0.48 - i * 0.15 : 0.34 - i * 0.12;
          } else {
            g.mesh.visible = false;
          }
        }
      }

      // ===== REAL ILLUSTRATED ANIME STAND SPIRIT FLOATING & SURGING IN 3D! =====
      const isChariotReq = f.cfg.id === "polnareff" && (f.requiemTimer || 0) > 0;
      const isGER = f.cfg.id === "giorno" && (f.gerTimer || 0) > 0;
      const isPucciMIH = f.cfg.id === "pucci" && (f.accelTimer || 0) > 0;
      const isPucciCMoon = f.cfg.id === "pucci" && !isPucciMIH && (f.cmoonTimer || 0) > 0;
      const standForm = isChariotReq ? "requiem" : isGER ? "ger" : isPucciMIH ? "mih" : isPucciCMoon ? "cmoon" : false;
      const standEntry = window.JoJoSprites ? window.JoJoSprites.getStand(f.cfg.id, standForm) : null;
      const standVis = isChariotReq || isGER || isPucciMIH || isPucciCMoon || f.standOn || f.standAlpha > 0.14 || f.state === "barrage" || f.state === "ult";
      if (standEntry && standEntry.ready && standVis) {
        const sKey = `${standEntry.key}:${standEntry.version}`;
        if (fp.standTexKey !== sKey) {
          fp.standMat.map = this.getSpriteTexture(standEntry);
          fp.standMat.needsUpdate = true;
          fp.standTexKey = sKey;
        }
        const sAspect = standEntry.width / Math.max(1, standEntry.height);
        const isUltOrFin = f.state === "ult" || isChariotReq || isGER || isPucciMIH;
        const isAttacking = f.state === "attack" || f.state === "barrage" || isPucciCMoon;
        const baseH = isChariotReq || isGER || isPucciMIH ? 4.65 : isUltOrFin ? 4.4 : isAttacking ? 3.65 : 3.35;
        const baseW = baseH * sAspect;

        const barrageShakeX = f.state === "barrage" ? Math.sin(t * 58) * 0.28 : 0;
        const barrageShakeY = f.state === "barrage" ? Math.cos(t * 50) * 0.14 : 0;
        const standX = isChariotReq ? -dir * 1.25 : isAttacking ? dir * (1.25 + barrageShakeX) : -dir * 1.15;
        const standY = (isChariotReq || isPucciMIH ? 2.55 : isUltOrFin ? 2.65 : 2.35) + Math.sin(t * 6.5) * 0.18 + barrageShakeY;
        const standZ = isAttacking && !isChariotReq ? 0.14 : -0.18;

        fp.standMesh.visible = true;
        fp.standMesh.scale.set(dir * baseW, baseH, 1);
        fp.standMesh.position.set(standX, standY, standZ);
        fp.standMesh.rotation.z = isAttacking && !isChariotReq ? -dir * 0.1 : Math.sin(t * 4) * 0.04;
        fp.standMat.opacity = Math.min(0.96, isChariotReq || isPucciMIH || isPucciCMoon || f.standOn || isAttacking || isUltOrFin ? 0.95 : f.standAlpha);
      } else {
        fp.standMesh.visible = false;
      }

      // Glowing Anime Aura Backplate
      if (fp.auraColor !== f.cfg.standPrimary) {
        fp.auraPlane.material.map = makeAuraFlameTexture(f.cfg.standPrimary);
        fp.auraPlane.material.needsUpdate = true;
        fp.auraColor = f.cfg.standPrimary;
      }
      const auraStrength = f.standOn || f.hairRage ? 0.72 + Math.sin(t * 10) * 0.16 : f.standAlpha > 0.25 ? 0.45 : 0;
      fp.auraPlane.material.opacity = auraStrength;
      fp.auraPlane.scale.set(1 + Math.sin(t * 8) * 0.06, 1 + Math.cos(t * 7) * 0.08, 1);

      // 3D Energy Shield (Guard / Life Reflector / Epitaph / Armor)
      if (f.counterTimer > 0) {
        fp.shield.visible = true;
        fp.shield.material.color.setHex(0x4ade80);
        fp.shield.rotation.y += 0.09;
      } else if (f.epitaphTimer > 0) {
        fp.shield.visible = true;
        fp.shield.material.color.setHex(0xef4444);
        fp.shield.rotation.y += 0.11;
      } else if (f.armorTimer > 0) {
        fp.shield.visible = true;
        fp.shield.material.color.setHex(0xa855f7);
        fp.shield.rotation.y += 0.14;
      } else if (f.blocking) {
        fp.shield.visible = true;
        fp.shield.material.color.setHex(0x38bdf8);
        fp.shield.rotation.y += 0.04;
      } else {
        fp.shield.visible = false;
      }

      // 3D Variety Attack Energy Beam (Star Finger, Eye Laser, Vine Pull, Hermit Vine, Red Bind)
      if (f.beamFx) {
        const len = (f.beamFx.reach || 250) * SCALE;
        fp.beam.visible = true;
        fp.beam.scale.set(1, len, 1);
        fp.beam.position.set(dir * (len * 0.5 + 0.55), f.beamFx.kind === "eyelaser" ? 2.8 : 2.15, 0.1);
        const col =
          f.beamFx.kind === "eyelaser" || f.beamFx.kind === "redbind"
            ? 0xf97316
            : f.beamFx.kind === "vine"
            ? 0x4ade80
            : f.beamFx.kind === "string"
            ? 0x22d3ee
            : f.beamFx.kind === "hermit"
            ? 0xa855f7
            : 0xc084fc;
        fp.beam.material.color.setHex(col);
      } else {
        fp.beam.visible = false;
      }

      // 3D Barrage Energy Orbs / Fists
      for (let i = 0; i < fp.barrageOrbs.length; i++) {
        const orb = fp.barrageOrbs[i];
        orb.visible = f.state === "barrage";
        if (orb.visible) {
          const reach = 1.0 + ((i * 0.52 + t * 14) % 2.8);
          orb.position.set(dir * reach, 1.5 + ((i * 0.45) % 1.4), 0.15);
          orb.material.color.set(i % 2 === 0 ? f.cfg.standPrimary : f.cfg.standSecondary);
        }
      }

      // Dynamic 3D PointLight illuminating the stone floor under the fighter!
      light.position.set(wx, wy + 2.2, 1.5);
      light.color.set(f.cfg.standPrimary);
      light.intensity = f.standOn || f.state === "barrage" ? 2.5 : f.hairRage ? 2.1 : 0.7;
    }

    syncProjectiles(list) {
      while (this.projPool.length < list.length) {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(0.32, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0xfacc15 })
        );
        m.visible = false;
        this.scene.add(m);
        this.projPool.push(m);
      }

      for (let i = 0; i < this.projPool.length; i++) {
        const m = this.projPool[i];
        if (i >= list.length) {
          m.visible = false;
          continue;
        }
        const p = list[i];
        m.visible = true;
        m.position.set(toWorldX(p.x), toWorldY(p.y), 0.12);
        m.material.color.set(p.color || "#facc15");

        if (p.kind === "rockpillar") {
          m.scale.set(2.5, 6.6, 2.2);
          m.position.y = 1.7;
          m.material.color.setHex(0x64748b);
        } else if (p.kind === "sha") {
          m.scale.set(1.8, 1.0, 1.5);
          m.material.color.setHex(0x4ade80);
        } else if (p.kind === "knife" || p.kind === "rapier_shot") {
          m.scale.set(p.kind === "rapier_shot" ? 4.2 : 2.1, 0.32, 0.32);
          m.material.color.setHex(p.kind === "rapier_shot" ? 0x38bdf8 : 0xf8fafc);
        } else if (p.kind === "emerald") {
          m.scale.set(2.4, 0.55, 0.55);
          m.material.color.setHex(0x22c55e);
        } else if (p.kind === "webmine") {
          const pulse = 1 + Math.sin(performance.now() * 0.02) * 0.25;
          m.scale.set(1.4 * pulse, 1.4 * pulse, 1.4 * pulse);
          m.material.color.setHex(0x4ade80);
        } else if (p.kind === "fireball") {
          const pulse = 1 + Math.sin(performance.now() * 0.03) * 0.2;
          m.scale.set(2.4 * pulse, 2.0 * pulse, 2.0 * pulse);
          m.material.color.setHex(0xf97316);
        } else if (p.kind === "bubble") {
          m.scale.set(2.1, 2.1, 2.1);
          m.material.color.setHex(0xf472b6);
        } else if (p.kind === "homing_bullet") {
          m.scale.set(2.2, 0.45, 0.45);
          m.material.color.setHex(0xfacc15);
        } else if (p.kind === "missile") {
          m.scale.set(2.6, 0.7, 0.7);
          m.material.color.setHex(0xf97316);
        } else if (p.kind === "tracer") {
          m.scale.set(2.0, 0.3, 0.3);
          m.material.color.setHex(0x4ade80);
        } else if (p.kind === "inkpage") {
          m.scale.set(1.6, 1.9, 0.25);
          m.rotation.z += 0.25;
          m.material.color.setHex(0xfef08a);
        } else if (p.kind === "rubber") {
          m.scale.set(2.0, 1.4, 1.4);
          m.material.color.setHex(0xf472b6);
        } else if (p.kind === "icicle") {
          m.scale.set(2.8, 0.52, 0.52);
          m.material.color.setHex(0x38bdf8);
        } else if (p.kind === "outlet") {
          const pulse = 1 + Math.sin(performance.now() * 0.025) * 0.25;
          m.scale.set(1.5 * pulse, 1.1 * pulse, 0.9);
          m.material.color.setHex(0xec4899);
        } else if (p.kind === "scrap") {
          m.scale.set(1.5, 0.8, 0.8);
          m.rotation.z += 0.4;
          m.material.color.setHex(0x94a3b8);
        } else if (p.kind === "lovers") {
          m.scale.set(1.2, 1.2, 1.2);
          m.material.color.setHex(0xf472b6);
        } else if (p.kind === "solar") {
          m.scale.set(4.4, 0.42, 0.42);
          m.material.color.setHex(0xfef08a);
        } else if (p.kind === "disc") {
          m.scale.set(1.6, 1.6, 0.3);
          m.rotation.z += 0.4;
          m.material.color.setHex(0xf8fafc);
        } else if (p.kind === "acidmist") {
          const pulse = 1 + Math.sin(performance.now() * 0.02) * 0.25;
          m.scale.set(2.3 * pulse, 1.8 * pulse, 1.8 * pulse);
          m.material.color.setHex(0xc084fc);
        } else if (p.kind === "bombcoin") {
          const pulse = 1 + Math.sin(performance.now() * 0.025) * 0.3;
          m.scale.set(1.3 * pulse, 1.3 * pulse, 0.5);
          m.rotation.y += 0.18;
          m.material.color.setHex(0xfacc15);
        } else if (p.kind === "clacker") {
          m.scale.set(1.7, 0.75, 1.7);
          m.rotation.z += 0.35;
        } else if (p.kind === "diamond") {
          m.scale.set(2.1, 2.1, 2.1);
        } else {
          m.scale.set(1.0, 1.0, 1.0);
        }
      }
    }

    render(match) {
      if (!this.enabled || !match || !match.p1 || !match.p2) return;

      this.updateAnimeFighter(this.fighters[1], match.p1, this.p1Light, 0.06);
      this.updateAnimeFighter(this.fighters[2], match.p2, this.p2Light, -0.06);

      const dreamActive = Boolean(match.dreamDomain && match.dreamDomain.timer > 0);
      const effectiveStage = dreamActive ? "dreamworld" : match.stageId;
      if (effectiveStage) this.setStage(effectiveStage);
      // Preload Dream World texture silently if Death 13 is in the match so swap is instant!
      if (
        !this.stageConfigs.dreamworld.tex &&
        (match.p1.cfg.id === "death13" || match.p2.cfg.id === "death13")
      ) {
        const dt = this.texLoader.load(this.stageConfigs.dreamworld.url);
        dt.colorSpace = THREE.SRGBColorSpace;
        dt.minFilter = THREE.LinearFilter;
        dt.magFilter = THREE.LinearFilter;
        dt.generateMipmaps = false;
        this.stageConfigs.dreamworld.tex = dt;
      }
      const stCfg = this.stageConfigs?.[this.activeStageId] || { fog: 0x130826, ambient: 0x9a88c8 };

      const isTS = match.timeStopTimer > 0;
      const isSkip = (match.timeSkipTimer || 0) > 0;
      this.clockGroup.visible = isTS && !isSkip;
      if (isSkip) {
        // King Crimson: the erased interval floods deep crimson (never Time Stop grey)
        this.scene.fog.color.setHex(0x2a0208);
        this.ambientLight.color.setHex(0xff6b6b);
      } else if (isTS) {
        this.clockGroup.rotation.z += 0.008;
        this.scene.fog.color.setHex(0x232323);
        this.ambientLight.color.setHex(0x9a9a9a);
      } else if ((match.sunFlare || 0) > 0) {
        // Arabia Fats THE SUN Blazing Solar Desert Overheat!
        this.scene.fog.color.setHex(0x451a03);
        this.ambientLight.color.setHex(0xfde047);
      } else if ((match.heavenAccel || 0) > 0) {
        // Pucci Made in Heaven Blazing Golden Time Acceleration!
        this.scene.fog.color.setHex(0x3b2c0a);
        this.ambientLight.color.setHex(0xfef08a);
        this.clockGroup.visible = true;
        this.clockGroup.rotation.z -= 0.22; // Clock spins wildly fast!
      } else if ((match.requiemEclipse || 0) > 0) {
        // Chariot Requiem eerie dark violet-gold Shadow Eclipse!
        this.scene.fog.color.setHex(0x0b021a);
        this.ambientLight.color.setHex(0xc084fc);
      } else if (match.phase === "finisher") {
        this.scene.fog.color.setHex(0x160324);
        this.ambientLight.color.setHex(0xec4899);
      } else {
        this.scene.fog.color.setHex(stCfg.fog);
        this.ambientLight.color.setHex(stCfg.ambient);
      }

      if (match.roadRoller) {
        this.rollerGroup.visible = true;
        this.rollerGroup.position.set(toWorldX(match.roadRoller.x), toWorldY(match.roadRoller.y), 0.1);
      } else {
        this.rollerGroup.visible = false;
      }

      if (match.requiemBeam) {
        const rb = match.requiemBeam;
        const x1 = toWorldX(rb.x);
        const x2 = toWorldX(rb.targetX);
        const dist = Math.max(0.5, Math.abs(x2 - x1));
        this.beamMesh.visible = true;
        this.beamMesh.scale.set(1, dist, 1);
        this.beamMesh.position.set((x1 + x2) * 0.5, 2.0, 0.15);
        this.beamMesh.material.color.set(rb.color || "#facc15");
      } else {
        this.beamMesh.visible = false;
      }

      if (match.bitesBlast) {
        const bb = match.bitesBlast;
        this.bitesMesh.visible = true;
        this.bitesMesh.position.set(toWorldX(bb.x), toWorldY(bb.y), 0.1);
        const r = Math.max(0.3, bb.radius * SCALE);
        this.bitesMesh.scale.set(r, r, r);
        this.bitesMesh.material.color.set(bb.color || "#f472b6");
      } else {
        this.bitesMesh.visible = false;
      }

      const cps = match.chariotPhantoms || [];
      for (let i = 0; i < this.phantomMeshes.length; i++) {
        const pm = this.phantomMeshes[i];
        const cp = cps[i];
        if (cp && cp.delay <= 0) {
          pm.visible = true;
          pm.position.set(toWorldX(cp.x), 2.0, (i - 1) * 0.45);
          pm.rotation.z = cp.dir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        } else {
          pm.visible = false;
        }
      }

      if (match.hazard && match.hazard.kind === "pillar" && match.hazard.phase === "drop") {
        this.hazardPillar.visible = true;
        this.hazardPillar.position.set(toWorldX(match.hazard.x), toWorldY(match.hazard.y) + 2.2, 0.1);
      } else {
        this.hazardPillar.visible = false;
      }

      this.syncProjectiles(match.projectiles || []);

      // Smooth Cinematic 3D Camera (keeps anime sprite planes crisp & angled cleanly!)
      const p1x = toWorldX(match.p1.x);
      const p2x = toWorldX(match.p2.x);
      const midX = (p1x + p2x) * 0.5;
      const span = Math.abs(p1x - p2x);

      let targetCamX = midX;
      let targetCamY = 2.45;
      let targetCamZ = Math.max(8.4, Math.min(13.8, 6.4 + span * 0.72));
      let lookX = midX;
      let lookY = 1.85;

      if (match.phase === "finisher" && match.finisher) {
        const loser = match.finisher.winnerSide === 1 ? match.p2 : match.p1;
        const lx = toWorldX(loser.x);
        const sway = Math.sin(match.finisher.elapsed * 1.4) * 2.1;
        targetCamX = lx + sway;
        targetCamY = 2.15;
        targetCamZ = 6.2;
        lookX = lx;
        lookY = 1.85;
      }

      this.camPos.x += (targetCamX - this.camPos.x) * 0.12;
      this.camPos.y += (targetCamY - this.camPos.y) * 0.12;
      this.camPos.z += (targetCamZ - this.camPos.z) * 0.12;
      this.camLook.x += (lookX - this.camLook.x) * 0.14;
      this.camLook.y += (lookY - this.camLook.y) * 0.14;

      const shake = (match.shake || 0) * 0.018;
      this.camera.position.set(
        this.camPos.x + (Math.random() - 0.5) * shake,
        this.camPos.y + (Math.random() - 0.5) * shake,
        this.camPos.z
      );
      this.camera.lookAt(this.camLook);

      this.renderer.render(this.scene, this.camera);
    }
  }

  window.JoJo3DRenderer = JoJo3DRenderer;
})();
