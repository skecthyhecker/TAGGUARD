// =========================================================================
// 1. GSAP ANIMATIONS & SCROLL COUNTERS
// =========================================================================
gsap.registerPlugin(ScrollTrigger);
gsap.from(".g", { y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out" });
gsap.from(".stage", { scale: 0.85, opacity: 0, duration: 1.2, delay: 0.3, ease: "back.out(1.4)" });

gsap.utils.toArray(".chip").forEach((c, i) => {
  gsap.to(c, {
    y: i % 2 ? 14 : -14,
    x: i % 2 ? -8 : 8,
    duration: 2.5 + i,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
});

gsap.to(".b1", { x: 200, y: 150, duration: 12, repeat: -1, yoyo: true, ease: "sine.inOut" });
gsap.to(".b2", { x: -200, y: -120, duration: 14, repeat: -1, yoyo: true, ease: "sine.inOut" });

gsap.utils.toArray(".r").forEach((e) => {
  gsap.from(e, {
    y: 60,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: { trigger: e, start: "top 88%" }
  });
});

document.querySelectorAll(".cnt").forEach((el) => {
  const n = +el.dataset.n;
  const o = { v: 0 };
  ScrollTrigger.create({
    trigger: el,
    start: "top 90%",
    once: true,
    onEnter: () => {
      gsap.to(o, {
        v: n,
        duration: 2,
        ease: "power2.out",
        onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("en-IN"))
      });
    }
  });
});

// =========================================================================
// 2. TAGGUARD CHATBOT
// =========================================================================
const w = document.getElementById("cbw");
const m = document.getElementById("cbm");
const inp = document.getElementById("cbi");

const KB = [
  [/price|cost|₹|mrp|pack/, "Student Pack is ₹249 and the Commuter & Traveler Pro Pack is ₹499. The optional Pro plan is ₹99/year."],
  [/privacy|number|safe|mask/, "Your phone number is never shown. Finders share a GPS pin on WhatsApp or use masked calling."],
  [/battery|charge/, "No batteries! Passive NFC and laser-etched QR work for years."],
  [/app|download/, "No app needed for owners or finders — everything opens in the browser."],
  [/how|work|scan|tap/, "Activate once with your 6-digit PIN, then a finder taps or scans, shares a live GPS pin, and you connect privately."],
  [/airtag|jiotag|tracker|compet/, "AirTags cost ₹1,000–₹3,500 and need batteries. We’re about a tenth of the price and stick flat."],
  [/team|who|founder/, "We’re a team of four students from AFGJI (no single founder): Ayush Jha, Dharwik Singh, Ansh Kumar and Adwita."],
  [/market|tam|sam/, "We target India’s 350M+ urban commuters and students. Year 1–2 goal: 325,000+ packs."],
  [/product|sticker|keychain|luggage/, "We make Anti-Metal Smart Stickers, Epoxy NFC Keychains and Silicone Luggage Tags. Try toggling the 3D models in the hero!"],
  [/ask|invest|shark/, "Our Shark Tank AFGJI ask is at the bottom of the page — scroll to “The Ask”."],
  [/hi|hello|hey/, "Hi! Ask me about pricing, privacy, how it works, our 3D models or our team."]
];

function add(t, c) {
  const d = document.createElement("div");
  d.className = "m " + c;
  d.textContent = t;
  m.appendChild(d);
  m.scrollTop = m.scrollHeight;
}

function send() {
  const q = inp.value.trim();
  if (!q) return;
  add(q, "u");
  inp.value = "";
  const l = q.toLowerCase();
  const h = KB.find((k) => k[0].test(l));
  setTimeout(() => {
    add(h ? h[1] : "I can help with pricing, privacy, products, market or the team. Try one of those!", "b");
  }, 400);
}

add("Hi! I’m the TagGuard assistant for Shark Tank AFGJI. Ask me anything simple.", "b");
document.getElementById("cbt").onclick = () => w.classList.toggle("on");
document.getElementById("cbs").onclick = send;
inp.addEventListener("keydown", (e) => {
  if (e.key === "Enter") send();
});

// =========================================================================
// 3. INTERACTIVE 3D STUDIO (KEYCHAIN + SILICONE LUGGAGE TAG)
// =========================================================================
(function () {
  const container = document.getElementById("hero-3d-container");
  if (!container || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(2.2, 1.0, 5.4);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  container.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.6;
  controls.enablePan = false;
  controls.minDistance = 2.8;
  controls.maxDistance = 9;

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);
  const rimLight = new THREE.DirectionalLight(0x35f0a0, 0.9);
  rimLight.position.set(-4, 2, -4);
  scene.add(rimLight);

  function createQRCanvas(titleText, subText, accentColor) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0b162c";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 464, 464);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 36px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(titleText, 256, 86);

    // Stylized QR Grid
    ctx.fillStyle = "#f1f5f9";
    for (let r = 0; r < 11; r++) {
      for (let col = 0; col < 11; col++) {
        if ((r < 3 && col < 3) || (r < 3 && col > 7) || (r > 7 && col < 3) || (r * col + r + col) % 3 === 0) {
          ctx.fillRect(146 + col * 20, 126 + r * 20, 15, 15);
        }
      }
    }

    ctx.fillStyle = accentColor;
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(subText, 256, 415);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // --- Model 1: Epoxy NFC Keychain ---
  const keychainGroup = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, metalness: 0.9, roughness: 0.25 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.08, 20, 64), metalMat);
  keychainGroup.add(rim);

  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(1.02, 1.02, 0.14, 64),
    new THREE.MeshStandardMaterial({ color: 0x0b162c, roughness: 0.4 })
  );
  core.rotation.x = Math.PI / 2;
  keychainGroup.add(core);

  const frontDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.98, 64),
    new THREE.MeshStandardMaterial({ map: createQRCanvas("TagGuard", "NFC + QR KEYCHAIN", "#35f0a0") })
  );
  frontDisc.position.z = 0.08;
  keychainGroup.add(frontDisc);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 16, 48), metalMat);
  ring.position.set(0, 1.38, 0);
  keychainGroup.add(ring);

  scene.add(keychainGroup);

  // --- Model 2: Rugged Silicone Luggage Tag ---
  const luggageGroup = new THREE.Group();
  luggageGroup.visible = false;

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 2.3, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x14171f, roughness: 0.78 })
  );
  luggageGroup.add(body);

  const frontTag = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 2.1),
    new THREE.MeshStandardMaterial({ map: createQRCanvas("TagGuard", "SILICONE LUGGAGE TAG", "#14b8a6") })
  );
  frontTag.position.z = 0.085;
  luggageGroup.add(frontTag);

  const backTag = frontTag.clone();
  backTag.rotation.y = Math.PI;
  backTag.position.z = -0.085;
  luggageGroup.add(backTag);

  const cable = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.03, 14, 48, Math.PI), metalMat);
  cable.position.set(0, 1.15, 0);
  luggageGroup.add(cable);

  scene.add(luggageGroup);

  // Toggle buttons
  const btnK = document.getElementById("toggle-keychain");
  const btnL = document.getElementById("toggle-luggage");
  btnK.onclick = () => {
    keychainGroup.visible = true;
    luggageGroup.visible = false;
    btnK.classList.add("active");
    btnL.classList.remove("active");
  };
  btnL.onclick = () => {
    keychainGroup.visible = false;
    luggageGroup.visible = true;
    btnL.classList.add("active");
    btnK.classList.remove("active");
  };

  window.addEventListener("resize", () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    const t = performance.now() * 0.0015;
    keychainGroup.position.y = Math.sin(t) * 0.08;
    luggageGroup.position.y = Math.sin(t) * 0.08;
    controls.update();
    renderer.render(scene, camera);
  }
  animate();
})();
