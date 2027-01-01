import { STUDIO, tracks, catalogEntry, type Track } from "./studio";

// Contact details and the course catalog live in ./studio so the site shell
// (nav, footer, layout) can use them without loading all of the content below.
export { STUDIO, tracks, type Track };

// Course Banner Assets
import imgVfx from "@/assets/courses/vfx-visual-effects.webp";
import imgAnimation from "@/assets/courses/animation-masterclass.webp";
import imgGameDev from "@/assets/courses/game-design-development.webp";
import imgModeling3d from "@/assets/courses/3d-modeling-design.webp";
import imgUnreal from "@/assets/courses/unreal-engine-realtime.webp";
import imgUiUx from "@/assets/courses/ui-ux-product-design.webp";
import imgGraphicDesign from "@/assets/courses/graphic-design-visual-comm.webp";
import imgVideoEditing from "@/assets/courses/video-editing-post-production.webp";
import imgMotionGraphics from "@/assets/courses/motion-graphics-design.webp";
import imgCinematography from "@/assets/courses/cinematography-filmmaking.webp";
import imgPhotography from "@/assets/courses/photography-masterclass.webp";
import imgJewelleryCad from "@/assets/courses/jewellery-cad-design.webp";
import imgDigitalMarketing from "@/assets/courses/digital-marketing.webp";
import imgMultimedia from "@/assets/courses/multimedia-digital-media.webp";
import imgArVr from "@/assets/courses/ar-vr-immersive-design.webp";
import imgArchViz from "@/assets/courses/architecture-visualization.webp";
import imgFashion from "@/assets/courses/fashion-design.webp";
import imgIndustrialDesign from "@/assets/courses/product-industrial-design.webp";

// Portfolio Assets - Dedicated Course-Related Visuals
import portAnimation from "@/assets/portfolio/port-animation.webp";
import portVfx from "@/assets/portfolio/port-vfx.webp";
import portGameDev from "@/assets/portfolio/port-gamedev.webp";
import portModeling3d from "@/assets/portfolio/port-modeling3d.webp";
import portUnreal from "@/assets/portfolio/port-unreal.webp";
import portUiUx from "@/assets/portfolio/port-uiux.webp";
import portGraphic from "@/assets/portfolio/port-graphic.webp";
import portVideo from "@/assets/portfolio/port-video.webp";
import portMotion from "@/assets/portfolio/port-motion.webp";
import portCinematography from "@/assets/portfolio/port-cinematography.webp";
import portPhotography from "@/assets/portfolio/port-photography.webp";
import portJewellery from "@/assets/portfolio/port-jewellery.webp";
import portMarketing from "@/assets/portfolio/port-marketing.webp";
import portMultimedia from "@/assets/portfolio/port-multimedia.webp";
import portArVr from "@/assets/portfolio/port-arvr.webp";
import portArchViz from "@/assets/portfolio/port-archviz.webp";
import portFashion from "@/assets/portfolio/port-fashion.webp";
import portProduct from "@/assets/portfolio/port-product.webp";

// Dedicated Student Project Images (Per-project Authentic Visuals)
import projAnimHeavyBox from "@/assets/portfolio/projects/proj-anim-heavy-box.webp";
import projAnimRunningDog from "@/assets/portfolio/projects/proj-anim-running-dog.webp";
import projAnimComicActing from "@/assets/portfolio/projects/proj-anim-comic-acting.webp";

import projVfxRooftopCollapse from "@/assets/portfolio/projects/proj-vfx-rooftop-collapse.webp";
import projVfxEnergyShield from "@/assets/portfolio/projects/proj-vfx-energy-shield.webp";
import projVfxAncientTemple from "@/assets/portfolio/projects/proj-vfx-ancient-temple.webp";

import projGameStealthSecurity from "@/assets/portfolio/projects/proj-game-stealth-security.webp";
import projGameDungeonBoss from "@/assets/portfolio/projects/proj-game-dungeon-boss.webp";
import projGameTropicalIsland from "@/assets/portfolio/projects/proj-game-tropical-island.webp";

import projModelCombatDrone from "@/assets/portfolio/projects/proj-model-combat-drone.webp";
import projModelRustyGenerator from "@/assets/portfolio/projects/proj-model-rusty-generator.webp";
import projModelMythicalBeast from "@/assets/portfolio/projects/proj-model-mythical-beast.webp";

import projUnrealNeonAlley from "@/assets/portfolio/projects/proj-unreal-neon-alley.webp";
import projUnrealLuxuryApt from "@/assets/portfolio/projects/proj-unreal-luxury-apt.webp";
import projUnrealAlienForest from "@/assets/portfolio/projects/proj-unreal-alien-forest.webp";

import projUiuxEasypay from "@/assets/portfolio/projects/proj-uiux-easypay.webp";
import projUiuxPulseHealth from "@/assets/portfolio/projects/proj-uiux-pulse-health.webp";
import projUiuxTravelbuddy from "@/assets/portfolio/projects/proj-uiux-travelbuddy.webp";

import projGraphicAuroraBrand from "@/assets/portfolio/projects/proj-graphic-aurora-brand.webp";
import projGraphicBloomSkincare from "@/assets/portfolio/projects/proj-graphic-bloom-skincare.webp";
import projGraphicMetroSigns from "@/assets/portfolio/projects/proj-graphic-metro-signs.webp";

import projVideoSportsRunner from "@/assets/portfolio/projects/proj-video-sports-runner.webp";
import projVideoMountainNature from "@/assets/portfolio/projects/proj-video-mountain-nature.webp";
import projVideoTechReview from "@/assets/portfolio/projects/proj-video-tech-review.webp";

import projMotionOrbitTitles from "@/assets/portfolio/projects/proj-motion-orbit-titles.webp";
import projMotionFinsmartExpl from "@/assets/portfolio/projects/proj-motion-finsmart-expl.webp";
import projMotionCyberShow from "@/assets/portfolio/projects/proj-motion-cyber-show.webp";

import projCinemaGoldenSunset from "@/assets/portfolio/projects/proj-cinema-golden-sunset.webp";
import projCinemaFashionFilm from "@/assets/portfolio/projects/proj-cinema-fashion-film.webp";
import projCinemaNightWalk from "@/assets/portfolio/projects/proj-cinema-night-walk.webp";

import projPhotoPerfumeBottle from "@/assets/portfolio/projects/proj-photo-perfume-bottle.webp";
import projPhotoHeritagePortrait from "@/assets/portfolio/projects/proj-photo-heritage-portrait.webp";
import projPhotoWaterSplash from "@/assets/portfolio/projects/proj-photo-water-splash.webp";

import projJewelGoldBridal from "@/assets/portfolio/projects/proj-jewel-gold-bridal.webp";
import projJewelSolitaireRing from "@/assets/portfolio/projects/proj-jewel-solitaire-ring.webp";
import projJewelRoyalChoker from "@/assets/portfolio/projects/proj-jewel-royal-choker.webp";

import projMktgSkincareAds from "@/assets/portfolio/projects/proj-mktg-skincare-ads.webp";
import projMktgSeoRankings from "@/assets/portfolio/projects/proj-mktg-seo-rankings.webp";
import projMktgProductLaunch from "@/assets/portfolio/projects/proj-mktg-product-launch.webp";

import projMultiMuseumGuide from "@/assets/portfolio/projects/proj-multi-museum-guide.webp";
import projMultiFestSocial from "@/assets/portfolio/projects/proj-multi-fest-social.webp";

import projArchOfficeAtrium from "@/assets/portfolio/projects/proj-arch-office-atrium.webp";
import projArchBrickLoft from "@/assets/portfolio/projects/proj-arch-brick-loft.webp";

import projFashionStreetwear from "@/assets/portfolio/projects/proj-fashion-streetwear.webp";
import projFashionEveningGown from "@/assets/portfolio/projects/proj-fashion-evening-gown.webp";

import projProdGamingMouse from "@/assets/portfolio/projects/proj-prod-gaming-mouse.webp";
import projProdSmartKettle from "@/assets/portfolio/projects/proj-prod-smart-kettle.webp";
import projProdBikeHelmet from "@/assets/portfolio/projects/proj-prod-bike-helmet.webp";

import projArvrMachineRepair from "@/assets/portfolio/projects/proj-arvr-machine-repair.webp";
import projArvrOceanRealm from "@/assets/portfolio/projects/proj-arvr-ocean-realm.webp";

const STANDARD_CERTIFICATION = "Course Completion Certificate with 12-Month Placement Support";

export type CurriculumModule = {
  week: string;
  title: string;
  topics: string[];
  body: string;
};

export type CurriculumSplit = {
  label: string;
  duration: string;
  description: string;
  modules: CurriculumModule[];
};

export type CourseOutcomes = {
  roles: string[];
  builds: string[];
  skills: string[];
  certification: string;
};

export type Course = {
  slug: string;
  name: string;
  hook: string;
  promise: string;
  track: Track;
  duration: string;
  format: "1:1 Live Mentorship" | "1:1 Hybrid Mentorship";
  price: string;
  image: string;
  tools: string[];
  splits: {
    split1: CurriculumSplit;
    split2: CurriculumSplit;
  };
  outcomes: CourseOutcomes;
};

export const courses: Course[] = [
  {
    ...catalogEntry("vfx-visual-effects"),
    hook: "Comp, track, and simulate invisible reality.",
    promise:
      "Learn the invisible craft of visual effects with 1:1 dedicated studio mentorship, from advanced compositing to AI rotoscopy and simulation.",
    format: "1:1 Live Mentorship",
    price: "₹1,05,000",
    image: imgVfx,
    tools: ["Nuke", "Houdini", "After Effects", "Mocha Pro", "AI Gen Tools"],
    splits: {
      split1: {
        label: "6-Month Professional Track",
        duration: "6 Months (Weeks 01–24)",
        description:
          "Core foundation to production-ready artist with feature compositing and tracking.",
        modules: [
          {
            week: "Weeks 01–06",
            title: "Nuke Node Graph & 2D Compositing",
            topics: [
              "Node Architecture & Channels",
              "Color Space & ACES",
              "Multi-pass CG Merge",
              "Edge Treatments & Defocus",
            ],
            body: "Master node-based compositing, color theory, and integration of live plates with digital assets.",
          },
          {
            week: "Weeks 07–12",
            title: "Camera Tracking & Matchmoving",
            topics: [
              "Mocha Planar Tracking",
              "3D Camera Solving",
              "Object Tracking",
              "Lens Distortion Workflows",
            ],
            body: "Reconstruct live-action cameras in 3D space to place digital objects with perfect perspective accuracy.",
          },
          {
            week: "Weeks 13–18",
            title: "Rotoscopy, Paint & Clean Plating",
            topics: [
              "Silhouette Roto",
              "AI Roto-Brush Systems",
              "Rig Removal",
              "Texture Projection Cleanup",
            ],
            body: "Execute complex roto and seamless background reconstruction on motion plates.",
          },
          {
            week: "Weeks 19–24",
            title: "Green Screen Keying & Production Shot",
            topics: [
              "IBK & Primatte Keying",
              "Hair & Fine Detail Extraction",
              "Light Wrap & Atmospheric Grain",
              "Showreel Assembly",
            ],
            body: "Deliver a photo-real green screen sequence with matching lighting, depth, and lens grain.",
          },
        ],
      },
      split2: {
        label: "12-Month Studio Master Track",
        duration: "12 Months (Weeks 25–48)",
        description:
          "Advanced FX simulation, deep compositing, virtual production, and studio pipeline masterclass.",
        modules: [
          {
            week: "Weeks 25–30",
            title: "Houdini Dynamics & Pyro Simulation",
            topics: [
              "VDB Pyro Simulations",
              "Rigid Body Dynamics (RBD)",
              "Particle Systems (POPs)",
              "SOPs & VEX Basics",
            ],
            body: "Simulate explosions, fire, smoke, and building destruction with physical fidelity.",
          },
          {
            week: "Weeks 31–36",
            title: "Water & Liquid Simulations (FLIP)",
            topics: [
              "FLIP Fluid Solvers",
              "Ocean Waves & Foam Creation",
              "Viscosity & Splash Dynamics",
              "Mantra & Karma Rendering",
            ],
            body: "Create realistic liquid collisions, splashes, and large-scale water surfaces.",
          },
          {
            week: "Weeks 37–42",
            title: "Deep Compositing & AI Production Tools",
            topics: [
              "Deep EXR Workflows",
              "Generative AI Matte Painting",
              "Neural Upscaling & De-noising",
              "Volume Comp in Nuke",
            ],
            body: "Harness deep data channels and cutting-edge neural tools to handle complex multi-depth scenes.",
          },
          {
            week: "Weeks 43–48",
            title: "Live Studio Capstone & Showreel",
            topics: [
              "Studio Brief Execution",
              "Technical Breakdown PDF",
              "1:1 Mentor Review Cycles",
              "Industry Portfolio Submission",
            ],
            body: "Complete a feature-film tier breakdown shot under active 1:1 supervision of VFX studio supervisors.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Junior VFX Compositor",
        "Roto & Paint Artist",
        "Matchmove Specialist",
        "FX Technical Director (TD)",
      ],
      builds: [
        "3 High-End Feature-Film Composited Shots",
        "Photorealistic Houdini FX Breakdown Reel",
        "AI Matte Painting & Environment Showcase",
      ],
      skills: [
        "Nuke Node Graph Mastery",
        "3D Camera Solving & Mocha",
        "Deep Compositing & ACES",
        "Houdini Pyro & RBD Simulation",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("animation-masterclass"),
    hook: "Bring characters to life, frame by frame.",
    promise:
      "Master 2D and 3D character animation with dedicated 1:1 mentorship, from body mechanics to motion capture and acting performance.",
    format: "1:1 Live Mentorship",
    price: "₹95,000",
    image: imgAnimation,
    tools: ["Maya", "Blender", "ToonBoom", "AI Storyboard Tools"],
    splits: {
      split1: {
        label: "6-Month Core Animation Track",
        duration: "6 Months (Weeks 01–24)",
        description:
          "12 principles of animation, body mechanics, locomotion, and expressive acting.",
        modules: [
          {
            week: "Weeks 01–06",
            title: "12 Principles & Bouncing Ball Mechanics",
            topics: [
              "Squash & Stretch",
              "Timing & Spacing",
              "Arcs & Follow-through",
              "Graph Editor Mastery",
            ],
            body: "Internalize fundamental physical animation principles through structured weight and bounce exercises.",
          },
          {
            week: "Weeks 07–12",
            title: "Biped & Quadruped Locomotion",
            topics: [
              "Walk & Run Cycles",
              "Weight Shift & Balance",
              "Sneak & Personality Walks",
              "Quadruped Animal Locomotion",
            ],
            body: "Animate natural and stylized characters walking, running, and jumping with believable weight.",
          },
          {
            week: "Weeks 13–18",
            title: "Body Mechanics & Physical Action",
            topics: [
              "Weight Lifts & Pushes",
              "Parkour & Acrobatic Beats",
              "Combat Choreography",
              "Posing & Line of Action",
            ],
            body: "Stage dynamic multi-character action sequences with clear silhouette and kinetic impact.",
          },
          {
            week: "Weeks 19–24",
            title: "Character Acting & Pantomime",
            topics: [
              "Subtext & Motivation",
              "Eye Darts & Micro-Expressions",
              "Pantomime Storytelling",
              "Reel Cut 1",
            ],
            body: "Animate a full character acting performance conveying internal emotion without dialogue.",
          },
        ],
      },
      split2: {
        label: "12-Month Advanced Character Track",
        duration: "12 Months (Weeks 25–48)",
        description:
          "Dialogue lip-sync, motion capture clean-up, creature animation, and studio short film.",
        modules: [
          {
            week: "Weeks 25–30",
            title: "Dialogue & Facial Performance",
            topics: [
              "Phonemes & Visemes",
              "Jaw Dynamics & Tongue Placement",
              "Asymmetry in Expressions",
              "Voice Track Breakdown",
            ],
            body: "Sync high-fidelity facial rigs to professional voice-actor audio tracks with natural cadence.",
          },
          {
            week: "Weeks 31–36",
            title: "Creature & Creature Mechanics",
            topics: [
              "Dragon & Wing Anatomy",
              "Carnivore Stalk & Pounce",
              "Secondary Feather/Fur Dynamics",
              "Complex Multi-Limb Rigs",
            ],
            body: "Animate fantastic and realistic creatures with anatomical grounding and weight.",
          },
          {
            week: "Weeks 37–42",
            title: "Motion Capture (Mocap) & Previz",
            topics: [
              "Optical Mocap Data Retargeting",
              "Clean-up & Keyframe Layering",
              "Unreal Pre-visualization",
              "AI Posing Tools",
            ],
            body: "Process raw mocap takes and layer bespoke artistic nuance for games and films.",
          },
          {
            week: "Weeks 43–48",
            title: "Capstone Short Film & Studio Reel",
            topics: [
              "Short Film Production",
              "Lighting & Playblast Rendering",
              "1:1 Mentor Critiques",
              "Showreel Packaging",
            ],
            body: "Direct and animate a showcase portfolio sequence ready for recruitment reviews.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "3D Character Animator",
        "2D Animator",
        "Pre-visualization Artist",
        "Mocap Clean-up Specialist",
      ],
      builds: [
        "Acting Showreel with Lip-sync",
        "Locomotion & Action Choreography Reel",
        "Creature Animation Performance Shot",
      ],
      skills: [
        "Maya & Blender Animation Toolset",
        "12 Classical Animation Principles",
        "Facial Rigging & Lip Sync",
        "Mocap Retargeting & Layering",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("game-design-development"),
    hook: "Design rules, build worlds, and program fun.",
    promise:
      "From level design to C# scripting in Unity and Unreal Engine 5, build complete games with 1:1 guidance from active game devs.",
    format: "1:1 Live Mentorship",
    price: "₹1,20,000",
    image: imgGameDev,
    tools: ["Unity", "Unreal Engine", "C#", "Blender", "AI Asset Tools"],
    splits: {
      split1: {
        label: "6-Month Core Game Dev Track",
        duration: "6 Months (Weeks 01–24)",
        description:
          "Game mechanics, C# scripting, 2D/3D physics, and a fully playable indie game build.",
        modules: [
          {
            week: "Weeks 01–06",
            title: "Game Design Fundamentals & C# Scripting",
            topics: [
              "Game Loops & OOP in C#",
              "Game Design Documents (GDD)",
              "Player Controller & Input Systems",
              "2D Game Architecture",
            ],
            body: "Architect core player movement, health systems, and interactive gameplay loops.",
          },
          {
            week: "Weeks 07–12",
            title: "3D Level Design & Mechanics",
            topics: [
              "ProBuilder Greyboxing",
              "Lighting & NavMesh Navigation",
              "Collision & Physics Interactions",
              "Game Feel & Juice",
            ],
            body: "Design balanced 3D combat and puzzle encounters with responsive controls.",
          },
          {
            week: "Weeks 13–18",
            title: "Enemy AI & Game Systems",
            topics: [
              "State Machines & Behavior Trees",
              "Combat Systems & Inventories",
              "Audio Management",
              "UI & Menu State",
            ],
            body: "Program challenging enemy behaviors that patrol, pursue, and attack intelligently.",
          },
          {
            week: "Weeks 19–24",
            title: "Game Polish, Bugfixing & Steam Publishing",
            topics: [
              "Profiling & Frame Optimization",
              "Save/Load Serializers",
              "Steamworks SDK Integration",
              "First Playable Build",
            ],
            body: "Ship a complete, tested game build with start-to-finish game loop on itch.io or Steam.",
          },
        ],
      },
      split2: {
        label: "12-Month AAA & Multiplayer Master Track",
        duration: "12 Months (Weeks 25–48)",
        description:
          "Unreal Engine 5 C++ / Blueprints, network multiplayer, procedural worlds, and shader art.",
        modules: [
          {
            week: "Weeks 25–30",
            title: "Unreal Engine 5 & Gameplay Ability System",
            topics: [
              "UE5 Gameplay Framework",
              "GAS Architecture",
              "Blueprint to C++ Conversion",
              "Niagara VFX in Games",
            ],
            body: "Build modular RPG or action game abilities using industry-standard GAS design.",
          },
          {
            week: "Weeks 31–36",
            title: "Networked Multiplayer Programming",
            topics: [
              "Client-Server Architecture",
              "Replication & RPCs",
              "Lag Compensation & Interpolation",
              "Matchmaking Basics",
            ],
            body: "Develop a functional synchronized multiplayer deathmatch or co-op arena.",
          },
          {
            week: "Weeks 37–42",
            title: "Procedural Generation & AI NPCs",
            topics: [
              "PCG in Unreal 5.4",
              "Neural Voice & NPC Dialogue",
              "Procedural Dungeons",
              "Custom HLSL Shaders",
            ],
            body: "Generate endless randomized game environments and integrate dynamic AI agents.",
          },
          {
            week: "Weeks 43–48",
            title: "Studio Capstone Game & Pitch Deck",
            topics: [
              "Vertical Slice Production",
              "Publisher Pitching Deck",
              "Performance Profiling",
              "Portfolio Walkthrough",
            ],
            body: "Lead a complete multi-level game vertical slice tailored for game studio recruitment.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Unity / Unreal Game Developer",
        "Level Designer",
        "Gameplay Programmer",
        "Technical Game Designer",
      ],
      builds: [
        "Published Playable Game on itch.io/Steam",
        "Multiplayer Action Prototype",
        "Game Design Document & Pitch Deck",
      ],
      skills: [
        "C# & C++ Game Programming",
        "Unity & Unreal Engine 5",
        "Behavior Trees & AI Navigation",
        "Network Replication & GAS",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("3d-modeling-design"),
    hook: "Sculpt the digital world with precision.",
    promise:
      "Master hard surface and organic modeling, texturing, and rendering with personalized 1:1 mentor coaching.",
    format: "1:1 Live Mentorship",
    price: "₹65,000",
    image: imgModeling3d,
    tools: ["Maya", "ZBrush", "Substance 3D Painter", "Marmoset Toolbag"],
    splits: {
      split1: {
        label: "3-Month Foundation Modeling Track",
        duration: "3 Months (Weeks 01–12)",
        description:
          "Hard surface modeling, topology, UV unwrapping, and PBR texturing fundamentals.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "Topology & Hard-Surface Modeling",
            topics: [
              "Edge Flow & Sub-D Modeling",
              "Bevels & Creases",
              "Non-destructive Modifiers",
              "Boolean Cleanup",
            ],
            body: "Model complex mechanical props, vehicles, and weapons with pristine Quad topology.",
          },
          {
            week: "Weeks 04–06",
            title: "UV Mapping & Baking Essentials",
            topics: [
              "Texel Density Management",
              "High-to-Low Poly Baking",
              "Normal Map Distortion Fixing",
              "UDIM Workflows",
            ],
            body: "Unwrap clean UV islands and bake curvature, ambient occlusion, and normal maps.",
          },
          {
            week: "Weeks 07–09",
            title: "PBR Material Texturing",
            topics: [
              "Substance Painter Layers",
              "Smart Materials & Masks",
              "Weathering & Grunge Detailing",
              "Roughness Balancing",
            ],
            body: "Paint hyper-realistic metal, leather, glass, and worn materials in Substance.",
          },
          {
            week: "Weeks 10–12",
            title: "Lighting & Real-time Render in Marmoset",
            topics: [
              "3-Point Studio Lighting",
              "HDRI Environments",
              "Depth of Field & Post Effects",
              "Artstation Showcase",
            ],
            body: "Render portfolio-ready hero shots and interactive 3D turntables.",
          },
        ],
      },
      split2: {
        label: "6-Month Advanced Sculpting & Character Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "ZBrush organic sculpting, anatomical accuracy, retopology, and game asset integration.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "ZBrush Human & Creature Anatomy",
            topics: [
              "Skull & Skeletal Landmarks",
              "Muscle Insertion & Poses",
              "Facial Planes & Features",
              "DynaMesh to ZRemesher",
            ],
            body: "Sculpt organic human anatomy and fantasy creatures with anatomical credibility.",
          },
          {
            week: "Weeks 16–18",
            title: "Micro-Detailing & Cloth in Marvelous Designer",
            topics: [
              "Skin Pores & Wrinkle Alphas",
              "Garment Pattern Making",
              "Cloth Simulation & Folds",
              "Prop Accessories",
            ],
            body: "Simulate realistic tailored clothing and carve fine micro-details.",
          },
          {
            week: "Weeks 19–21",
            title: "Game Engine Optimization (LODs & Shaders)",
            topics: [
              "Low-poly Retopology in QuadDraw",
              "LOD Generation",
              "Unreal Engine Material Setup",
              "Nanite & Virtual Geometry",
            ],
            body: "Optimize high-detail sculpts into game-engine ready assets running at 60 FPS.",
          },
          {
            week: "Weeks 22–24",
            title: "Hero Character Turntable Portfolio",
            topics: [
              "Beauty Renders & Turntables",
              "Wireframe Breakdown Renders",
              "Texture Sheet Showcase",
              "1:1 Industry Critique",
            ],
            body: "Publish a complete AAA character or creature portfolio piece.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "3D Hard Surface Modeler",
        "3D Character Sculptor",
        "Texture / LookDev Artist",
        "3D Prop Artist",
      ],
      builds: [
        "Hero Hard-Surface Model with PBR Maps",
        "Detailed Anatomical Character Sculpt",
        "Artstation Portfolio with Turntable Videos",
      ],
      skills: [
        "Maya, ZBrush & Substance Painter",
        "High-to-Low Poly Baking",
        "Anatomy & Micro-Detailing",
        "Real-Time Marmoset Rendering",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("unreal-engine-realtime"),
    hook: "The engine powering modern real-time media.",
    promise:
      "Harness Unreal Engine 5 for games, cinematics, and virtual production with individual 1:1 expert guidance.",
    format: "1:1 Live Mentorship",
    price: "₹1,10,000",
    image: imgUnreal,
    tools: ["Unreal Engine 5", "MetaHuman", "Quixel Mixer", "Perforce"],
    splits: {
      split1: {
        label: "6-Month Real-Time Cinematics Track",
        duration: "6 Months (Weeks 01–24)",
        description:
          "Lumen lighting, Nanite geometry, Sequencer cinematics, and MetaHuman character integration.",
        modules: [
          {
            week: "Weeks 01–06",
            title: "UE5 Architecture & World Building",
            topics: [
              "Nanite & Virtualized Geometry",
              "Lumen Dynamic Global Illumination",
              "Megascans Integration",
              "Landscape Sculpting",
            ],
            body: "Build photorealistic natural environments using Nanite and real-time ray-traced Lumen lighting.",
          },
          {
            week: "Weeks 07–12",
            title: "MetaHuman Creator & Animation",
            topics: [
              "MetaHuman Studio Tools",
              "LiveLink Face Capture",
              "Control Rig Character Animation",
              "Cloth & Hair Physics",
            ],
            body: "Create hyper-realistic digital humans and drive facial animations with real-time iPhone tracking.",
          },
          {
            week: "Weeks 13–18",
            title: "Sequencer, Cameras & Cinematics",
            topics: [
              "Cine Camera Actors",
              "Lens Focal Lengths & Bokeh",
              "Shot Track & Sub-scenes",
              "Movie Render Queue (MRQ)",
            ],
            body: "Direct cinematic camera movements, color grading, and render high-resolution 4K video.",
          },
          {
            week: "Weeks 19–24",
            title: "Niagara Particles & Environmental FX",
            topics: [
              "Emitter Systems & Dynamic Inputs",
              "Sparks, Smoke & Fire Effects",
              "Audio-Reactive VFX",
              "Showreel 1",
            ],
            body: "Simulate atmospheric particles, dust motes, and magical FX inside Unreal.",
          },
        ],
      },
      split2: {
        label: "12-Month Virtual Production & Technical Master Track",
        duration: "12 Months (Weeks 25–48)",
        description:
          "In-Camera VFX (ICVFX), LED wall setups, custom shaders, and interactive architectural/automotive viz.",
        modules: [
          {
            week: "Weeks 25–30",
            title: "Virtual Production & LED Wall (ICVFX)",
            topics: [
              "nDisplay Configuration",
              "Camera Tracking Integration",
              "Frustum & Latency Calibration",
              "Live Stage Lighting",
            ],
            body: "Set up real-time LED volume projection for film sets where background tracks live with camera motion.",
          },
          {
            week: "Weeks 31–36",
            title: "Technical Art & Advanced Shaders",
            topics: [
              "Material Graph Master Shaders",
              "HLSL Custom Nodes",
              "Subsurface Scattering for Skin",
              "Dynamic Weather Systems",
            ],
            body: "Author custom multi-layer materials, dynamic rain, and environmental wear.",
          },
          {
            week: "Weeks 37–42",
            title: "Interactive Visualization (ArchViz / AutoViz)",
            topics: [
              "Configurator Blueprints",
              "Variant Manager",
              "Pixel Streaming to Web",
              "VR Headset Integration",
            ],
            body: "Build interactive product configurators that clients can stream directly in web browsers.",
          },
          {
            week: "Weeks 43–48",
            title: "Master Real-Time Showcase Capstone",
            topics: [
              "Studio Portfolio Sequence",
              "Technical Reel Breakdown",
              "Industry Presentation",
              "Job Placement Matching",
            ],
            body: "Deliver a complete broadcast-ready cinematic sequence and interactive configurator.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Unreal Engine Generalist",
        "Virtual Production Specialist",
        "Real-Time Technical Artist",
        "Cinematic Animator",
      ],
      builds: [
        "4K Real-Time Cinematic Short",
        "Interactive MetaHuman Showcase",
        "Virtual Production Studio Breakdown",
      ],
      skills: [
        "Unreal Engine 5 & Blueprints",
        "Nanite, Lumen & Movie Render Queue",
        "MetaHuman & LiveLink Facial Capture",
        "Niagara Particle FX",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("ui-ux-product-design"),
    hook: "Design human-centered digital products.",
    promise:
      "From research and interaction design to production design systems and Framer publishing, guided 1:1 by lead product designers.",
    format: "1:1 Live Mentorship",
    price: "₹85,000",
    image: imgUiUx,
    tools: ["Figma", "Framer", "FigJam", "AI Prototyping"],
    splits: {
      split1: {
        label: "3-Month UI/UX Product Track",
        duration: "3 Months (Weeks 01–12)",
        description:
          "User research, wireframing, component design systems, and responsive Figma prototypes.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "UX Discovery & Research Methodologies",
            topics: [
              "User Interviews & Empathy Maps",
              "Problem Framing & JTBD",
              "Competitive Audits",
              "User Journey Mapping",
            ],
            body: "Conduct user research and convert qualitative insights into clear problem statements.",
          },
          {
            week: "Weeks 04–06",
            title: "Information Architecture & Wireframing",
            topics: [
              "Card Sorting & Site Maps",
              "Low-fidelity Wireframes",
              "UX Copywriting",
              "Rapid Usability Testing",
            ],
            body: "Structure complex user flows and validate layouts with paper and digital wireframes.",
          },
          {
            week: "Weeks 07–09",
            title: "Visual Design & Modern Design Systems",
            topics: [
              "Color Palettes & WCAG Contrast",
              "8pt Grid & Typography Scales",
              "Auto Layout 5.0",
              "Component Variants & Variables",
            ],
            body: "Build scalable multi-brand design systems in Figma with auto-layout and design tokens.",
          },
          {
            week: "Weeks 10–12",
            title: "High-Fidelity Interactive Prototyping",
            topics: [
              "Smart Animate Transitions",
              "Interactive Component States",
              "Usability Test Protocols",
              "Case Study Structure",
            ],
            body: "Create realistic mobile & web prototypes and publish your first end-to-end case study.",
          },
        ],
      },
      split2: {
        label: "6-Month Product Strategy & Framer Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "Micro-interactions, Framer web publishing, design strategy, and AI-accelerated product workflows.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "Micro-interactions & Motion Design",
            topics: [
              "Physics Easing & Curves",
              "Micro-haptics & Loading States",
              "Lottie Animations in UI",
              "Gesture Design",
            ],
            body: "Elevate UI with delightful interactive animations and fluid transitions.",
          },
          {
            week: "Weeks 16–18",
            title: "Framer CMS & Live Site Publishing",
            topics: [
              "Framer Canvas & Breakpoints",
              "CMS Collections & Filtering",
              "Custom React Components",
              "SEO & Analytics",
            ],
            body: "Build and publish fully responsive live portfolio and product websites without code.",
          },
          {
            week: "Weeks 19–21",
            title: "Product Metrics, Growth & AI Tools",
            topics: [
              "A/B Testing & Funnel Analysis",
              "Generative AI for Wireframes",
              "Design Token Automation",
              "Stakeholder Presentation",
            ],
            body: "Learn how real tech companies measure product success and optimize conversion.",
          },
          {
            week: "Weeks 22–24",
            title: "Industry Portfolio & Hiring Review",
            topics: [
              "3 Complete Product Case Studies",
              "Design Challenge Defense",
              "Whiteboard Challenge Prep",
              "Portfolio Live Launch",
            ],
            body: "Polish a hiring-ready portfolio reviewed by senior product design leads.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Product Designer",
        "UI/UX Designer",
        "Design Systems Specialist",
        "Interaction Designer",
      ],
      builds: [
        "3 End-to-End Product Case Studies",
        "Scalable Multi-Theme Design System",
        "Live Published Framer Portfolio",
      ],
      skills: [
        "Figma Variables & Auto Layout",
        "UX Research & Usability Testing",
        "Interactive Micro-Interactions",
        "Framer No-Code Development",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("graphic-design-visual-comm"),
    hook: "Communicate clearly, visually, beautifully.",
    promise:
      "Master typography, branding, and packaging with 1:1 design critiques from practicing art directors.",
    format: "1:1 Live Mentorship",
    price: "₹45,000",
    image: imgGraphicDesign,
    tools: ["Illustrator", "Photoshop", "InDesign", "Midjourney"],
    splits: {
      split1: {
        label: "3-Month Brand Identity Track",
        duration: "3 Months (Weeks 01–12)",
        description: "Visual identity, typography rules, brand guidelines, and print production.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "Typography & Design Fundamentals",
            topics: [
              "Type Anatomy & Hierarchy",
              "Grid Systems & White Space",
              "Color Harmony & Mood",
              "Vector Toolset",
            ],
            body: "Master the fundamental rules of typography, layout composition, and vector drawing.",
          },
          {
            week: "Weeks 04–06",
            title: "Logo Design & Brand Identity Systems",
            topics: [
              "Brand Strategy & Positioning",
              "Logotype & Symbol Marks",
              "Brand Style Guides",
              "Color Systems",
            ],
            body: "Develop complete visual identities from brand discovery to logo lockups.",
          },
          {
            week: "Weeks 07–09",
            title: "Print Collateral & Packaging Design",
            topics: [
              "Dielines & Packaging Specs",
              "CMYK & Spot Colors (Pantone)",
              "Print Finishes (Foil, Emboss)",
              "Editorial Layouts in InDesign",
            ],
            body: "Design real-world packaging boxes, bottles, and multi-page editorial publications.",
          },
          {
            week: "Weeks 10–12",
            title: "Marketing Visuals & Advertising Art",
            topics: [
              "Social Media Brand Kits",
              "Billboard & Poster Design",
              "Digital Ad Creatives",
              "Portfolio Presentation",
            ],
            body: "Create cohesive omni-channel campaigns across digital and physical mediums.",
          },
        ],
      },
      split2: {
        label: "6-Month Art Direction & AI Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "Creative art direction, generative AI workflows, experimental typography, and brand books.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "Creative Art Direction & Campaigns",
            topics: [
              "Concept Decks & Big Ideas",
              "Moodboarding & Visual Language",
              "Photo Shoot Direction",
              "Copy & Visual Pairing",
            ],
            body: "Lead creative concepts and develop cohesive visual art direction for high-profile clients.",
          },
          {
            week: "Weeks 16–18",
            title: "AI-Augmented Visual Generation",
            topics: [
              "Midjourney Prompt Engineering",
              "ControlNet & Character Consistency",
              "Photoshop Generative Fill",
              "AI Style Matching",
            ],
            body: "Leverage AI to produce high-impact conceptual imagery and commercial campaign assets.",
          },
          {
            week: "Weeks 19–21",
            title: "3D Brand Mockups & Motion Branding",
            topics: [
              "3D Packaging Renders",
              "Kinetic Brand Loops in After Effects",
              "Spatial Brand Guidelines",
              "Interactive Brand Hubs",
            ],
            body: "Turn static brand identities into kinetic, 3D animated identity packages.",
          },
          {
            week: "Weeks 22–24",
            title: "Master Brand Book & Portfolio Polish",
            topics: [
              "Full 60-Page Brand Guidelines PDF",
              "Behance Case Study Crafting",
              "Client Presentation Prep",
              "Agency Placement",
            ],
            body: "Compile an agency-grade Behance portfolio that attracts international branding clients.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Brand Identity Designer",
        "Graphic Designer",
        "Visual Communication Specialist",
        "Art Director",
      ],
      builds: [
        "3 Full Brand Identity Systems",
        "Physical Packaging Design with Dielines",
        "Behance Featured Case Studies",
      ],
      skills: [
        "Adobe Illustrator, Photoshop & InDesign",
        "Typography & Grid Systems",
        "Print Pre-Press & Dielines",
        "AI Visual Generation (Midjourney)",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("video-editing-post-production"),
    hook: "The rhythm of storytelling, automated.",
    promise:
      "Professional editing for film, documentary, and commercial media with 1:1 personalized timeline critiques.",
    format: "1:1 Live Mentorship",
    price: "₹75,000",
    image: imgVideoEditing,
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Audition"],
    splits: {
      split1: {
        label: "3-Month Narrative Editing Track",
        duration: "3 Months (Weeks 01–12)",
        description:
          "Pacing, multi-cam editing, documentary storytelling, and basic color grading.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "Editing Grammar & Premiere Pro Workflow",
            topics: [
              "Cuts, J-L Cuts & Match Cuts",
              "Pacing, Rhythm & Tension",
              "Assembly to Rough Cut",
              "Shortcuts & Media Ingestion",
            ],
            body: "Understand the grammar of cinematic cutting and organize high-volume footage efficiently.",
          },
          {
            week: "Weeks 04–06",
            title: "Documentary & Multi-Camera Cutting",
            topics: [
              "A-Roll / B-Roll Intercutting",
              "Multi-Camera Sync",
              "Interview Sound Bites",
              "Pacing Arch & Emotional Resonance",
            ],
            body: "Cut engaging documentary shorts that tell coherent human stories.",
          },
          {
            week: "Weeks 07–09",
            title: "Audio Post-Production & Sound Design",
            topics: [
              "Dialogue Denoising & EQ",
              "Foley & Ambient Layering",
              "Music Ducking & Beat Matching",
              "LUFS Loudness Standards",
            ],
            body: "Clean muddy audio and build immersive soundscapes that elevate the edit.",
          },
          {
            week: "Weeks 10–12",
            title: "Commercial & High-Energy Social Cuts",
            topics: [
              "Speed Ramps & Kinetic Cuts",
              "Text Animations & Subtitles",
              "Vertical Video Formats (9:16)",
              "Client Delivery Specs",
            ],
            body: "Edit punchy commercial spots and retention-optimized social content.",
          },
        ],
      },
      split2: {
        label: "6-Month DaVinci Color & Finishing Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "DaVinci Resolve color grading, node trees, ACES workflow, and visual effects integration.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "DaVinci Resolve Color Science",
            topics: [
              "Scopes (Waveform, Vectorscope)",
              "Primary Wheels & Curves",
              "Color Balancing & Shot Matching",
              "RAW & Log Formats",
            ],
            body: "Grade Log footage from RED, ARRI, and Sony cameras with correct dynamic range.",
          },
          {
            week: "Weeks 16–18",
            title: "Secondary Grading & Creative Looks",
            topics: [
              "Qualifiers & Power Windows",
              "Skin Tone Isolation",
              "Film Emulation (Kodak/Fuji LUTs)",
              "HDR Color Grading",
            ],
            body: "Create stylized cinematic palettes, isolate skin tones, and mimic classic film stock.",
          },
          {
            week: "Weeks 19–21",
            title: "Fusion VFX & Motion Titles",
            topics: [
              "Object Removal in Fusion",
              "Screen Replacements",
              "Motion Tracking in Resolve",
              "3D Title Animations",
            ],
            body: "Perform invisible visual effects and graphic titling inside DaVinci Resolve.",
          },
          {
            week: "Weeks 22–24",
            title: "Master Reel & Broadcast Delivery",
            topics: [
              "DCP Creation for Cinema",
              "Netflix / OTT QC Standards",
              "Showreel Packaging",
              "Freelance Client Pipelines",
            ],
            body: "Package an editor's showreel showcasing dramatic scenes, commercials, and color grades.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Film & Commercial Editor",
        "Colorist (DaVinci Resolve)",
        "Post-Production Assistant",
        "Social Media Video Lead",
      ],
      builds: [
        "Narrative Short Film Cut",
        "Color Grading Reel (Before/After)",
        "Commercial & Promo Reel with Sound Design",
      ],
      skills: [
        "Adobe Premiere Pro & DaVinci Resolve",
        "Story Pacing & Continuity",
        "Color Grading & Node Architecture",
        "Audio Post & Sound Design",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("motion-graphics-design"),
    hook: "Kinetic design with narrative intent.",
    promise:
      "Create stunning 2D and 3D motion graphics for broadcast and social, with 1:1 keyframe curve critiques.",
    format: "1:1 Live Mentorship",
    price: "₹65,000",
    image: imgMotionGraphics,
    tools: ["After Effects", "Cinema 4D", "Blender", "Illustrator"],
    splits: {
      split1: {
        label: "3-Month 2D Kinetic Design Track",
        duration: "3 Months (Weeks 01–12)",
        description:
          "Kinetic typography, logo stings, infographic animation, and After Effects graph editor.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "After Effects & Graph Editor Mastery",
            topics: [
              "Speed & Value Graphs",
              "Anticipation & Overshoot",
              "Spatial vs Temporal Interpolation",
              "Vector Asset Prep in Illustrator",
            ],
            body: "Master custom easing curves to give graphics natural elasticity and weight.",
          },
          {
            week: "Weeks 04–06",
            title: "Kinetic Typography & Title Sequences",
            topics: [
              "Text Animators & Expressions",
              "Rhythm & Audio Sync",
              "Modular Title Stacks",
              "Cinematic Lower Thirds",
            ],
            body: "Animate kinetic type packages synchronized to energetic voiceovers and beats.",
          },
          {
            week: "Weeks 07–09",
            title: "Logo Animation & Brand Identity Motion",
            topics: [
              "Morphing Shapes & Transitions",
              "Liquid / Trim Path Reveals",
              "Brand Motion Design Systems",
              "3D Layers in AE",
            ],
            body: "Create signature animated brand logos with smooth seamless morph transitions.",
          },
          {
            week: "Weeks 10–12",
            title: "UI / UX Motion & Explainer Videos",
            topics: [
              "Product UI Walkthrough Animations",
              "Character Rigging with Duik",
              "Lottie Web Animations",
              "Reel 1",
            ],
            body: "Animate product walkthroughs and character explainer videos for SaaS products.",
          },
        ],
      },
      split2: {
        label: "6-Month 3D Motion & Broadcast Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "Cinema 4D MoGraph, Redshift rendering, dynamic physics, and broadcast packages.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "Cinema 4D MoGraph & Cloners",
            topics: [
              "Cloners, Effectors & Fields",
              "Procedural 3D Typography",
              "Dynamics & Rigid Body Collisions",
              "Spline Deformers",
            ],
            body: "Generate complex 3D patterns and physics-driven particle motion in Cinema 4D.",
          },
          {
            week: "Weeks 16–18",
            title: "Lighting & LookDev with Redshift",
            topics: [
              "PBR Shader Networks",
              "Studio Product Lighting",
              "Depth of Field & Bokeh",
              "Multipass AOVs for AE Comp",
            ],
            body: "Render photorealistic 3D product visuals and abstract geometric materials.",
          },
          {
            week: "Weeks 19–21",
            title: "Broadcast Packages & Festival Idents",
            topics: [
              "Full TV Broadcast Toolkits",
              "Event Opener Sequences",
              "Audio-Reactive Simulation",
              "3D Camera Projection",
            ],
            body: "Build a comprehensive broadcast toolkit including intros, bugs, and transitions.",
          },
          {
            week: "Weeks 22–24",
            title: "Master Motion Design Showreel",
            topics: [
              "Showreel Editing & Beat Pacing",
              "Case Study Breakdowns",
              "Direct Client Outreach",
              "1:1 Studio Job Reviews",
            ],
            body: "Cut a 60-second high-octane motion showreel ready for studio placement.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Motion Graphic Designer",
        "3D Motion Artist (C4D)",
        "Broadcast Designer",
        "Title Sequence Designer",
      ],
      builds: [
        "60-Second Master Motion Reel",
        "Complete Broadcast Package (Idents/Titles)",
        "Animated Brand System & Lottie Assets",
      ],
      skills: [
        "After Effects & Graph Editor Mastery",
        "Cinema 4D & MoGraph Cloners",
        "Redshift PBR Rendering & Multipass Comp",
        "Kinetic Typography & Audio Sync",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("cinematography-filmmaking"),
    hook: "Command the camera, shape the light.",
    promise:
      "Master the fundamental craft of directing, lighting, and camera work with 1:1 on-set and studio mentorship.",
    format: "1:1 Live Mentorship",
    price: "₹95,000",
    image: imgCinematography,
    tools: ["Cinema Cameras", "Lighting & Grip", "DaVinci Resolve", "Pre-viz Tools"],
    splits: {
      split1: {
        label: "6-Month Camera & Lighting Track",
        duration: "6 Months (Weeks 01–24)",
        description:
          "Camera operation, 3-point cinematic lighting, lens theory, and visual narrative directing.",
        modules: [
          {
            week: "Weeks 01–06",
            title: "Camera Mechanics & Optics",
            topics: [
              "Shutter Angle & Frame Rates",
              "Sensor Sizes & Crop Factors",
              "Lens Focal Lengths & Perspective",
              "Exposure Triangle & False Color",
            ],
            body: "Master manual camera operations on professional cinema rigs (Sony FX/Blackmagic).",
          },
          {
            week: "Weeks 07–12",
            title: "Cinematic Lighting & Grip Work",
            topics: [
              "Key, Fill & Backlight Ratios",
              "Diffusion & Hard vs Soft Light",
              "Cyc Wall & Studio Lighting",
              "Grip Equipment (C-stands, Flags)",
            ],
            body: "Sculpt mood, contrast, and depth in indoor and outdoor sets using professional grip gear.",
          },
          {
            week: "Weeks 13–18",
            title: "Visual Framing, Blocking & Movement",
            topics: [
              "Rule of Thirds & Dynamic Symmetry",
              "Actor Blocking & Eye-lines",
              "Gimbal, Dolly & Steadicam Moves",
              "Continuity & 180-Degree Rule",
            ],
            body: "Block complex scenes with fluid camera choreography and precise actor positioning.",
          },
          {
            week: "Weeks 19–24",
            title: "Directing Dramatic Scenes & Short Film 1",
            topics: [
              "Directing Non-Actors",
              "Shot Lists & Coverage",
              "On-Set Crew Communication",
              "First Short Film Production",
            ],
            body: "Shoot a complete narrative short film with professional lighting and multi-actor dialogue.",
          },
        ],
      },
      split2: {
        label: "12-Month Advanced Directing & Film Master Track",
        duration: "12 Months (Weeks 25–48)",
        description:
          "Feature-scale cinematography, car mounts, virtual production lighting, and festival short film.",
        modules: [
          {
            week: "Weeks 25–30",
            title: "Advanced Lighting Styles (Noir, Scifi, Period)",
            topics: [
              "Practical Lighting & Chiaroscuro",
              "Mixed Color Temperatures (CCT)",
              "Water/Rain Effects on Set",
              "Hazer & Atmospheric FX",
            ],
            body: "Design bold stylized lighting schemes for distinctive genre filmmaking.",
          },
          {
            week: "Weeks 31–36",
            title: "Specialized Rigs & Action Camerawork",
            topics: [
              "Car Mounts & Process Trailers",
              "Jib & Crane Operation",
              "High-speed 120fps+ Capture",
              "Action Choreography Coverage",
            ],
            body: "Execute dynamic vehicle shoots and high-speed action set pieces safely.",
          },
          {
            week: "Weeks 37–42",
            title: "Color Science on Set & DIT Workflow",
            topics: [
              "Look LUTs & On-Set Monitoring",
              "DIT Data Management & Checksums",
              "ACES Workflow to Post",
              "Director of Photography Collaboration",
            ],
            body: "Bridge production and post-production with consistent on-set color management.",
          },
          {
            week: "Weeks 43–48",
            title: "Festival Short Film Capstone",
            topics: [
              "Festival-Ready Short Film",
              "Film Festival Submission Strategy",
              "Cinematography Showreel Cut",
              "Studio Networking",
            ],
            body: "Direct and shoot a festival-grade short film as your primary career launchpad.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Director of Photography (DP)",
        "Assistant Cameraman (AC)",
        "Gaffer / Lighting Director",
        "Independent Film Director",
      ],
      builds: [
        "Festival-Screened Narrative Short Film",
        "Cinematography Lighting Showcase Reel",
        "Commercial / Music Video Spec Spot",
      ],
      skills: [
        "Cinema Camera Rigging (Sony/RED)",
        "Grip & Multi-Source Lighting",
        "Actor Blocking & Shot Design",
        "On-Set DIT & Color Science",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("photography-masterclass"),
    hook: "Capture light, craft the moment.",
    promise:
      "Learn professional studio, portrait, and commercial product photography with 1:1 portfolio guidance.",
    format: "1:1 Live Mentorship",
    price: "₹42,000",
    image: imgPhotography,
    tools: ["Lightroom", "Photoshop", "Studio Strobes", "Capture One"],
    splits: {
      split1: {
        label: "3-Month Commercial & Portrait Track",
        duration: "3 Months (Weeks 01–12)",
        description:
          "Studio flash, high-end portraiture, commercial product photography, and Lightroom color grading.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "Camera Controls & Natural Light Mastery",
            topics: [
              "Manual Mode (ISO, Aperture, Shutter)",
              "RAW vs JPEG Depth",
              "Directional Natural Light",
              "Reflectors & Negative Fill",
            ],
            body: "Gain total manual mastery of depth of field, exposure, and natural ambient light.",
          },
          {
            week: "Weeks 04–06",
            title: "Studio Lighting & Flash Modifiers",
            topics: [
              "Speedlights & Studio Strobes",
              "Softboxes, Beauty Dishes & Grids",
              "High-Speed Sync (HSS)",
              "Tethered Shooting in Capture One",
            ],
            body: "Control artificial studio lights to produce clean editorial and beauty portraits.",
          },
          {
            week: "Weeks 07–09",
            title: "Commercial Product & Food Photography",
            topics: [
              "Glass & Metal Reflection Control",
              "Tabletop Food Styling",
              "Focus Stacking Techniques",
              "Commercial Client Briefs",
            ],
            body: "Photograph luxury products, watches, and food with flawless specular highlights.",
          },
          {
            week: "Weeks 10–12",
            title: "Lightroom Cataloguing & Color Grading",
            topics: [
              "Curve Adjustments & HSL",
              "Color Science Workflows",
              "Custom Preset Creation",
              "Client Proofing Gallery",
            ],
            body: "Color-grade large photoshoot sets with consistent signature color palettes.",
          },
        ],
      },
      split2: {
        label: "6-Month High-Fashion & Retouching Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "High-end beauty retouching, fashion editorial direction, architecture & creative styling.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "High-End Frequency Separation & Dodge/Burn",
            topics: [
              "Non-destructive Skin Retouching",
              "Frequency Separation 16-bit",
              "Micro Dodge & Burn",
              "Eye & Hair Cleanup",
            ],
            body: "Retouch high-fashion magazine covers preserving authentic skin texture.",
          },
          {
            week: "Weeks 16–18",
            title: "Fashion Editorial & Lookbook Direction",
            topics: [
              "Model Direction & Posing",
              "Stylist & MUA Collaboration",
              "On-Location Fashion Lighting",
              "Lookbook Curation",
            ],
            body: "Organize and shoot multi-look fashion editorials on location and in studio.",
          },
          {
            week: "Weeks 19–21",
            title: "Architectural & Interior Photography",
            topics: [
              "Tilt-Shift Lens Correction",
              "HDR Exposure Blending",
              "Interior Ambient vs Flash Balancing",
              "Real Estate Delivery",
            ],
            body: "Capture straight-vertical interior and architectural photos for luxury properties.",
          },
          {
            week: "Weeks 22–24",
            title: "Photography Business & Portfolio Book",
            topics: [
              "Physical Portfolio Book Curation",
              "Commercial Licensing & Invoicing",
              "Client Presentation",
              "Agency Representation",
            ],
            body: "Build a physical and digital portfolio targeted at commercial and fashion clients.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Commercial Photographer",
        "Fashion / Portrait Photographer",
        "High-End Photo Retoucher",
        "Product Photographer",
      ],
      builds: [
        "Fashion Lookbook & Editorial Series",
        "Commercial Product & Food Portfolio",
        "High-End Beauty Retouching Spread",
      ],
      skills: [
        "Studio Flash & Modifier Setup",
        "Capture One Tethered Workflow",
        "Photoshop Frequency Separation & D&B",
        "Lightroom Color Science",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("jewellery-cad-design"),
    hook: "Precision modeling for physical luxury.",
    promise:
      "Manufacturable CAD files and gemstone setting design using Rhino and MatrixGold with 1:1 master bench jeweler mentoring.",
    format: "1:1 Live Mentorship",
    price: "₹85,000",
    image: imgJewelleryCad,
    tools: ["Rhino 3D", "MatrixGold", "KeyShot", "ZBrush"],
    splits: {
      split1: {
        label: "3-Month CAD Modeling & Gemology Track",
        duration: "3 Months (Weeks 01–12)",
        description:
          "Ring construction, gemstone settings (prong, bezel, pavé), and precise metal weight calculations.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "Rhino 3D Geometry & Solid Modeling",
            topics: [
              "NURBS Curves & Surfaces",
              "Tolerance & Tolerancing in Casting",
              "Ring Sizing Standards",
              "Boolean Operations",
            ],
            body: "Construct geometrically sound rings and bangles built for precision casting.",
          },
          {
            week: "Weeks 04–06",
            title: "MatrixGold Stone Settings & Collets",
            topics: [
              "Prong & Claw Settings",
              "Bezel & Channel Settings",
              "Flush & Gypsy Settings",
              "Stone Layout Builders",
            ],
            body: "Design custom stone collets with correct seat angles and metal allowances.",
          },
          {
            week: "Weeks 07–09",
            title: "Pavé & Micro-Prong Diamond Layouts",
            topics: [
              "Pavé Cutters & Beads",
              "Halo Builders",
              "Eternity Bands",
              "Metal Weight vs Diamond Carat Balances",
            ],
            body: "Build intricate micro-pavé surfaces and halo diamond rings with zero stone overlap.",
          },
          {
            week: "Weeks 10–12",
            title: "Photorealistic KeyShot Renders & Tech Pack",
            topics: [
              "Gold & Platinum Material Shaders",
              "Diamond Dispersion & Caustics",
              "Technical Production Blueprints",
              "Manufacturing Spec Sheets",
            ],
            body: "Produce photorealistic catalog renders and detailed factory production sheets.",
          },
        ],
      },
      split2: {
        label: "6-Month High-Jewellery & Organic CAD Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "Complex bridal necklaces, articulated bracelets, organic ZBrush filigree, and CAM/3D printing.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "Articulated Bracelets & Mechanism Design",
            topics: [
              "Box Clasps & Safety Catches",
              "Tennis Bracelet Hinges",
              "Flexible Link Construction",
              "Wearability Ergonomics",
            ],
            body: "Design moving mechanical clasps and interlocking tennis bracelet links.",
          },
          {
            week: "Weeks 16–18",
            title: "Bridal Necklaces & Multi-Piece Suites",
            topics: [
              "Necklace Drape Curves",
              "Multi-Component Assembly",
              "Metal Shrinkage Offsets",
              "Jaipur Heritage Design Motifs",
            ],
            body: "Model grand bridal necklaces with balanced weight distribution and comfort.",
          },
          {
            week: "Weeks 19–21",
            title: "Organic Filigree & ZBrush Jewellery Sculpting",
            topics: [
              "Flora & Fauna Relief Sculpting",
              "Jali & Filigree Patterns",
              "Organic Texturing on Metal",
              "Clay to CAD Conversion",
            ],
            body: "Sculpt organic motifs and traditional filigree patterns on luxury ornaments.",
          },
          {
            week: "Weeks 22–24",
            title: "CAM 3D Printing & Casting Validation",
            topics: [
              "SLA/DLP 3D Wax Printing",
              "Support Placement",
              "Investment Casting Tolerances",
              "1:1 Studio Master Portfolio",
            ],
            body: "Export production-ready STL files and prepare 3D print wax models for casting.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Jewellery CAD Designer",
        "MatrixGold Specialist",
        "Jewellery Product Developer",
        "3D Printing & CAM Technician",
      ],
      builds: [
        "Complete 5-Piece Bridal Jewellery CAD Suite",
        "High-End KeyShot Luxury Marketing Renders",
        "Factory-Ready STL Files with Weight Specs",
      ],
      skills: [
        "Rhino 3D & MatrixGold Precision Modeling",
        "Stone Setting Geometry (Prong, Bezel, Pavé)",
        "Casting Tolerances & Metal Shrinkage",
        "3D Wax Printing & CAM Preparation",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("digital-marketing"),
    hook: "Growth driven by data, accelerated by AI.",
    promise:
      "Master SEO, performance marketing, and social media management with personalized 1:1 growth strategy reviews.",
    format: "1:1 Live Mentorship",
    price: "₹48,000",
    image: imgDigitalMarketing,
    tools: ["Google Ads", "Meta Ads", "GA4", "SEMrush", "AI Copy Tools"],
    splits: {
      split1: {
        label: "3-Month Performance & SEO Track",
        duration: "3 Months (Weeks 01–12)",
        description: "Google Ads, Meta advertising, technical SEO audits, and conversion funnels.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "Technical SEO & Keyword Strategy",
            topics: [
              "On-Page SEO & Schema Markup",
              "Keyword Research with SEMrush",
              "Core Web Vitals",
              "AI Content Strategy",
            ],
            body: "Audit websites and rank content on Google's first page organically.",
          },
          {
            week: "Weeks 04–06",
            title: "Meta Ads & Social Growth",
            topics: [
              "Facebook & Instagram Ad Manager",
              "Custom & Lookalike Audiences",
              "Creative A/B Testing",
              "Pixel & CAPI Tracking",
            ],
            body: "Run paid social campaigns that generate measurable leads and sales.",
          },
          {
            week: "Weeks 07–09",
            title: "Google Search & Performance Max Ads",
            topics: [
              "Search Keyword Bidding",
              "P-Max Campaign Setup",
              "Negative Keywords",
              "Quality Score Optimization",
            ],
            body: "Build high-ROI Google Ads search and shopping campaigns.",
          },
          {
            week: "Weeks 10–12",
            title: "GA4 Analytics & Conversion Funnels",
            topics: [
              "Google Analytics 4 Events",
              "UTM Parameter Strategy",
              "Looker Studio Dashboards",
              "Conversion Rate Optimization (CRO)",
            ],
            body: "Track visitor journeys and report campaign performance in real-time dashboards.",
          },
        ],
      },
      split2: {
        label: "6-Month Growth & Marketing Automation Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "Email marketing automation, influencer partnerships, programmatic media, and AI marketing pipelines.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "Email Marketing & Retention Flows",
            topics: [
              "Klaviyo / Mailchimp Automation",
              "Drip Email Sequences",
              "List Segmentation",
              "Deliverability & Spam Audits",
            ],
            body: "Build automated email nurture funnels with high open and click rates.",
          },
          {
            week: "Weeks 16–18",
            title: "Influencer Marketing & Brand Partnerships",
            topics: [
              "Creator Discovery & Outreach",
              "Contract Negotiation & Briefs",
              "Affiliate Tracking Links",
              "Influencer ROI Calculations",
            ],
            body: "Plan and execute influencer campaigns across Instagram and YouTube.",
          },
          {
            week: "Weeks 19–21",
            title: "Generative AI Marketing Pipelines",
            topics: [
              "AI Copywriting & Ad Variations",
              "AI Video Ads Generation",
              "Automated Lead Routing",
              "Predictive Analytics",
            ],
            body: "Automate ad creative generation and lead qualification with modern AI tools.",
          },
          {
            week: "Weeks 22–24",
            title: "Live Client Growth Campaign Capstone",
            topics: [
              "Live Budget Execution",
              "ROI Defense Presentation",
              "Omni-channel Strategy Deck",
              "Agency Placement Prep",
            ],
            body: "Manage a live client marketing budget and present verified ROI metrics.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Digital Marketing Manager",
        "Performance Marketer (PPC)",
        "SEO Specialist",
        "Growth Strategist",
      ],
      builds: [
        "Comprehensive Technical SEO Audit",
        "Live Paid Ad Campaign Portfolio with ROI",
        "Looker Studio Interactive Growth Dashboard",
      ],
      skills: [
        "Google Ads & Meta Business Manager",
        "SEO & SEMrush Keyword Analysis",
        "Google Analytics 4 & Tag Manager",
        "Marketing Automation & AI Copy",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("multimedia-digital-media"),
    hook: "Blend platforms, craft experiences.",
    promise:
      "A multidisciplinary approach to interactive digital media and content creation with 1:1 mentor coaching.",
    format: "1:1 Live Mentorship",
    price: "₹50,000",
    image: imgMultimedia,
    tools: ["Creative Cloud", "Premiere", "After Effects", "Midjourney"],
    splits: {
      split1: {
        label: "3-Month Digital Content Track",
        duration: "3 Months (Weeks 01–12)",
        description:
          "Graphic design, video editing, social media packaging, and multi-format content creation.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "Visual Assets & Design Fundamentals",
            topics: [
              "Photoshop & Illustrator Toolsets",
              "Social Media Templates",
              "Image Retouching & Compositing",
              "Brand Color Schemes",
            ],
            body: "Design eye-catching graphic assets and marketing collateral.",
          },
          {
            week: "Weeks 04–06",
            title: "Video Editing & Social Storytelling",
            topics: [
              "Premiere Pro Rapid Editing",
              "Short-Form Reel Storytelling",
              "Subtitling & Sound Effects",
              "Trend Analysis",
            ],
            body: "Edit viral short-form videos and branded narrative stories.",
          },
          {
            week: "Weeks 07–09",
            title: "Motion Graphics & Kinetic Assets",
            topics: [
              "After Effects Animation",
              "Intro/Outro Stings",
              "Animated Lower Thirds",
              "GIF & Sticker Creation",
            ],
            body: "Add motion to static designs for higher social media engagement.",
          },
          {
            week: "Weeks 10–12",
            title: "Audio Production & Podcast Setup",
            topics: [
              "Microphone Techniques",
              "Audio Editing in Audition",
              "Voiceover Enhancement",
              "Music Sourcing & Licensing",
            ],
            body: "Record and produce broadcast-quality podcast episodes and audio tracks.",
          },
        ],
      },
      split2: {
        label: "6-Month Interactive Media & Creative Tech Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "Interactive web experiences, generative AI multimedia, live streaming setups, and brand campaigns.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "Interactive Web & Micro-Sites",
            topics: [
              "No-code Web Design",
              "Interactive Scroll Experiences",
              "Embeds & Responsive Layouts",
              "Web Animation",
            ],
            body: "Build interactive digital publications and campaign micro-sites.",
          },
          {
            week: "Weeks 16–18",
            title: "Generative AI for Multimedia",
            topics: [
              "AI Voice Synthesis & Cloning",
              "Generative Image & Video Expansion",
              "Prompt Workflows",
              "AI Avatars",
            ],
            body: "Speed up media production using cutting-edge AI creative suites.",
          },
          {
            week: "Weeks 19–21",
            title: "Live Streaming & Broadcast Production",
            topics: [
              "OBS Studio Multi-Cam Setups",
              "Stream Overlays & Alerts",
              "Live Audio Routing",
              "YouTube & Twitch Streaming",
            ],
            body: "Direct live multi-camera broadcasts and stream presentations.",
          },
          {
            week: "Weeks 22–24",
            title: "Cross-Platform Multimedia Portfolio",
            topics: [
              "Omni-channel Media Campaign",
              "Portfolio Website Assembly",
              "Client Pitch Deck",
              "1:1 Studio Placements",
            ],
            body: "Compile an expansive multimedia portfolio demonstrating versatile cross-platform content.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Multimedia Content Producer",
        "Digital Media Specialist",
        "Creative Content Lead",
        "Video & Social Strategist",
      ],
      builds: [
        "Omni-channel Brand Campaign Package",
        "Interactive Web Editorial Micro-Site",
        "High-Engagement Short & Long-Form Video Series",
      ],
      skills: [
        "Adobe Creative Cloud Suite",
        "Video Editing & Motion Graphics",
        "Audio Engineering & Podcast Production",
        "Generative AI Multimedia Pipelines",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("ar-vr-immersive-design"),
    hook: "Design realities that don't exist yet.",
    promise:
      "Build spatial, mixed reality, and metaverse experiences with 1:1 hardware testing and mentor code reviews.",
    format: "1:1 Live Mentorship",
    price: "₹1,05,000",
    image: imgArVr,
    tools: ["Unity", "Meta Quest SDK", "Unreal Engine", "Blender", "Spatial SDKs"],
    splits: {
      split1: {
        label: "6-Month Spatial & AR/VR Track",
        duration: "6 Months (Weeks 01–24)",
        description:
          "VR hand tracking, spatial audio, Unity XR Interaction Toolkit, and mobile AR apps.",
        modules: [
          {
            week: "Weeks 01–06",
            title: "Spatial Computing & XR Fundamentals",
            topics: [
              "Field of View & Comfort Ergonomics",
              "6-DOF vs 3-DOF Tracking",
              "Unity XR Origin Setup",
              "Spatial UI Principles",
            ],
            body: "Understand the human factors and interaction physics of immersive virtual environments.",
          },
          {
            week: "Weeks 07–12",
            title: "VR Hand Tracking & Physical Interactivity",
            topics: [
              "XR Interaction Toolkit",
              "Physics Grab & Throw Mechanics",
              "Direct & Ray Interactors",
              "Haptic Feedback Profiles",
            ],
            body: "Develop intuitive VR mechanics where users pick up, manipulate, and assemble digital objects.",
          },
          {
            week: "Weeks 13–18",
            title: "Mobile Augmented Reality (ARCore / ARKit)",
            topics: [
              "Plane Detection & Surface Tracking",
              "Image Target Tracking",
              "Occlusion & Light Estimation",
              "AR UI Overlays",
            ],
            body: "Build smartphone AR applications that place virtual furniture and models onto real tables and floors.",
          },
          {
            week: "Weeks 19–24",
            title: "Standalone Quest Optimization & Build 1",
            topics: [
              "Draw Call Optimization",
              "Lighting Bakes & Mobile Shaders",
              "Framerate Locking (72/90/120 fps)",
              "Sideloading APKs",
            ],
            body: "Optimize and deploy a smooth, standalone VR experience on Meta Quest headsets.",
          },
        ],
      },
      split2: {
        label: "12-Month Mixed Reality & Metaverse Master Track",
        duration: "12 Months (Weeks 25–48)",
        description:
          "Passthrough Mixed Reality (MR), spatial audio, multi-user metaverse networking, and enterprise XR.",
        modules: [
          {
            week: "Weeks 25–30",
            title: "Passthrough Mixed Reality (MR) Design",
            topics: [
              "Color Passthrough Integration",
              "Scene Understanding & Spatial Meshing",
              "Virtual Object Anchoring",
              "Hand Gestures in MR",
            ],
            body: "Blend digital simulations seamlessly into real physical rooms and office environments.",
          },
          {
            week: "Weeks 31–36",
            title: "Spatial Audio & Acoustic Simulation",
            topics: [
              "HRTF Spatialization",
              "Room Reverb & Occlusion",
              "Audio-Reactive Triggers",
              "Spatial Voice Chat",
            ],
            body: "Position 3D directional sounds that bounce realistically off virtual walls.",
          },
          {
            week: "Weeks 37–42",
            title: "Multiplayer Shared VR Experiences",
            topics: [
              "Normcore / Photon Fusion for VR",
              "Avatar Sync & Head/Hand IK",
              "Networked Object Physics",
              "Shared Virtual Boardrooms",
            ],
            body: "Build multi-user virtual collaboration spaces where people meet as expressive avatars.",
          },
          {
            week: "Weeks 43–48",
            title: "Enterprise XR Capstone Portfolio",
            topics: [
              "Medical/Industrial VR Training Sim",
              "Live Client Testing",
              "XR Portfolio Showreel",
              "Hardware Developer Demos",
            ],
            body: "Deliver a polished enterprise-grade training simulator or luxury retail XR app.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "AR / VR Developer",
        "Spatial UI/UX Designer",
        "Unity XR Engineer",
        "Mixed Reality Technical Artist",
      ],
      builds: [
        "Standalone Quest 3 Interactive VR Experience",
        "Mobile ARCore/ARKit Furniture App",
        "Multi-User Networked Spatial Collaboration Tool",
      ],
      skills: [
        "Unity XR Interaction Toolkit",
        "Meta Quest SDK & Passthrough MR",
        "Spatial UI & Ergonomics",
        "Mobile Performance & Lighting Bakes",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("architecture-visualization"),
    hook: "Render spaces before they are built.",
    promise:
      "Create photorealistic interior and exterior visualizations with 1:1 lighting and composition critiques.",
    format: "1:1 Live Mentorship",
    price: "₹88,000",
    image: imgArchViz,
    tools: ["3ds Max", "V-Ray", "Corona", "Unreal Engine", "SketchUp"],
    splits: {
      split1: {
        label: "3-Month ArchViz Stills Track",
        duration: "3 Months (Weeks 01–12)",
        description:
          "Architectural modeling, interior lighting, realistic materials, and high-res V-Ray/Corona stills.",
        modules: [
          {
            week: "Weeks 01–03",
            title: "CAD Import & Architectural Modeling",
            topics: [
              "Importing DWG CAD Plans",
              "Floor Plan to 3D Walls",
              "Door/Window Parametric Openings",
              "Ceiling & Crown Details",
            ],
            body: "Build exact architectural shells from 2D architect blueprints with accurate millimeter scale.",
          },
          {
            week: "Weeks 04–06",
            title: "Interior Furniture & Prop Staging",
            topics: [
              "Interior Design Styles (Minimal, Modern)",
              "Asset Library Management",
              "Fabric Wrinkles & Soft Furnishings",
              "Focal Point Composition",
            ],
            body: "Stage luxury living rooms, kitchens, and master bedrooms with realistic designer furniture.",
          },
          {
            week: "Weeks 07–09",
            title: "Lighting Scenarios & PBR Materials",
            topics: [
              "Daylight Sun & Sky Systems",
              "Evening / Golden Hour Lighting",
              "Interior Spotlights & IES Profiles",
              "Wood, Marble & Glass Shaders",
            ],
            body: "Light interiors with natural window sunbeams and warm realistic IES artificial fixtures.",
          },
          {
            week: "Weeks 10–12",
            title: "High-Resolution Render Passes & Photoshop",
            topics: [
              "V-Ray / Corona Frame Buffer",
              "Render Elements (Reflect, AO, Z-Depth)",
              "Photoshop Architectural Post-Production",
              "Entourage & People Comp",
            ],
            body: "Composite multi-pass renders into magazine-quality architectural beauty shots.",
          },
        ],
      },
      split2: {
        label: "6-Month Real-Time Walkthrough & Exterior Track",
        duration: "6 Months (Weeks 13–24)",
        description:
          "Exterior landscapes, drone photo matching, real-time Unreal Engine 5 walkthroughs, and virtual tours.",
        modules: [
          {
            week: "Weeks 13–15",
            title: "Large-Scale Exterior Building Modeling",
            topics: [
              "High-rise Facades & Cladding",
              "Curtain Walls & Louvers",
              "Topography & Sloped Terrain",
              "Site Context Integration",
            ],
            body: "Model residential towers, villas, and commercial complexes with exterior context.",
          },
          {
            week: "Weeks 16–18",
            title: "Forest Pack & Foliage Scattering",
            topics: [
              "Foliage Distribution with Forest Pack",
              "Grass, Trees & Shrub Optimization",
              "Camera Clipping Masks",
              "Seasonal Variations",
            ],
            body: "Scatter photorealistic gardens, forests, and street vegetation with zero memory bloat.",
          },
          {
            week: "Weeks 19–21",
            title: "Unreal Engine 5 Real-Time Walkthroughs",
            topics: [
              "Datasmith Asset Migration",
              "Lumen ArchViz Lighting",
              "Interactive Doors & Light Switches",
              "4K Video Walkthrough Renders",
            ],
            body: "Convert 3ds Max scenes into smooth real-time playable architectural walkthroughs.",
          },
          {
            week: "Weeks 22–24",
            title: "360 Virtual Tours & Master Portfolio",
            topics: [
              "360-Degree Panorama Tours",
              "Interactive Hotspots in Matterport/Kuula",
              "Luxury Real Estate Pitch Deck",
              "1:1 Architect Placement",
            ],
            body: "Publish complete interactive virtual tours and a luxury architecture portfolio.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "ArchViz 3D Artist",
        "Architectural Visualization Lead",
        "Unreal Engine ArchViz Specialist",
        "3D Interior Visualizer",
      ],
      builds: [
        "Luxury Interior & Exterior Stills Portfolio",
        "4K Real-Time Cinematic Walkthrough Video",
        "Interactive 360 Panorama Virtual Tour",
      ],
      skills: [
        "3ds Max, V-Ray & Corona Renderers",
        "Unreal Engine 5 Datasmith & Lumen",
        "Photorealistic Material & IES Lighting Setup",
        "Photoshop Architectural Retouching",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("fashion-design"),
    hook: "Digital threads, real-world style.",
    promise:
      "From traditional apparel design to 3D fashion CAD in Clo3D, with 1:1 portfolio mentorship.",
    format: "1:1 Live Mentorship",
    price: "₹80,000",
    image: imgFashion,
    tools: ["Clo3D", "Illustrator", "Photoshop", "AI Trend Tools"],
    splits: {
      split1: {
        label: "6-Month Digital Apparel Track",
        duration: "6 Months (Weeks 01–24)",
        description:
          "Pattern making, 2D technical flats, Clo3D digital garment simulation, and virtual runway renders.",
        modules: [
          {
            week: "Weeks 01–06",
            title: "Fashion Illustration & Technical Flats",
            topics: [
              "Fashion Croquis & Poses",
              "Technical Flats in Illustrator",
              "Garment Seams & Stitch Specs",
              "Colorways & Fabric Swatches",
            ],
            body: "Draw precise 2D technical fashion flats with accurate seam and construction callouts.",
          },
          {
            week: "Weeks 07–12",
            title: "Clo3D Digital Pattern Making & Sewing",
            topics: [
              "2D Pattern Drafting",
              "Virtual Avatar Fit & Sizing",
              "Sewing Operations & Seams",
              "Dart Manipulation & Pleats",
            ],
            body: "Draft real-world garment patterns and sew them onto 3D digital mannequins.",
          },
          {
            week: "Weeks 13–18",
            title: "Fabric Properties & Texture Draping",
            topics: [
              "Physical Fabric Properties (Stretch, Bend)",
              "Denim, Silk, Leather & Knits",
              "Hardware (Zippers, Buckles, Buttons)",
              "Print Repeat Patterns",
            ],
            body: "Simulate exact textile physics to see how drape and folds behave in real motion.",
          },
          {
            week: "Weeks 19–24",
            title: "3D Virtual Runway & Collection 1",
            topics: [
              "Avatar Runway Walk Animation",
              "Lighting Virtual Studio Sets",
              "Turntable Video Renders",
              "Lookbook Curation",
            ],
            body: "Produce an animated digital fashion show featuring your 4-piece capsule collection.",
          },
        ],
      },
      split2: {
        label: "12-Month High Fashion & Brand Launch Track",
        duration: "12 Months (Weeks 25–48)",
        description:
          "Couture silhouettes, technical manufacturing tech packs, digital avatars for gaming, and brand launch.",
        modules: [
          {
            week: "Weeks 25–30",
            title: "Couture Silhouettes & Complex Draping",
            topics: [
              "Corsetry & Boning Systems",
              "Layered Bridal / Evening Gowns",
              "Tailored Outerwear & Blazers",
              "Complex Draping Physics",
            ],
            body: "Engineer structured eveningwear, suits, and avant-garde couture garments.",
          },
          {
            week: "Weeks 31–36",
            title: "Factory Tech Packs & Production Specs",
            topics: [
              "Grading & Size Charts",
              "Bill of Materials (BOM)",
              "Stitch Specifications & Tolerances",
              "Costing & Fabric Consumption",
            ],
            body: "Generate complete factory-ready technical packets that clothing manufacturers can cut directly.",
          },
          {
            week: "Weeks 37–42",
            title: "Digital Fashion for Games & Avatars",
            topics: [
              "Clo3D to Blender/Unreal Mesh Prep",
              "Skinning & Rig Retargeting",
              "AR Try-On Filters for Instagram",
              "Metaverse Wearables",
            ],
            body: "Export optimized 3D digital apparel into video games and augmented reality try-on experiences.",
          },
          {
            week: "Weeks 43–48",
            title: "Capsule Brand Launch Capstone",
            topics: [
              "Full 8-Look Digital Collection",
              "Fashion Lookbook Book Design",
              "E-Commerce Strategy",
              "1:1 Fashion House Placement",
            ],
            body: "Launch a full 8-look digital fashion collection with lookbook and manufacturer tech packs.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "3D Fashion Designer (Clo3D)",
        "Technical Apparel Designer",
        "Fashion CAD Specialist",
        "Digital Garment Modeler",
      ],
      builds: [
        "8-Look 3D Digital Fashion Capsule Collection",
        "Factory-Ready Apparel Tech Pack with BOM",
        "Virtual Animated Runway Video Reel",
      ],
      skills: [
        "Clo3D Digital Pattern Drafting",
        "Fabric Physics & Drape Simulation",
        "Adobe Illustrator Fashion Flats",
        "Manufacturing Spec Pack Creation",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
  {
    ...catalogEntry("product-industrial-design"),
    hook: "Design the physical future.",
    promise:
      "Master CAD, physical prototyping, and design for manufacturing with 1:1 guidance from hardware design engineers.",
    format: "1:1 Live Mentorship",
    price: "₹92,000",
    image: imgIndustrialDesign,
    tools: ["SolidWorks", "Fusion 360", "KeyShot", "Rhino 3D"],
    splits: {
      split1: {
        label: "6-Month Industrial CAD & Prototyping Track",
        duration: "6 Months (Weeks 01–24)",
        description:
          "Parametric CAD modeling, ergonomics, consumer electronics design, and functional prototyping.",
        modules: [
          {
            week: "Weeks 01–06",
            title: "Design Thinking & Parametric CAD",
            topics: [
              "Sketching & Form Exploration",
              "Parametric Solid Modeling in SolidWorks",
              "Constrained Sketches & Features",
              "Ergonomic Anthropology",
            ],
            body: "Translate rough hand sketches into dimensionally accurate parametric 3D models.",
          },
          {
            week: "Weeks 07–12",
            title: "Complex Surfacing & Consumer Products",
            topics: [
              "Curvature Continuity (G0, G1, G2)",
              "Lofts, Sweeps & Boundary Surfaces",
              "Handheld Devices & Enclosures",
              "Button & Screen Placement",
            ],
            body: "Model organic class-A surfaces for handheld consumer electronics and appliances.",
          },
          {
            week: "Weeks 13–18",
            title: "Design for Manufacturing (DFM)",
            topics: [
              "Injection Molding Draft Angles",
              "Wall Thickness & Rib Reinforcements",
              "Snap Fits & Screw Bosses",
              "Tolerances & Clearances",
            ],
            body: "Engineer internal snap-fits and bosses that can be mass manufactured via plastic injection molding.",
          },
          {
            week: "Weeks 19–24",
            title: "Photorealistic KeyShot Renders & Exploded Views",
            topics: [
              "CMF (Color, Material, Finish)",
              "Exploded Assembly Animations",
              "Studio Lighting Renders",
              "Portfolio Case Study 1",
            ],
            body: "Render exploded assembly diagrams showcasing internal engineering and exterior finishes.",
          },
        ],
      },
      split2: {
        label: "12-Month Advanced Hardware & Mass Production Track",
        duration: "12 Months (Weeks 25–48)",
        description:
          "Sheet metal design, CNC machining, generative design, physical 3D print testing, and factory engineering.",
        modules: [
          {
            week: "Weeks 25–30",
            title: "Sheet Metal, CNC & Die Casting",
            topics: [
              "Sheet Metal Bends & K-Factors",
              "CNC Milling Tool Paths",
              "Aluminum Die Casting Rules",
              "Welded Frame Enclosures",
            ],
            body: "Design rugged metal enclosures and structural frames for hardware products.",
          },
          {
            week: "Weeks 31–36",
            title: "Generative Design & Topology Optimization",
            topics: [
              "Stress & Load Simulations (FEA)",
              "Generative Weight Reduction",
              "3D Lattice Structures",
              "Additive Manufacturing Prep",
            ],
            body: "Use AI generative algorithms to design lightweight, high-strength structural parts.",
          },
          {
            week: "Weeks 37–42",
            title: "Physical Prototyping & Mechanism Testing",
            topics: [
              "FDM & SLA 3D Printing",
              "Silicone Molding & Cast Urethane",
              "Physical Ergonomic Testing",
              "Iterative Refinement",
            ],
            body: "3D print functional mechanisms and test real hand feel and durability.",
          },
          {
            week: "Weeks 43–48",
            title: "Hardware Product Launch Capstone",
            topics: [
              "Full 2D Engineering Drawings (GD&T)",
              "BOM & Supplier RFQ Sheets",
              "Industrial Design Portfolio Book",
              "1:1 Product Studio Placement",
            ],
            body: "Deliver a complete hardware product ready for tooling and investor presentations.",
          },
        ],
      },
    },
    outcomes: {
      roles: [
        "Industrial Designer",
        "Product Design Engineer",
        "CAD Modeler (SolidWorks/Fusion 360)",
        "Design for Manufacturing (DFM) Specialist",
      ],
      builds: [
        "3 Mass-Manufacturable Hardware Product Designs",
        "KeyShot Photorealistic CMF & Exploded Animations",
        "Complete GD&T Technical Drawing Package",
      ],
      skills: [
        "SolidWorks & Fusion 360 Parametric CAD",
        "Class-A Surface Modeling (G2 Continuity)",
        "Design for Injection Molding & DFM",
        "Functional Prototyping & 3D Printing",
      ],
      certification: STANDARD_CERTIFICATION,
    },
  },
];

export const tools = [
  "Blender",
  "Figma",
  "Rhino",
  "Matrix",
  "Unreal Engine",
  "After Effects",
  "Premiere Pro",
  "ZBrush",
  "Unity",
  "Nuke",
  "Houdini",
  "DaVinci Resolve",
];

export const partners = [
  "Prana Studios",
  "Redchillies VFX",
  "Zynga",
  "Ubisoft",
  "Tanishq",
  "Swiggy Design",
  "Dneg",
  "Phantom FX",
  "CRED",
  "Nykaa",
];

export type StudentWork = {
  title: string;
  student: string;
  placement?: string;
  image: string;
  tools: string[];
  description: string;
  highlight: string;
};

export type DomainPortfolio = {
  slug: string;
  domainName: string;
  worksTitle: string;
  discipline: string;
  courseSlug: string;
  track: Track;
  coverImage: string;
  tagline: string;
  overview: string;
  tools: string[];
  studentWorksCount: number;
  featuredStudent: string;
  featuredQuote?: string;
  keySkills: string[];
  studentWorks: StudentWork[];
};

export const legacySlugAliases: Record<string, string> = {
  "weight-of-water": "animation-masterclass",
  "monsoon-collapse": "vfx-visual-effects",
  "kalyani-bridal": "jewellery-cad-design",
  "ledger-app": "ui-ux-product-design",
  "spatial-atelier": "ar-vr-immersive-design",
  "orbit-identity": "motion-graphics-design",
  "night-shift": "game-design-development",
  "salt-and-paper": "graphic-design-visual-comm",
};

export const domainPortfolios: DomainPortfolio[] = [
  {
    slug: "animation-masterclass",
    domainName: "3D Animation",
    worksTitle: "3D Animation Student Projects",
    discipline: "Animation",
    courseSlug: "animation-masterclass",
    track: "Animation & VFX",
    coverImage: portAnimation,
    tagline: "Fun character movements, animal walks, and cartoon action scenes.",
    overview:
      "Check out real 3D animation projects made by our students. They learn how to bring characters to life, animate believable body movements, and make characters talk naturally with personal 1-on-1 mentor guidance.",
    tools: ["Maya", "Blender", "ZBrush"],
    studentWorksCount: 3,
    featuredStudent: "Ananya Rao",
    featuredQuote:
      "Getting one-on-one help from my mentor made my character motion look completely natural. That helped me land a job right after my course.",
    keySkills: [
      "Character Body Movement",
      "Facial Expressions & Lip Sync",
      "Animal & Walk Cycles",
      "Smooth Motion Timing",
      "Camera Angles & Scene Setup",
    ],
    studentWorks: [
      {
        title: "Heavy Box Lift — Character Acting",
        student: "Ananya Rao",
        placement: "Placed at Technicolor",
        image: projAnimHeavyBox,
        tools: ["Maya", "Arnold"],
        description:
          "A short animation showing a character trying hard to lift a heavy box, with realistic body weight and facial reactions.",
        highlight: "Natural character motion and expressive facial reactions",
      },
      {
        title: "Running Dog — Animal Walk & Run Cycle",
        student: "Karthik S",
        placement: "Placed at Maya Digital",
        image: projAnimRunningDog,
        tools: ["Maya", "ZBrush"],
        description:
          "Realistic run cycle of a four-legged animal showing how muscles and paws move smoothly with speed.",
        highlight: "Believable balance and realistic animal running rhythm",
      },
      {
        title: "Comic Dialogue & Cartoon Acting",
        student: "Pooja Nair",
        placement: "Studio Freelance",
        image: projAnimComicActing,
        tools: ["Blender"],
        description:
          "Fun, energetic cartoon animation with expressive mouth shapes, quick hand gestures, and lively poses.",
        highlight: "Snappy cartoon timing and clear facial expressions",
      },
    ],
  },
  {
    slug: "vfx-visual-effects",
    domainName: "VFX & Visual Effects",
    worksTitle: "VFX & Movie Effects Student Projects",
    discipline: "VFX",
    courseSlug: "vfx-visual-effects",
    track: "Animation & VFX",
    coverImage: portVfx,
    tagline: "Movie explosions, green screen cleanup, and adding 3D effects to live video.",
    overview:
      "See how students add exciting Hollywood-style visual effects to real videos. They learn to remove green screens, add realistic smoke and fire, and blend 3D objects seamlessly into movie clips.",
    tools: ["Nuke", "After Effects", "Houdini", "Mocha"],
    studentWorksCount: 3,
    featuredStudent: "Farhan Qureshi",
    featuredQuote:
      "I took a simple phone video and added realistic debris and smoke. That project helped me land interviews at major VFX studios.",
    keySkills: [
      "Green Screen Background Removal",
      "Movie Explosions, Fire & Smoke",
      "Putting 3D Objects in Real Video",
      "Removing Wires & Background Objects",
      "Color & Lighting Matching",
    ],
    studentWorks: [
      {
        title: "Rooftop Damage — Building Collapse",
        student: "Farhan Qureshi",
        placement: "Placed at DNEG",
        image: projVfxRooftopCollapse,
        tools: ["Nuke", "Houdini"],
        description:
          "Real phone video enhanced with falling building bricks, realistic dust clouds, and cinematic movie lighting.",
        highlight: "Realistic dust and debris blended smoothly into video",
      },
      {
        title: "Glowing Energy Shield & Spark Effects",
        student: "Sameer Khan",
        placement: "Placed at MPC",
        image: projVfxEnergyShield,
        tools: ["Houdini", "Nuke"],
        description:
          "A glowing futuristic forcefield that deflects attacks with flying sparks and light glowing on the actor's face.",
        highlight: "Bright light reflections that match the real actors",
      },
      {
        title: "Ancient Temple — Background Replacement",
        student: "Tanvi Joshi",
        placement: "Rotomaker Studio",
        image: projVfxAncientTemple,
        tools: ["Nuke", "Photoshop"],
        description:
          "Replaced modern city streets behind actors with majestic ancient stone temples and removed safety wires.",
        highlight: "Clean background replacement with sharp natural edges",
      },
    ],
  },
  {
    slug: "game-design-development",
    domainName: "Game Design & Development",
    worksTitle: "Game Design Student Projects",
    discipline: "Game Design",
    courseSlug: "game-design-development",
    track: "Gaming & Immersive",
    coverImage: portGameDev,
    tagline: "Playable video games, fun levels, and smooth player controls in Unity and Unreal.",
    overview:
      "Playable video games built from scratch by our students. They learn how to program player controls, build exciting levels, create enemy behaviors, and launch games you can actually play.",
    tools: ["Unity", "Unreal Engine", "C#", "Blender"],
    studentWorksCount: 3,
    featuredStudent: "Sana Fernandes",
    featuredQuote:
      "Building a playable stealth game from scratch and publishing it online gave me proof of skills that game studios loved.",
    keySkills: [
      "Player Movement & Controls",
      "Fun Level Layouts & Traps",
      "Enemy Logic & Boss Fights",
      "Sound Effects & Screen Shake",
      "Game Testing & Publishing",
    ],
    studentWorks: [
      {
        title: "Night Security — Sneak Past Guards",
        student: "Sana Fernandes",
        placement: "2,300+ itch.io plays",
        image: projGameStealthSecurity,
        tools: ["Unity", "C#"],
        description:
          "A tense stealth game where the player sneaks through dark rooms, hides behind boxes, and avoids guard flashlight beams.",
        highlight: "Smart enemy guards that react to player footsteps",
      },
      {
        title: "Dungeon Boss Fight — Action Combat",
        student: "Arjun Das",
        placement: "Placed at Ubisoft India",
        image: projGameDungeonBoss,
        tools: ["Unreal Engine", "Blueprints"],
        description:
          "Third-person action game featuring sword combos, dodge rolling to avoid attacks, and a giant boss with multiple attack moves.",
        highlight: "Responsive sword strikes and smooth dodge roll controls",
      },
      {
        title: "Tropical Island — Free Climbing & Exploration",
        student: "Rohit Verma",
        placement: "Indie Game Developer",
        image: projGameTropicalIsland,
        tools: ["Unity", "Blender"],
        description:
          "Relaxing adventure game where players explore sunny islands, climb rocky cliffs, and swim in clear water.",
        highlight: "Smooth climbing mechanics and colorful day-night sky",
      },
    ],
  },
  {
    slug: "3d-modeling-design",
    domainName: "3D Modeling & Texturing",
    worksTitle: "3D Modeling Student Projects",
    discipline: "3D Modeling",
    courseSlug: "3d-modeling-design",
    track: "Creative Design",
    coverImage: portModeling3d,
    tagline: "3D vehicles, weapons, game props, and realistic surface textures.",
    overview:
      "See detailed 3D models made by our students for video games and films. They learn clean 3D shapes, digital clay sculpting, realistic paint and rust textures, and game-engine preparation.",
    tools: ["Maya", "ZBrush", "Substance Painter", "Blender"],
    studentWorksCount: 3,
    featuredStudent: "Manish Sharma",
    featuredQuote:
      "Learning how to build clean 3D models without weird creases or dents helped me get hired by a top gaming studio.",
    keySkills: [
      "Clean 3D Model Building",
      "Digital Clay Sculpting",
      "Realistic Paint, Rust & Leather Textures",
      "Low-Polygon Game Models",
      "Detail & Lighting Baking",
    ],
    studentWorks: [
      {
        title: "Flying Combat Drone — Sci-Fi Model",
        student: "Manish Sharma",
        placement: "Placed at Rockstar Games",
        image: projModelCombatDrone,
        tools: ["Maya", "Substance Painter"],
        description:
          "Futuristic military drone with moving thrusters, sleek metal panels, and glowing cockpit sensors ready for game engines.",
        highlight: "Clean curved surfaces with zero polygon stretching",
      },
      {
        title: "Old Rusty Generator — Game Prop",
        student: "Neha K",
        placement: "Freelance 3D Artist",
        image: projModelRustyGenerator,
        tools: ["ZBrush", "Substance Painter"],
        description:
          "Detailed post-apocalyptic machine prop showing peeled yellow paint, weathered rust, and dirty rubber cables.",
        highlight: "Realistic peeling paint and weathered rust details",
      },
      {
        title: "Mythical Mountain Beast — Digital Sculpt",
        student: "Aditya Ray",
        placement: "Character Artist @ Dhruva",
        image: projModelMythicalBeast,
        tools: ["ZBrush", "Photoshop"],
        description:
          "Detailed 3D sculpture of a mythical creature with realistic skin pores, curved horns, and muscular anatomy.",
        highlight: "Lifelike skin folds, horns, and facial details",
      },
    ],
  },
  {
    slug: "unreal-engine-realtime",
    domainName: "Unreal Engine & Realtime 3D",
    worksTitle: "Unreal Engine 3D Student Projects",
    discipline: "Realtime 3D",
    courseSlug: "unreal-engine-realtime",
    track: "Gaming & Immersive",
    coverImage: portUnreal,
    tagline: "Realistic 3D environments, natural lighting, and cinematic game cutscenes.",
    overview:
      "Step into interactive 3D worlds created in Unreal Engine 5. Students learn to build large environments, set up natural sunlight and shadows, and create cinematic movie camera shots in real time.",
    tools: ["Unreal Engine 5", "Blueprints", "Quixel", "Substance"],
    studentWorksCount: 3,
    featuredStudent: "Devendra Singh",
    featuredQuote:
      "Creating movie-quality 3D scenes that run smoothly in real time opened up incredible job opportunities for me.",
    keySkills: [
      "Natural Sunlight & Room Lighting",
      "Building Realistic 3D Worlds",
      "Rain, Fire & Smoke Effects",
      "Cinematic Camera Paths",
      "Smooth Real-Time Performance",
    ],
    studentWorks: [
      {
        title: "Neon Rain Alley — Cyberpunk Scene",
        student: "Devendra Singh",
        placement: "Virtual Production Artist",
        image: projUnrealNeonAlley,
        tools: ["Unreal Engine 5", "Quixel"],
        description:
          "Realistic wet city street with neon signs reflecting in rain puddles, soft fog, and smooth real-time performance.",
        highlight: "Real-time wet puddle reflections and neon glow",
      },
      {
        title: "Luxury Apartment — Interactive 3D Tour",
        student: "Swati Nair",
        placement: "ArchViz Specialist",
        image: projUnrealLuxuryApt,
        tools: ["Unreal Engine 5", "Blueprints"],
        description:
          "Interactive apartment walkthrough where viewers can click to change floor tiles, turn lamps on and off, and explore rooms.",
        highlight: "Click to change furniture materials and wall colors",
      },
      {
        title: "Alien Glowing Forest — Fantasy Landscape",
        student: "Vishal Gupta",
        placement: "Technical Artist @ EA",
        image: projUnrealAlienForest,
        tools: ["Unreal Engine 5", "Niagara"],
        description:
          "Mystical night forest with glowing blue plants, floating spores, and grass that bends when the player walks through it.",
        highlight: "Gentle floating spore particles and glowing flora",
      },
    ],
  },
  {
    slug: "ui-ux-product-design",
    domainName: "UI/UX & App Design",
    worksTitle: "UI/UX & App Design Student Projects",
    discipline: "UI/UX Design",
    courseSlug: "ui-ux-product-design",
    track: "Creative Design",
    coverImage: portUiUx,
    tagline: "Clean mobile apps, simple website layouts, and clickable prototypes in Figma.",
    overview:
      "Explore user-friendly digital products created by our students. From finding user needs and drawing quick wireframes to designing beautiful Figma screens and clickable app previews.",
    tools: ["Figma", "FigJam", "Framer", "Protopie"],
    studentWorksCount: 3,
    featuredStudent: "Vikram Sethi",
    featuredQuote:
      "Having an experienced designer review my app screens each week gave me the portfolio that helped me get hired at a top financial tech company.",
    keySkills: [
      "Mobile App Screen Design",
      "Clear Menus & Navigation",
      "Clickable App Prototypes",
      "Clean Icons, Buttons & Colors",
      "User Testing & Feedback",
    ],
    studentWorks: [
      {
        title: "EasyPay — Simple Money Transfer App",
        student: "Vikram Sethi",
        placement: "Product Designer @ FinTech",
        image: projUiuxEasypay,
        tools: ["Figma", "Framer"],
        description:
          "Money transfer app redesigned with big clear buttons and simple words so rural shopkeepers can send payments without errors.",
        highlight: "Clear step-by-step screens that anyone can use easily",
      },
      {
        title: "Pulse Health — Hospital Tablet Screen",
        student: "Shruti Patel",
        placement: "UI Designer @ HealthPlus",
        image: projUiuxPulseHealth,
        tools: ["Figma"],
        description:
          "Clean tablet dashboard for hospital nurses to see patient heart rates and alerts quickly without confusing clutter.",
        highlight: "High-contrast colors for emergency patient alerts",
      },
      {
        title: "TravelBuddy — Trip Planner & Bill Splitter",
        student: "Akash Roy",
        placement: "UX Consultant",
        image: projUiuxTravelbuddy,
        tools: ["Figma", "Framer"],
        description:
          "Fun mobile app for friends planning a holiday together, voting on places to eat, and automatically splitting expenses.",
        highlight: "Interactive screen preview with smooth tap animations",
      },
    ],
  },
  {
    slug: "graphic-design-visual-comm",
    domainName: "Graphic Design & Branding",
    worksTitle: "Graphic Design & Branding Student Projects",
    discipline: "Graphic Design",
    courseSlug: "graphic-design-visual-comm",
    track: "Creative Design",
    coverImage: portGraphic,
    tagline: "Brand logos, product packaging, posters, and print-ready designs.",
    overview:
      "Eye-catching visual designs made for real companies. Students learn logo creation, color matching, product box and label packaging, and professional posters ready for print.",
    tools: ["Photoshop", "Illustrator", "InDesign"],
    studentWorksCount: 3,
    featuredStudent: "Imran Sheikh",
    featuredQuote:
      "I created the full logo and packaging for an artisan food brand. The client loved it and printed it directly onto their product boxes.",
    keySkills: [
      "Logo Design & Brand Guidelines",
      "Product Boxes & Label Packaging",
      "Posters, Banners & Flyers",
      "Easy-to-Read Fonts & Layouts",
      "Print-Ready File Preparation",
    ],
    studentWorks: [
      {
        title: "Aurora Goods — Complete Brand & Stationery Set",
        student: "Imran Sheikh",
        placement: "Shipped 9 Products to Stores",
        image: projGraphicAuroraBrand,
        tools: ["Illustrator", "Photoshop"],
        description:
          "Full brand look for a craft company including embossed gold logo, stationery paper, coffee cup labels, and luxury gift boxes.",
        highlight: "Elegant gold foil logo and clean box packaging",
      },
      {
        title: "Bloom Skincare — Organic Cream Jar Labels",
        student: "Kavya Menon",
        placement: "Brand Designer @ Studio 9",
        image: projGraphicBloomSkincare,
        tools: ["Illustrator", "Photoshop"],
        description:
          "Minimalist brand identity with soft pastel labels and clean cardboard box designs for an organic beauty brand.",
        highlight: "Complete 48-page brand guide with color palette and font rules",
      },
      {
        title: "Metro Rail — Easy Direction Signs & Maps",
        student: "Nikhil Sen",
        placement: "Visual Design Lead",
        image: projGraphicMetroSigns,
        tools: ["InDesign", "Illustrator"],
        description:
          "Redesigned city train map with distinct color lines and simple symbols so daily commuters can navigate stations with ease.",
        highlight: "Simple color-coded signs that are clear from a distance",
      },
    ],
  },
  {
    slug: "video-editing-post-production",
    domainName: "Video Editing & Post-Production",
    worksTitle: "Video Editing Student Projects",
    discipline: "Video Editing",
    courseSlug: "video-editing-post-production",
    track: "Film & Media",
    coverImage: portVideo,
    tagline: "Fast-paced YouTube cuts, commercials, color grading, and crisp sound effects.",
    overview:
      "Watch engaging videos edited by our students. They learn story pacing, smooth cuts between scenes, cinematic color grading in DaVinci Resolve, and sound design that keeps viewers hooked.",
    tools: ["Premiere Pro", "DaVinci Resolve", "After Effects", "Audition"],
    studentWorksCount: 3,
    featuredStudent: "Ritesh Patil",
    featuredQuote:
      "Learning how to pace cuts and color grade scenes one-on-one transformed my videos. I now edit full-time for major creators.",
    keySkills: [
      "Video Pacing & Rhythm",
      "Cinematic Color Correction",
      "Audio Cleanup & Sound Effects",
      "Social Media Reels & Shorts",
      "Multi-Camera Syncing",
    ],
    studentWorks: [
      {
        title: "Sports Runner — 60-Second High-Energy Ad",
        student: "Ritesh Patil",
        placement: "Commercial Video Editor",
        image: projVideoSportsRunner,
        tools: ["Premiere Pro", "DaVinci Resolve"],
        description:
          "Exciting sneaker commercial cut tightly to music beats, with energetic speed changes and punchy shoe impact sounds.",
        highlight: "Cuts synchronized perfectly to the music beat",
      },
      {
        title: "Mountain Journey — Nature Short Film",
        student: "Divya Sharma",
        placement: "Documentary Colorist",
        image: projVideoMountainNature,
        tools: ["DaVinci Resolve Studio"],
        description:
          "Peaceful travel film with cinematic warm colors, crisp nature sounds, and rich mountain sunset lighting.",
        highlight: "Warm cinematic movie colors with rich details",
      },
      {
        title: "Tech Review — Engaging YouTube Video",
        student: "Aman Kumar",
        placement: "Full-Time YouTube Editor",
        image: projVideoTechReview,
        tools: ["Premiere Pro", "After Effects"],
        description:
          "Fast-moving YouTube gadget review with pop-up text cards, zoom-ins, and sound effects that keep viewers watching until the end.",
        highlight: "High audience watch time with smooth visual popups",
      },
    ],
  },
  {
    slug: "motion-graphics-design",
    domainName: "Motion Graphics",
    worksTitle: "Motion Graphics Student Projects",
    discipline: "Motion Graphics",
    courseSlug: "motion-graphics-design",
    track: "Animation & VFX",
    coverImage: portMotion,
    tagline: "Animated logo intros, moving titles, and colorful video graphics.",
    overview:
      "Bring graphic designs to life with smooth motion. Students learn to animate text, create moving 3D logos in After Effects and Cinema 4D, and build animated promos for YouTube and TV.",
    tools: ["After Effects", "Cinema 4D", "Illustrator"],
    studentWorksCount: 3,
    featuredStudent: "Dhruv Pillai",
    featuredQuote:
      "Making an animated intro package for a real film festival gave me a standout project that won me client contracts.",
    keySkills: [
      "Moving Text & Titles",
      "Animated Logo Reveals",
      "3D Graphic Intros",
      "Social Media Motion Ads",
      "Music-Synced Animations",
    ],
    studentWorks: [
      {
        title: "Orbit Film Fest — Animated Title & Logo Intro",
        student: "Dhruv Pillai",
        placement: "Motion Designer @ Studio Pulse",
        image: projMotionOrbitTitles,
        tools: ["After Effects", "Cinema 4D"],
        description:
          "Complete moving graphics set for a film festival including spinning 3D logo, countdown clock, and event title banners.",
        highlight: "Smooth spinning 3D logo reveal with bright lights",
      },
      {
        title: "FinSmart — 60-Second Animated Explainer",
        student: "Meghna Reddy",
        placement: "SaaS Motion Specialist",
        image: projMotionFinsmartExpl,
        tools: ["After Effects", "Illustrator"],
        description:
          "Friendly animated video with colorful 2D shapes that morph smoothly into coins and charts to explain savings.",
        highlight: "Shapes that morph smoothly into one another without cuts",
      },
      {
        title: "Cyber Show — 3D TV Opening Titles",
        student: "Pranav Iyer",
        placement: "Broadcast Motion Artist",
        image: projMotionCyberShow,
        tools: ["Cinema 4D", "After Effects"],
        description:
          "Futuristic opening title card featuring shiny metallic letters, soft fog, and rhythmic music beats.",
        highlight: "Reflective metallic 3D text synchronized to music",
      },
    ],
  },
  {
    slug: "cinematography-filmmaking",
    domainName: "Cinematography & Filmmaking",
    worksTitle: "Cinematography & Camera Student Projects",
    discipline: "Cinematography",
    courseSlug: "cinematography-filmmaking",
    track: "Film & Media",
    coverImage: portCinematography,
    tagline: "Short film scenes, dramatic movie lighting, and smooth camera movement.",
    overview:
      "Experience visual storytelling through the lens. Students learn hands-on camera operation, 3-point movie lighting, guiding camera movement, and framing shots with real cinema equipment.",
    tools: ["Blackmagic Cameras", "DaVinci Resolve", "Movie Lights", "Gimbals"],
    studentWorksCount: 3,
    featuredStudent: "Ashwin Nambiar",
    featuredQuote:
      "Understanding movie lighting ratios one-on-one helped my short film look like a big-budget movie on a small budget.",
    keySkills: [
      "Dramatic Movie Lighting",
      "Camera Angles & Framing",
      "Smooth Gimbal & Dolly Movement",
      "Camera Settings & Focus",
      "Visual Storytelling",
    ],
    studentWorks: [
      {
        title: "Golden Sunset — Emotional Drama Short",
        student: "Ashwin Nambiar",
        placement: "Best Student Film Award",
        image: projCinemaGoldenSunset,
        tools: ["Cinema Camera", "DaVinci Resolve"],
        description:
          "A touching 5-minute drama filmed outdoors during golden sunset with soft warm lighting and gentle camera glides.",
        highlight: "Warm natural sunset lighting with deep soft shadows",
      },
      {
        title: "Studio Fashion Video — Soft Light Commercial",
        student: "Meera Nair",
        placement: "Commercial Videographer",
        image: projCinemaFashionFilm,
        tools: ["Studio Lights", "Sony FX6"],
        description:
          "Stylish clothing brand video using large soft diffused lights and slow-motion camera moves to show fabric texture.",
        highlight: "Soft flattering lighting on actors with gentle slow motion",
      },
      {
        title: "Night Alley Walk — Moody Streetlight Scene",
        student: "Siddharth Rao",
        placement: "Assistant Camera on Feature Film",
        image: projCinemaNightWalk,
        tools: ["Cinema Lenses", "Gimbal"],
        description:
          "Atmospheric night scene filmed under streetlights, capturing glowing reflections and cinematic wide-angle flares.",
        highlight: "Clear night lighting using practical street lamps",
      },
    ],
  },
  {
    slug: "photography-masterclass",
    domainName: "Photography & Studio Shoots",
    worksTitle: "Photography Student Projects",
    discipline: "Photography",
    courseSlug: "photography-masterclass",
    track: "Film & Media",
    coverImage: portPhotography,
    tagline: "Studio product photos, portrait shoots, clean lighting, and photo retouching.",
    overview:
      "Take stunning commercial photos in our professional photo studio. Students learn how to use studio flash lights, photograph watches and perfumes, pose models, and polish photos in Photoshop.",
    tools: ["Photoshop", "Lightroom", "Studio Lights", "DSLR/Mirrorless"],
    studentWorksCount: 3,
    featuredStudent: "Varun Kapoor",
    featuredQuote:
      "The studio lighting setups I practiced one-on-one turned my hobby into paid photo shoots for real brands.",
    keySkills: [
      "Studio Flash & Softbox Lights",
      "Product & Jewellery Photography",
      "Portrait & People Posing",
      "Photoshop Clean-Up & Retouching",
      "Camera Manual Settings",
    ],
    studentWorks: [
      {
        title: "Luxury Perfume — Studio Product Shoot",
        student: "Varun Kapoor",
        placement: "Commercial Brand Photographer",
        image: projPhotoPerfumeBottle,
        tools: ["Studio Flashes", "Photoshop"],
        description:
          "Sharp macro photograph of a glass perfume bottle on wet dark slate with crisp water droplets and clean glass reflections.",
        highlight: "Crystal clear water drops and sharp glass bottle edges",
      },
      {
        title: "Heritage Weavers — Natural Light Portraits",
        student: "Sneha Roy",
        placement: "Magazine Feature",
        image: projPhotoHeritagePortrait,
        tools: ["Sony Camera", "Lightroom"],
        description:
          "Heartwarming outdoor portrait series capturing local textile weavers at their handlooms in natural sunlight.",
        highlight: "Warm gentle sunlight showing honest human expressions",
      },
      {
        title: "Fruit & Water Splash — Fast Action Shot",
        student: "Deepa Joseph",
        placement: "Food & Drink Photographer",
        image: projPhotoWaterSplash,
        tools: ["High-Speed Flash", "Photoshop"],
        description:
          "High-speed photo freezing water droplets in mid-air around fresh fruit, captured in a fraction of a second.",
        highlight: "Frozen water droplets captured in mid-air",
      },
    ],
  },
  {
    slug: "jewellery-cad-design",
    domainName: "Jewellery CAD & 3D Design",
    worksTitle: "Jewellery 3D CAD Student Projects",
    discipline: "Jewellery CAD",
    courseSlug: "jewellery-cad-design",
    track: "Creative Design",
    coverImage: portJewellery,
    tagline: "3D gold rings, diamond necklace suites, and casting-ready jewelry files.",
    overview:
      "Explore real 3D jewellery models built in MatrixGold and Rhino. Students learn how to place diamonds, calculate gold weight, design comfortable rings, and export 3D files for wax printing and casting.",
    tools: ["MatrixGold", "Rhino 3D", "KeyShot"],
    studentWorksCount: 3,
    featuredStudent: "Preeti Menon",
    featuredQuote:
      "I designed a bridal necklace that was cast in real 18k gold for a client. My mentor taught me how to keep designs lightweight and strong.",
    keySkills: [
      "3D Ring & Pendant Modeling",
      "Diamond & Gemstone Placement",
      "Gold & Silver Weight Calculation",
      "Realistic 3D Jewellery Renders",
      "3D Printing Files for Casting",
    ],
    studentWorks: [
      {
        title: "Bridal Suite — 18K Gold Necklace & Ring",
        student: "Preeti Menon",
        placement: "Manufactured for Real Client",
        image: projJewelGoldBridal,
        tools: ["MatrixGold", "KeyShot"],
        description:
          "Traditional wedding necklace and ring set modeled with 3D diamond prongs and exact weight calculations for real gold casting.",
        highlight: "Lightweight design cast in real gold under target weight",
      },
      {
        title: "Solitaire Diamond Ring — Vintage Engagement",
        student: "Gaurav Jain",
        placement: "CAD Designer @ Tanishq Partner",
        image: projJewelSolitaireRing,
        tools: ["MatrixGold", "KeyShot"],
        description:
          "Classic engagement ring with a sparkling center diamond and small side stones, checked for 3D wax printing.",
        highlight: "Exact stone fit with secure prongs ready for casting",
      },
      {
        title: "Royal Choker — Flexible Hinged Necklace",
        student: "Rashmi Pillai",
        placement: "Luxury CAD Studio Lead",
        image: projJewelRoyalChoker,
        tools: ["Rhino 3D", "KeyShot"],
        description:
          "Intricate necklace with moving link joints designed to bend comfortably around the neck without pinching.",
        highlight: "Comfortable moving hinges that bend naturally on the neck",
      },
    ],
  },
  {
    slug: "digital-marketing",
    domainName: "Digital Marketing & Growth",
    worksTitle: "Digital Marketing Student Projects",
    discipline: "Digital Marketing",
    courseSlug: "digital-marketing",
    track: "Marketing & Digital",
    coverImage: portMarketing,
    tagline: "Instagram & Facebook ads, Google ranking, sales funnels, and marketing growth.",
    overview:
      "Real marketing campaigns planned and run by our students. They learn how to run profitable social media ads, rank business websites on Google, write persuasive ad posts, and generate customer leads.",
    tools: ["Meta Ads Manager", "Google Analytics", "SEMrush", "Canva"],
    studentWorksCount: 3,
    featuredStudent: "Tarun Bhardwaj",
    featuredQuote:
      "Managing real ad campaigns during my mentorship helped me learn what actually sells. That landed me a growth marketing job.",
    keySkills: [
      "Instagram & Facebook Ads",
      "Google Ads & Keyword Ranking (SEO)",
      "Writing Persuasive Ad Headlines",
      "Lead Generation & Sign-Up Pages",
      "Tracking Website Visitors & Sales",
    ],
    studentWorks: [
      {
        title: "Online Skincare — 3.8x Sales Return on Ads",
        student: "Tarun Bhardwaj",
        placement: "Growth Marketer @ D2C Brand",
        image: projMktgSkincareAds,
        tools: ["Meta Ads", "Shopify"],
        description:
          "Ran social media ad campaigns testing different video hooks, generating 3.8 times the ad spend in online store sales.",
        highlight: "Generated 3.8x sales returns on money spent on ads",
      },
      {
        title: "Local Business — Top 10 Google Ranking Plan",
        student: "Priya S",
        placement: "SEO Specialist @ Tech Agency",
        image: projMktgSeoRankings,
        tools: ["SEMrush", "Google Search"],
        description:
          "Rewrote website articles and improved keywords to help a local company appear on Page 1 of Google searches.",
        highlight: "14 customer search terms reached the top of Google",
      },
      {
        title: "New Product Launch — 1,200 Customer Sign-Ups",
        student: "Aniket Joshi",
        placement: "Marketing Consultant",
        image: projMktgProductLaunch,
        tools: ["Canva", "Meta Ads"],
        description:
          "Social media countdown posts and simple sign-up page that gathered 1,200 interested buyers before product launch.",
        highlight: "1,200 excited customers joined the waiting list",
      },
    ],
  },
  {
    slug: "multimedia-digital-media",
    domainName: "Multimedia & Creative Media",
    worksTitle: "Multimedia Content Student Projects",
    discipline: "Multimedia",
    courseSlug: "multimedia-digital-media",
    track: "Film & Media",
    coverImage: portMultimedia,
    tagline: "Podcast audio, short video reels, poster designs, and social media kits.",
    overview:
      "All-in-one creative media projects created by our students. They learn how to record and edit podcast audio, make fast-paced video reels, design banners, and create complete packages for online creators.",
    tools: ["Premiere Pro", "Audition", "Photoshop", "Illustrator"],
    studentWorksCount: 3,
    featuredStudent: "Ritika Sen",
    featuredQuote:
      "Being able to handle audio, video, and graphic design made me the go-to creator for marketing agencies.",
    keySkills: [
      "Podcast Audio Recording & Editing",
      "Short Video Reels for Instagram/YouTube",
      "Social Media Posters & Thumbnails",
      "Clean Sound Mixing & Music",
      "All-in-One Content Packages",
    ],
    studentWorks: [
      {
        title: "Tech Podcast — Complete Audio & Cover Pack",
        student: "Ritika Sen",
        placement: "Multimedia Producer @ MediaNet",
        image: portMultimedia,
        tools: ["Audition", "Premiere", "Photoshop"],
        description:
          "Full audio cleanup, intro theme music, video teaser clips, and square cover art for a 10-episode tech podcast series.",
        highlight: "Clear vocal audio with matching video clips and cover art",
      },
      {
        title: "Interactive Museum Guide — Tablet Story",
        student: "Jayesh Patel",
        placement: "Creative Technologist",
        image: projMultiMuseumGuide,
        tools: ["Figma", "After Effects"],
        description:
          "Simple touch-screen guide for museum visitors with clickable photos, voice narration, and animated folk art.",
        highlight: "Easy touch controls with voiceover and animated pictures",
      },
      {
        title: "College Cultural Fest — 30 Social Media Posts",
        student: "Simran Kaur",
        placement: "Social Media Lead",
        image: projMultiFestSocial,
        tools: ["Premiere Pro", "Illustrator"],
        description:
          "Complete festival media pack including countdown reels, event posters, wristband badges, and winner announcement cards.",
        highlight: "Over 350,000 views across student social accounts",
      },
    ],
  },
  {
    slug: "ar-vr-immersive-design",
    domainName: "AR/VR & Immersive Tech",
    worksTitle: "AR & VR Interactive Student Projects",
    discipline: "AR/VR",
    courseSlug: "ar-vr-immersive-design",
    track: "Gaming & Immersive",
    coverImage: portArVr,
    tagline: "VR headset apps, virtual 3D showrooms, and phone augmented reality games.",
    overview:
      "Step into virtual reality. Students build interactive 3D apps for VR headsets and phones, design natural hand-tracking controls, and create 3D virtual rooms that run smoothly.",
    tools: ["Unity", "Meta XR", "Blender"],
    studentWorksCount: 3,
    featuredStudent: "Rhea Kulkarni",
    featuredQuote:
      "My VR showroom app where people can try on jewellery with their own hands is now used as a live sales demo by a retailer.",
    keySkills: [
      "VR Headset App Development",
      "Hand-Tracking & Virtual Touch",
      "Phone Augmented Reality (AR)",
      "Smooth 3D Performance & FPS",
      "3D Menu Design",
    ],
    studentWorks: [
      {
        title: "Virtual Jewellery Store — Hand Try-On in VR",
        student: "Rhea Kulkarni",
        placement: "Live Retail Sales Demo",
        image: portArVr,
        tools: ["Unity", "Meta XR", "Blender"],
        description:
          "A VR headset app where shoppers can pick up 3D rings and see them on virtual hands using their real fingers without controllers.",
        highlight: "Smooth 90 frames per second on Meta Quest headset",
      },
      {
        title: "Machine Repair Guide — Phone AR Helper",
        student: "Vivek N",
        placement: "Enterprise XR Developer",
        image: projArvrMachineRepair,
        tools: ["Unity", "Blender"],
        description:
          "Mobile phone app that points at machine parts and shows 3D floating arrows to teach workers how to fix equipment.",
        highlight: "Floating 3D guidance arrows that stay locked on machines",
      },
      {
        title: "Relaxing Ocean Realm — Browser VR Space",
        student: "Tanya Sen",
        placement: "Spatial 3D Designer",
        image: projArvrOceanRealm,
        tools: ["Blender", "Unity"],
        description:
          "A calming virtual beach space with gentle ocean waves and peaceful sounds you can open on any VR headset or phone.",
        highlight: "Opens instantly in any browser without downloading apps",
      },
    ],
  },
  {
    slug: "architecture-visualization",
    domainName: "Architectural 3D Visualization",
    worksTitle: "Architecture & Interior 3D Student Projects",
    discipline: "ArchViz",
    courseSlug: "architecture-visualization",
    track: "Architecture & Visualization",
    coverImage: portArchViz,
    tagline: "Realistic 3D house renders, modern interiors, and 360-degree room tours.",
    overview:
      "Turn 2D floor plans into realistic 3D homes and buildings. Students learn 3D room modeling, realistic sunlight and cozy lamps, natural materials like wood and marble, and 360 virtual room tours.",
    tools: ["3ds Max", "Corona Renderer", "V-Ray", "Photoshop"],
    studentWorksCount: 3,
    featuredStudent: "Harish Reddy",
    featuredQuote:
      "Learning how sunlight interacts with indoor rooms helped me deliver renders that architects and homeowners love.",
    keySkills: [
      "3D House & Building Modeling",
      "Natural Sunlight & Warm Lamps",
      "Realistic Wood, Marble & Glass",
      "360 Virtual Room Tours",
      "Floor Plan to 3D Building",
    ],
    studentWorks: [
      {
        title: "Modern Sunlit Villa — Day & Evening 3D Views",
        student: "Harish Reddy",
        placement: "Senior 3D Artist @ Studio Arc",
        image: portArchViz,
        tools: ["3ds Max", "Corona", "Photoshop"],
        description:
          "Photorealistic luxury home showing sunlight streaming through large glass windows, garden trees, and warm evening patio lamps.",
        highlight: "Natural sunbeams and cozy evening lighting",
      },
      {
        title: "Commercial Office Lobby — High-Ceiling Atrium",
        student: "Nandita Rao",
        placement: "3D Visualizer @ RSP Architects",
        image: projArchOfficeAtrium,
        tools: ["3ds Max", "V-Ray", "Photoshop"],
        description:
          "Spacious office entrance lobby with smooth concrete floors, vertical wooden slats, and realistic indoor plants.",
        highlight: "Balanced indoor light showing wood and stone textures",
      },
      {
        title: "Brick Loft Apartment — 360 Virtual Tour",
        student: "Karan Bhatt",
        placement: "Freelance Visualizer",
        image: projArchBrickLoft,
        tools: ["3ds Max", "Corona"],
        description:
          "Warm apartment design with red brick walls and large windows, arranged into an interactive 360-degree room tour.",
        highlight: "Interactive 360-degree views you can turn around to look at",
      },
    ],
  },
  {
    slug: "fashion-design",
    domainName: "Fashion & Apparel Design",
    worksTitle: "Fashion & 3D Garment Student Projects",
    discipline: "Fashion Design",
    courseSlug: "fashion-design",
    track: "Creative Design",
    coverImage: portFashion,
    tagline: "3D virtual clothes, modern outfits, realistic cloth folds, and fashion patterns.",
    overview:
      "Design modern clothing collections in CLO 3D. Students learn to draw real tailoring patterns, simulate how fabrics fold and move, and present 3D runway fashion on virtual models.",
    tools: ["CLO 3D", "Photoshop", "Illustrator"],
    studentWorksCount: 3,
    featuredStudent: "Radhika Bose",
    featuredQuote:
      "Creating clothes in 3D let me experiment with shapes without wasting real cloth, which helped me get hired as a digital apparel designer.",
    keySkills: [
      "3D Digital Clothing Simulation",
      "Sewing & Tailoring Pattern Drafting",
      "Fabric Folds & Movement Physics",
      "Virtual Runway Lighting",
      "Production Measurement Sheets",
    ],
    studentWorks: [
      {
        title: "Urban Streetwear — 3D Waterproof Jacket & Pants",
        student: "Radhika Bose",
        placement: "3D Apparel Designer @ FashionTech",
        image: projFashionStreetwear,
        tools: ["CLO 3D", "Photoshop"],
        description:
          "Four-outfit digital streetwear capsule featuring realistic nylon jacket folds, zipper pockets, and layered modern hoodies.",
        highlight: "Realistic fabric folds and moving cloth layers",
      },
      {
        title: "Zero-Waste Kurta — Sustainable Tailoring",
        student: "Ananya Deshmukh",
        placement: "Sustainable Label Founder",
        image: portFashion,
        tools: ["CLO 3D", "Illustrator"],
        description:
          "Modern Indian everyday outfit planned so that cutting the cloth leaves zero leftover fabric scraps.",
        highlight: "Smart pattern cutting that eliminates cloth wastage",
      },
      {
        title: "Evening Gown — Flowing Silk Red Carpet Dress",
        student: "Zoya Ali",
        placement: "Couture Design Assistant",
        image: projFashionEveningGown,
        tools: ["CLO 3D", "Photoshop"],
        description:
          "Graceful full-length formal gown made with thin layered silk fabric that flows naturally when the virtual model walks.",
        highlight: "Soft silk fabric that drapes and floats with movement",
      },
    ],
  },
  {
    slug: "product-industrial-design",
    domainName: "Product & Industrial Design",
    worksTitle: "Product & Industrial Design Student Projects",
    discipline: "Industrial Design",
    courseSlug: "product-industrial-design",
    track: "Creative Design",
    coverImage: portProduct,
    tagline:
      "3D gadget designs, comfortable grips, consumer electronics, and factory-ready models.",
    overview:
      "Design physical everyday products people love to hold. Students learn comfortable hand grips, quick sketch ideation, 3D CAD modeling, choosing plastic and metal colors, and preparing models for manufacturing.",
    tools: ["SolidWorks", "Rhino 3D", "KeyShot"],
    studentWorksCount: 3,
    featuredStudent: "Suraj Verma",
    featuredQuote:
      "My mentor taught me how to shape products so they feel great in hands and can be easily made in factories.",
    keySkills: [
      "3D Product CAD Modeling",
      "Comfortable Hand Grips & Shapes",
      "Colors, Materials & Surface Finishes",
      "Photorealistic Product Renders",
      "Factory Manufacturing Checks",
    ],
    studentWorks: [
      {
        title: "AeroGrip — Lightweight Wireless Gaming Mouse",
        student: "Suraj Verma",
        placement: "Hardware Industrial Designer",
        image: projProdGamingMouse,
        tools: ["Rhino", "KeyShot"],
        description:
          "Ultra-comfortable 58-gram computer mouse shaped to fit the palm naturally, with non-slip side grips and smooth glides.",
        highlight: "Comfortable curved shape tested to fit any hand size",
      },
      {
        title: "Smart Tea Kettle — Ceramic & Brushed Steel",
        student: "Leena George",
        placement: "Consumer Products Studio",
        image: projProdSmartKettle,
        tools: ["SolidWorks", "KeyShot"],
        description:
          "Minimalist kitchen electric kettle with a comfortable pour handle and an easy-to-read round temperature dial.",
        highlight: "Balanced handle for easy, steady pouring",
      },
      {
        title: "City Bicycle Helmet — Built-In Safety Light",
        student: "Rahul S",
        placement: "Mobility Design Specialist",
        image: projProdBikeHelmet,
        tools: ["Rhino", "KeyShot"],
        description:
          "Sleek aerodynamic bicycle helmet with breathable air vents and a rechargeable rear safety light built right in.",
        highlight: "Lightweight safety foam with cool air vents",
      },
    ],
  },
];

export interface CaseStudy {
  slug: string;
  title: string;
  discipline: string;
  courseSlug: string;
  student: string;
  image: string;
  span?: "wide" | "tall" | "standard";
  brief: string;
  process: {
    caption: string;
    image: string;
  }[];
  result: string;
}

export const caseStudies: CaseStudy[] = domainPortfolios.map((dp) => ({
  slug: dp.slug,
  title: dp.worksTitle,
  discipline: dp.discipline,
  courseSlug: dp.courseSlug,
  student: dp.featuredStudent,
  image: dp.coverImage,
  span: "wide" as const,
  brief: dp.tagline,
  process: dp.studentWorks.map((sw) => ({
    caption: `${sw.title} — By ${sw.student}. ${sw.description}`,
    image: sw.image,
  })),
  result: dp.overview,
}));

export const testimonials = [
  {
    name: "Aarav Sharma",
    course: "UI/UX Design",
    outcome: "Product Designer @ TechCorp",
    quote:
      "The 1:1 mentorship at DesignPhoenix completely transformed my career. Having a dedicated senior designer review my work week after week gave me the confidence to land my dream job.",
  },
  {
    name: "Priya Patel",
    course: "Animation & VFX",
    outcome: "3D Animator @ Studio X",
    quote:
      "The 1-on-1 feedback on my animation curves was life-changing. I now work with 50+ international clients and have built a thriving creative career.",
  },
  {
    name: "Rahul Verma",
    course: "Game Development",
    outcome: "Game Developer @ PlayQuest",
    quote:
      "I shipped a full game with 1:1 mentor code reviews. That single fact changed every conversation I had with gaming studios.",
  },
];

export const stats = [
  { value: 3000, suffix: "+", label: "Students Mentored" },
  { value: 50, suffix: "+", label: "Partnered Companies" },
  { value: 8, suffix: "L", label: "Avg Package" },
  { value: 300, suffix: "+", label: "Shipped Projects" },
];

export const faqs: { category: string; items: { q: string; a: string }[] }[] = [
  {
    category: "General",
    items: [
      {
        q: "How does 1:1 Mentorship work?",
        a: "You are paired directly with a dedicated working professional mentor. Every session is 1-on-1, customized to your learning pace, portfolio goals, and schedule. No crowded classrooms, no generic lectures.",
      },
      {
        q: "Do I need prior experience?",
        a: "For most disciplines, no. You need dedication and a passion to create. On our free demo session, your mentor will assess your goals and tailor the learning roadmap.",
      },
      {
        q: "Online or in-studio?",
        a: "Programs run hybrid: live 1:1 critique sessions are available in our studio, or fully online via live screen-sharing and recorded feedback.",
      },
    ],
  },
  {
    category: "Fees",
    items: [
      {
        q: "Are there payment plans?",
        a: "Yes — flexible three or six month EMI plans are available across all programs, with 0% interest on the three-month plan.",
      },
      {
        q: "Is there a trial?",
        a: "The first week of your 1:1 mentorship is refundable in full, no questions asked. After that we offer pro-rata refunds until week three.",
      },
      {
        q: "Do you offer scholarships?",
        a: "Six merit scholarship seats per quarter at 50% off, evaluated on creative potential and portfolio submission.",
      },
    ],
  },
  {
    category: "Curriculum",
    items: [
      {
        q: "What software do I need?",
        a: "Everything we teach runs on software licences we provide for the program duration, or on industry tools like Blender and DaVinci Resolve.",
      },
      {
        q: "How flexible is the schedule?",
        a: "Because all sessions are 1:1 with your mentor, you can book review slots that fit your working hours or college schedule.",
      },
    ],
  },
  {
    category: "Placement",
    items: [
      {
        q: "Do you offer placement support?",
        a: "Yes. For 12 months after graduation you get portfolio polishing, mock technical interviews, studio introductions, and hiring briefs. This is support, not a guarantee of a job.",
      },
      {
        q: "Who hires from here?",
        a: "Top animation and VFX houses, tech product companies, jewellery ateliers, game studios, and advertising agencies across India and globally.",
      },
    ],
  },
];

export const values = [
  {
    title: "1:1 Dedicated Mentorship",
    body: "Learn directly from working professionals with personalized 1-on-1 feedback, tailored pacing, and studio-grade critique.",
  },
  {
    title: "Live Projects with Real Companies",
    body: "Work on cutting-edge skills with hands-on training and live project briefs from industry partners.",
  },
  {
    title: "Placement Support",
    body: "Get personalized career guidance, interview preparation, and direct connections with 50+ hiring partner studios.",
  },
  {
    title: "AI-Powered Workflows",
    body: "Next-generation creative toolchains integrating intelligent systems and generative AI directly into your production pipeline.",
  },
];

export const timeline = [
  {
    year: "2014",
    event: "Two animators start 1:1 masterclasses out of a rented edit suite.",
  },
  {
    year: "2017",
    event: "Over 50 mentees graduate and step into leading studios within a quarter.",
  },
  {
    year: "2019",
    event: "Jewellery CAD launches with a working master bench jeweller as 1:1 mentor.",
  },
  {
    year: "2021",
    event: "Studio floor expands with dedicated 1:1 critique suites and render workstations.",
  },
  { year: "2023", event: "AR/VR, Spatial Computing and Game Dev added on live client briefs." },
  {
    year: "2026",
    event: "18 creative disciplines, 50+ industry mentors, 3,000+ students mentored.",
  },
];

export const alumniAchievements = [
  {
    name: "Ananya Rao",
    photo: "AR",
    course: "3D Animation & VFX Pro",
    prevRole: "Fresh Graduate",
    currentRole: "Junior Animator",
    company: "Prana Studios",
    package: "6 LPA",
  },
  {
    name: "Vikram Sethi",
    photo: "VS",
    course: "UI/UX Design Professional",
    prevRole: "Graphic Designer",
    currentRole: "Product Designer",
    company: "Swiggy Design",
    package: "12 LPA",
  },
  {
    name: "Farhan Qureshi",
    photo: "FQ",
    course: "VFX Compositing Masterclass",
    prevRole: "Freelancer",
    currentRole: "Compositing Artist",
    company: "Dneg",
    package: "8 LPA",
  },
  {
    name: "Preeti Menon",
    photo: "PM",
    course: "Jewellery CAD Professional",
    prevRole: "Student",
    currentRole: "CAD Designer",
    company: "Tanishq",
    package: "7.5 LPA",
  },
  {
    name: "Sana Fernandes",
    photo: "SF",
    course: "Game Design & Dev",
    prevRole: "IT Professional",
    currentRole: "Game Developer",
    company: "Zynga",
    package: "14 LPA",
  },
  {
    name: "Rohan Sharma",
    photo: "RS",
    course: "Motion Graphics & 3D",
    prevRole: "Video Editor",
    currentRole: "Motion Designer",
    company: "JioCinema",
    package: "10 LPA",
  },
];

export type SuccessStory = {
  id: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  location: string;
  rating: number;
  prevSalary: string;
  currentSalary: string;
  salaryHike: string;
  course: string;
  courseDuration: string;
  journey: string;
  achievement: string;
  skills: string[];
  quote: string;
  portfolioUrl?: string;
};

export const successStories: SuccessStory[] = [
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    initials: "PS",
    role: "UI/UX Designer",
    company: "Infosys",
    location: "Bangalore, India",
    rating: 5,
    prevSalary: "₹3.5 LPA",
    currentSalary: "₹12 LPA",
    salaryHike: "242% Salary Hike",
    course: "UI/UX & Product Design Pro",
    courseDuration: "6 Months",
    journey: "Beginner to Senior UI/UX Specialist",
    achievement: "Promoted to Lead UX Designer within 8 months",
    skills: [
      "Figma",
      "Adobe XD",
      "Prototyping",
      "User Research",
      "Design Systems",
      "Usability Testing",
    ],
    quote:
      "DesignPhoenix completely transformed my design thinking. The 1:1 mentorship from active product design leads gave me the real portfolio pieces I needed to crack the Infosys Senior UI role. The mock design challenges and design system reviews were invaluable.",
  },
  {
    id: "rahul-kumar",
    name: "Rahul Kumar",
    initials: "RK",
    role: "3D Character Animator",
    company: "Green Gold Animation",
    location: "Hyderabad, India",
    rating: 5,
    prevSalary: "₹2.8 LPA",
    currentSalary: "₹10 LPA",
    salaryHike: "257% Salary Hike",
    course: "3D Character Animation Masterclass",
    courseDuration: "12 Months",
    journey: "Student to Studio Feature Animator",
    achievement: "Animated on Chhota Bheem & Global Studio Series",
    skills: [
      "Autodesk Maya",
      "Blender",
      "Character Rigging",
      "Lip Sync",
      "Body Mechanics",
      "Acting for Animators",
    ],
    quote:
      "Having a dedicated industry mentor critique my keyframe curves frame-by-frame made all the difference. I went from struggling with simple walk cycles to animating full acting scenes that studios hired me for on the spot.",
  },
  {
    id: "sneha-patel",
    name: "Sneha Patel",
    initials: "SP",
    role: "Game Designer & Dev",
    company: "Ubisoft",
    location: "Pune, India",
    rating: 5,
    prevSalary: "₹4.0 LPA",
    currentSalary: "₹18 LPA",
    salaryHike: "350% Salary Hike",
    course: "Game Design & Development Pro",
    courseDuration: "12 Months",
    journey: "Career Switcher to AAA Game Developer",
    achievement: "Lead Gameplay Scripter on AAA Ubisoft Project",
    skills: [
      "Unity",
      "Unreal Engine 5",
      "C#",
      "C++",
      "Level Design",
      "Gameplay Ability System (GAS)",
    ],
    quote:
      "The 1:1 code reviews and level blockout critiques pushed me to build a playable vertical slice that stood out during the Ubisoft technical interview rounds. Transitioning from IT support to AAA games was a dream come true.",
  },
  {
    id: "arjun-nair",
    name: "Arjun Nair",
    initials: "AN",
    role: "Senior Motion Designer",
    company: "Freelance / Studio X",
    location: "Mumbai, India",
    rating: 5,
    prevSalary: "₹3.0 LPA",
    currentSalary: "₹15 LPA",
    salaryHike: "400% Salary Hike",
    course: "Motion Graphics & 3D Design",
    courseDuration: "6 Months",
    journey: "Junior Video Editor to High-Ticket Motion Artist",
    achievement: "Designed Commercial Idents for JioCinema & Global Brands",
    skills: [
      "After Effects",
      "Cinema 4D",
      "Redshift",
      "Kinetic Typography",
      "MoGraph Cloner",
      "Audio Syncing",
    ],
    quote:
      "The graph editor easing techniques and 3D Cinema 4D procedural cloner training completely elevated the caliber of my work. I now command premium international freelance rates and direct commercial brand identities.",
  },
  {
    id: "kavya-reddy",
    name: "Kavya Reddy",
    initials: "KR",
    role: "Senior Product Designer",
    company: "Flipkart",
    location: "Bengaluru, India",
    rating: 5,
    prevSalary: "₹5.0 LPA",
    currentSalary: "₹22 LPA",
    salaryHike: "340% Salary Hike",
    course: "UI/UX & Product Strategy Masterclass",
    courseDuration: "6 Months",
    journey: "Graphic Designer to Lead Product Strategist",
    achievement: "Leading Core Mobile App Checkout UX at Flipkart",
    skills: [
      "Figma Variables",
      "Design Systems",
      "Usability Testing",
      "Framer",
      "A/B Testing",
      "Product Strategy",
    ],
    quote:
      "The depth of design systems thinking, variable token architecture, and 1:1 portfolio preparation helped me transition from a junior visual designer to leading core checkout flows at Flipkart.",
  },
  {
    id: "vikram-singh",
    name: "Vikram Singh",
    initials: "VS",
    role: "VFX Compositor",
    company: "Red Chillies VFX",
    location: "Mumbai, India",
    rating: 5,
    prevSalary: "₹3.2 LPA",
    currentSalary: "₹14 LPA",
    salaryHike: "337% Salary Hike",
    course: "VFX & Visual Effects Studio Masterclass",
    courseDuration: "12 Months",
    journey: "Roto Artist to Feature Film Compositor",
    achievement: "Composited Shots on 10+ Major Bollywood Blockbusters",
    skills: [
      "Nuke",
      "Mocha Pro",
      "Deep Compositing",
      "Houdini FX",
      "ACES Color Pipeline",
      "Clean Plating",
    ],
    quote:
      "From green screen extraction to multi-layer deep compositing and camera projection, the 1:1 mentorship from film compositors prepared me directly for the high standards of Bollywood visual effects.",
  },
];

export const painPoints = [
  {
    icon: "Repeat",
    title: "Stuck in endless tutorial loops?",
    description:
      "Watching endless passive videos without structured feedback leaves your craft unfocused and your progress stalled.",
  },
  {
    icon: "Layers",
    title: "No real-world studio portfolio?",
    description:
      "Generic tutorial copies get ignored by hiring leads. You need production-grade, client-ready case studies to stand out.",
  },
  {
    icon: "Compass",
    title: "Confused about where to start?",
    description:
      "Overwhelmed by too many tools and conflicting advice. Get a personalized roadmap tailored to your specific creative goals.",
  },
  {
    icon: "UserCheck",
    title: "Lost in crowded classrooms?",
    description:
      "Batch lectures leave zero room for individual questions. Get dedicated 1-on-1 live screen-share reviews from active studio leads.",
  },
  {
    icon: "Cpu",
    title: "Struggling with complex pipelines?",
    description:
      "Master modern production tools — Unreal Engine 5, Maya, Blender, Figma, Nuke, Houdini, Premiere Pro, and Generative AI.",
  },
  {
    icon: "TrendingUp",
    title: "Unsure how to land studio roles?",
    description:
      "From showreel curation and resume tuning to mock studio interviews, get personalized placement support.",
  },
];

export const audienceFit = {
  forYou: [
    "A beginner wanting clear, structured 1-on-1 guidance into creative & AVGC industries",
    "A career switcher aiming for roles in UI/UX, VFX, 3D, Gaming & Animation",
    "A working designer or artist wanting to upskill in Unreal Engine 5, AI & 3D workflows",
  ],
};

/** Rows of the homepage comparison table. */
export const learningComparison = [
  {
    aspect: "Class size",
    typical: "Large batches, or no live class",
    ours: "1:1 with a dedicated mentor",
  },
  {
    aspect: "Feedback",
    typical: "Occasional or general",
    ours: "Personal critique from a working professional",
  },
  { aspect: "Projects", typical: "Mostly set exercises", ours: "3–5 portfolio projects" },
  {
    aspect: "Schedule",
    typical: "Fixed timetable, or on your own",
    ours: "Planned around you",
  },
  {
    aspect: "Outcome",
    typical: "Certificate",
    ours: "Portfolio, certificate and placement support",
  },
];

export const curriculumHighlights = [
  {
    module: "Week 01 - 04 : Module 01",
    title: "Creative Foundations & Visual Grammar",
    description:
      "Master composition, visual hierarchy, lighting principles, anatomy, color theory, and industry design thinking backwards from client briefs.",
    topics: [
      "Design Thinking & Problem Deconstruction",
      "Anatomy, Form, Composition & Light",
      "Visual Hierarchy & Storyboarding",
      "Deconstructing Commercial Studio Standards",
    ],
  },
  {
    module: "Week 05 - 12 : Module 02",
    title: "Mastering Studio-Grade Tool Pipelines",
    description:
      "Dive deep into industry software with 1:1 live hands-on workflows — Figma, Maya, Blender, Unreal Engine 5, Nuke, Houdini, and Substance Painter.",
    topics: [
      "Complete Tool Architecture & Shortcuts",
      "Non-Destructive Workflows & Node Pipelines",
      "Asset Creation, Shading & Multi-Pass Rendering",
      "Real-Time Optimization & Engine Integration",
    ],
  },
  {
    module: "Week 13 - 20 : Module 03",
    title: "Live Client Projects & Complex Productions",
    description:
      "Execute simulated agency and studio briefs with real-world constraints, iterative client reviews, and direct 1:1 mentor art direction.",
    topics: [
      "Real-World Production Scenarios",
      "Cross-Disciplinary Team Integration",
      "Advanced Problem Solving & Edge Cases",
      "Quality Benchmarking Against Global Studios",
    ],
  },
  {
    module: "Week 21 - 24 : Module 04",
    title: "Portfolio Showreel & Placement Launchpad",
    description:
      "Refine and package your signature case studies, build an interactive showreel, pass mock studio technical interviews, and negotiate offers.",
    topics: [
      "1:1 Showreel / Portfolio Art Direction",
      "Studio Technical Test Preparation",
      "Resume & LinkedIn Recruiter Optimization",
      "Mock Interviews & Salary Negotiation",
    ],
  },
];
