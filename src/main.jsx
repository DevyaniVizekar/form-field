import React, { Suspense, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Html, OrbitControls, useGLTF } from "@react-three/drei";
import { Download, RotateCcw, Move3D, Sparkles, ArrowUpRight, Check } from "lucide-react";
import "./style.css";

const MODEL_URL = "/models/ivory-boucle-armchair.glb";

function Model({ autoRotate }) {
  const group = useRef(null);
  const { scene } = useGLTF(MODEL_URL);
  useFrame((_, delta) => {
    if (group.current && autoRotate) group.current.rotation.y += delta * 0.18;
  });
  return <group ref={group}>
    <primitive object={scene} />
  </group>;
}

function SceneContent({ autoRotate, resetKey }) {
  const controls = useRef(null);
  useEffect(() => {
    if (controls.current) controls.current.reset();
  }, [resetKey]);
  return <>
    <ambientLight intensity={0.85} />
    <directionalLight position={[3.5, 5, 4]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} />
    <Suspense fallback={<Html center><div className="loading-pill">Loading 3D model…</div></Html>}>
      <Model autoRotate={autoRotate} />
      <Environment preset="studio" />
      <ContactShadows position={[0, 0.008, 0]} opacity={0.25} scale={3.5} blur={2.5} far={2} />
    </Suspense>
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      minDistance={1.65}
      maxDistance={4.8}
      minPolarAngle={0.35}
      maxPolarAngle={Math.PI / 2.02}
      target={[0, 0.58, 0]}
      enableDamping
      dampingFactor={0.07}
    />
  </>;
}

function App() {
  const [autoRotate, setAutoRotate] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [downloaded, setDownloaded] = useState(false);
  const [modelReady, setModelReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setModelReady(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  const downloadModel = () => {
    const link = document.createElement("a");
    link.href = MODEL_URL;
    link.download = "ivory-boucle-armchair.glb";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDownloaded(true);
  };

  return <main className="page">
    <header className="header">
      <a className="brand" href="#" aria-label="Form and Field home">
        <span className="brand-mark">F.</span>
        <span>FORM <i>&</i> FIELD</span>
      </a>
      <div className="header-center"><span className="status-dot" /> 3D OBJECT STUDY <span className="slash">/</span> 001</div>
      <a className="header-link" href="#details">THE OBJECT <ArrowUpRight size={13}/></a>
    </header>

    <section className="hero">
      <div className="intro">
        <div className="eyebrow"><span /> OBJECT NO. 001 <b>·</b> LIVING COLLECTION</div>
        <h1>Soft form.<br/><em>Quiet comfort.</em></h1>
        <p className="lead">A sculptural study in inviting proportions and tactile texture. Meet the Ivory Bouclé Armchair, designed to be explored from every angle.</p>

        <div className="specs">
          <div><small>MATERIAL</small><strong>Ivory bouclé</strong></div>
          <div><small>SILHOUETTE</small><strong>Soft / sculptural</strong></div>
          <div><small>ASSET FORMAT</small><strong>GLB · Binary glTF</strong></div>
        </div>

        <div className="actions">
          <button className="download" onClick={downloadModel}>
            <Download size={17}/><span>Download 3D model</span><small>.GLB</small>
          </button>
          <span className="download-caption">{downloaded ? <><Check size={13}/> Download started</> : "Optimised web-ready asset"}</span>
        </div>
        <p className="note">The downloaded file contains the 3D chair geometry and material data.</p>
      </div>

      <div className="viewer">
        <div className="viewer-header">
          <div><small>INTERACTIVE VIEWER</small><strong>Ivory Bouclé Armchair</strong></div>
          <span>01 <i>/</i> 01</span>
        </div>
        <div className="canvas-wrap">
          <Canvas
            shadows
            camera={{ position: [2.55, 1.55, 2.7], fov: 37 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          >
            <color attach="background" args={["#efede6"]}/>
            <SceneContent autoRotate={autoRotate} resetKey={resetKey}/>
          </Canvas>
          <div className="canvas-tools">
            <button className={autoRotate ? "tool selected" : "tool"} onClick={() => setAutoRotate(v => !v)} aria-label="Toggle automatic rotation" title="Toggle automatic rotation"><RotateCcw size={16}/></button>
            <button className="tool" onClick={() => setResetKey(v => v + 1)} aria-label="Reset view" title="Reset view"><Sparkles size={16}/></button>
          </div>
          <div className="drag-hint"><Move3D size={14}/> DRAG TO ROTATE <b>·</b> SCROLL TO ZOOM</div>
          <div className="live-label"><span className="status-dot"/> LIVE 3D MODEL</div>
          {!modelReady && <div className="loading-overlay">Preparing the model…</div>}
        </div>
        <div className="viewer-footer"><span>FRONT / THREE-QUARTER VIEW</span><span>360° INTERACTIVE <b>↗</b></span></div>
      </div>
    </section>

    <section className="details" id="details">
      <div><div className="eyebrow">DESIGN NOTES / 01</div><h2>Made to be<br/><em>looked closer at.</em></h2></div>
      <div className="detail-text">
        <p>The generous seat, softly wrapped arms and layered back cushions create a relaxed, welcoming silhouette. Warm ivory upholstery keeps the form calm, while low dark feet add a subtle grounding detail.</p>
        <div className="rule"/>
        <div className="facts">
          <div><span>01</span> Soft sculptural silhouette</div>
          <div><span>02</span> Textured ivory upholstery</div>
          <div><span>03</span> Low-profile dark feet</div>
        </div>
      </div>
    </section>

    <section className="references">
      <div className="reference-heading">
        <div><div className="eyebrow">REFERENCE STUDY</div><h2>Six views. <em>One object.</em></h2></div>
        <p>Supplied visual references used to guide the 3D study.</p>
      </div>
      <div className="reference-grid">
        {[1,2,3,4,5,6].map(n => <figure key={n}>
          <img src={`/references/view-${n}.jpg`} loading="lazy" alt={`Armchair reference angle ${n}`}/>
          <figcaption><span>VIEW 0{n}</span><span>REFERENCE</span></figcaption>
        </figure>)}
      </div>
    </section>

    <footer className="footer">
      <a className="brand" href="#"><span className="brand-mark">F.</span><span>FORM <i>&</i> FIELD</span></a>
      <span>3D PRODUCT PRESENTATION <b>·</b> CHAIR</span>
      <span>REACT / THREE.JS</span>
    </footer>
  </main>;
}

useGLTF.preload(MODEL_URL);
createRoot(document.getElementById("root")).render(<React.StrictMode><App/></React.StrictMode>);
