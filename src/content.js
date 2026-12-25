export const site = {
  name: 'Daniyal Siddiquie',
  headline: 'B.S. in Mechanical Engineering @ Georgia Tech',
  location: 'Atlanta, GA',
  email: 'dsiddiquie6@gatech.edu',
  personalEmail: 'dani.siddiquie@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daniyal-siddiquie-760a392a9',
  linkedinLabel: 'linkedin.com/in/daniyal-siddiquie-760a392a9',
  github: 'https://github.com/DaniSid8002',
  githubLabel: 'github.com/DaniSid8002',
  photo: 'images/portrait.jpg',
  photoAlt: 'Portrait of Daniyal Siddiquie',
  featured: ['fatigue-cycle-counting', 'scotch-yoke', 'ftc-robotics'],
}

export const about = {
  paragraphs: [
    'I am a mechanical engineering student at the Georgia Institute of Technology, and I plan to minor in Robotics and AI/ML. I am interested in robotics, intelligent systems, and human-centered technology. I am a member of ASME, with experience in robotics, STEM outreach, leadership, and programming.',
    'I like building technology that can make a real difference. I am looking for research, technical, and collaborative opportunities where I can learn and contribute.',
  ],
  facts: [
    { value: '3.61', label: 'GPA at Georgia Tech' },
    { value: '2029', label: 'Expected graduation' },
    { value: '10+', label: 'Engineering projects' },
  ],
  connect:
    'Feel free to reach out if you want to talk about engineering, robotics, AI, or emerging technology.',
  languages: [
    'English, native or bilingual proficiency',
    'Urdu, limited working proficiency',
    'Spanish, limited working proficiency',
  ],
}

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'cad', label: 'CAD/Mechanical' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'software', label: 'Software/AI' },
  { id: 'team', label: 'Team' },
]

export const projects = [
  {
    slug: 'scotch-yoke',
    title: 'Scotch Yoke Mechanism',
    meta: 'ME 1670 individual project, Fall 2026',
    filters: ['cad'],
    topics: ['Mechanisms', '3D printing'],
    skills: ['SolidWorks', 'SLS nylon printing', 'Rapid prototyping', 'Dial calipers', 'Engineering drawings', 'Mechanism design'],
    lessons: [
      'A drive pin that prints 0.008 in undersize can leave play in the slot, so the printed pin has to be measured before the fit is accepted.',
      'Most of the checked widths, holes, and diameters printed slightly under the drawing, while the yoke and disk thicknesses printed slightly over.',
    ],
    cardImage: {
      src: 'images/scotch-yoke-assembled.jpg',
      alt: 'Assembled SLS nylon Scotch yoke mechanism on a wood table',
    },
    summary:
      'I designed a Scotch yoke in SolidWorks, printed it in SLS nylon, and measured the printed parts with dial calipers. The mechanism turns continuous rotation into straight-line motion.',
    cards: [
      {
        title: 'Problem',
        body: [
          'The project asked for a working device with moving parts that converts continuous rotation into back-and-forth linear motion. A Scotch yoke does that with a crank, a pin, and a slotted yoke. The same motion is used in valve actuators, high-pressure pumps, and some internal combustion engines.',
        ],
      },
      {
        title: 'My role',
        body: [
          'This was my individual ME 1670 project. I chose the mechanism, sketched the concepts, modeled the parts in SolidWorks, set the SLS nylon design rules, made the drawings, printed the parts, and measured them.',
        ],
      },
      {
        title: 'Movement 93',
        body: [
          'I based the mechanism on Movement 93 in Henry T. Brown’s 507 Mechanical Movements. A crank pin works in the slot of a yoke, so the yoke travels in a straight line while the crank turns. I drew three concept sketches, then a final sketch that labels the crank wheel, the 3 mm dowel drive pin, the slotted yoke, the guide track, the dowel axle, the base plate, and the M3 mounting holes.',
        ],
      },
      {
        title: 'Function tree',
        body: [
          'I mapped each function to a part before modeling. The crank wheel accepts the rotary input and carries torque to the pin, and a dowel axle supports the wheel. The drive pin sits 0.30 in off center, pushes on the transverse slot, and turns that force into yoke travel. The yoke arms ride in the base guide track, and two upright brackets keep the yoke on one line. Four M3 holes fasten the base.',
        ],
      },
      {
        title: 'SLS nylon rules',
        body: [
          'SLS nylon set the clearances. Pivot holes have 0.3 mm radial clearance so the parts can turn and do not fuse during printing or assembly. The track has 0.5 mm clearance on each side of the yoke. Walls are 3.0 mm. M3 holes and internal pockets are at least 3.25 mm so leftover powder can be cleared. Smaller features stay at least 1.5 mm thick so they survive printing and assembly.',
        ],
      },
      {
        title: 'CAD sizes',
        body: [
          'I modeled the crank wheel, slot yoke, and base plate in SolidWorks. The crank wheel is 1.18 in across and 0.12 in thick, with a 0.20 in drive pin. The slot yoke is 2.76 in tall, 2.20 in from arm to arm, and 0.20 in thick. The base plate is 2.56 in wide and 2.95 in long, with 0.13 in mounting holes and a 0.39 in slot.',
        ],
      },
      {
        title: 'Drawings',
        body: [
          'I made a dimensioned drawing of the base plate, the crank wheel, and the slot yoke, and an assembly drawing with item balloons. The drawing dimensions are in inches, and those drawing sizes are the nominal values in the measurement table.',
        ],
      },
      {
        title: 'Print and measure',
        body: [
          'The parts were printed in SLS nylon. I measured 11 features with dial calipers and compared each one with the CAD size. The table below lists the drawing size, the measured size, and the difference for the base, the yoke, and the crank wheel.',
        ],
      },
      {
        title: 'Result',
        body: [
          'Every checked feature stayed within 0.008 in of the drawing. Most of the widths, lengths, holes, and diameters printed slightly under the CAD model. The yoke thickness measured 0.201 in against 0.20 in, and the disk thickness measured 0.1205 in against 0.12 in. The printed parts assembled into a working mechanism.',
        ],
      },
      {
        title: 'Drive pin fit',
        body: [
          'The drive pin was the fit that showed up in use. It measured 0.192 in against the 0.20 in drawing size. That 0.008 in undersize left friction and side play in the transverse slot, while the other checked features stayed close enough for the mechanism to run.',
        ],
      },
      {
        title: 'What I would change',
        body: [
          'I would increase the drive pin from 0.20 in to at least 0.210 in so the slot has a better sliding fit. I would also replace the printed pivot points with M4 socket head screws from McMaster-Carr, so the joints wear less and turn more smoothly.',
        ],
      },
      {
        title: 'What stayed usable',
        body: [
          'The slight under and over sizes had little effect on the rigidity of the rest of the mechanism. The design printed well in SLS nylon, and the parts still assembled and moved. The pin fit is the change that would matter on the next print.',
        ],
      },
    ],
    measurements: [
      ['Base width', '2.56', '2.552', '-0.008'],
      ['Base length', '2.95', '2.947', '-0.003'],
      ['M3 hole diameter', '0.13', '0.124', '-0.006'],
      ['Base slot width', '0.39', '0.384', '-0.006'],
      ['Yoke height', '2.76', '2.752', '-0.008'],
      ['Yoke arm-to-arm', '2.20', '2.193', '-0.007'],
      ['Yoke thickness', '0.20', '0.201', '+0.001'],
      ['Wheel diameter', '1.18', '1.174', '-0.006'],
      ['Disk thickness', '0.12', '0.1205', '+0.0005'],
      ['Drive pin diameter', '0.20', '0.192', '-0.008'],
      ['Pin offset', '0.30', '0.299', '-0.001'],
    ],
    images: [
      { src: 'images/scotch-yoke-concept-1.jpg', alt: 'Hand sketch of Scotch yoke concept 1', caption: 'Concept 1' },
      { src: 'images/scotch-yoke-concept-2.jpg', alt: 'Hand sketch of Scotch yoke concept 2', caption: 'Concept 2' },
      { src: 'images/scotch-yoke-concept-3.jpg', alt: 'Hand sketch of Scotch yoke concept 3', caption: 'Concept 3' },
      { src: 'images/scotch-yoke-final-sketch.jpg', alt: 'Final design sketch of the Scotch yoke, with the crank wheel, drive pin, slotted yoke, and base plate labeled', caption: 'Final concept sketch' },
      { src: 'images/scotch-yoke-function-tree.jpg', alt: 'Function tree mapping the crank wheel, drive pin, slotted yoke, base plate, and fasteners', caption: 'Function tree' },
      { src: 'images/scotch-yoke-crank-cad.jpg', alt: 'SolidWorks model of the crank wheel with an offset drive pin', caption: 'Crank wheel' },
      { src: 'images/scotch-yoke-slot-yoke-cad.jpg', alt: 'SolidWorks model of the slot yoke', caption: 'Slot yoke' },
      { src: 'images/scotch-yoke-base-cad.jpg', alt: 'SolidWorks model of the base plate with two upright brackets', caption: 'Base plate' },
      { src: 'images/scotch-yoke-cad-assembly.jpg', alt: 'CAD assembly of the Scotch yoke with a bill of materials', caption: 'CAD assembly' },
      { src: 'images/scotch-yoke-base-drawing.jpg', alt: 'Dimensioned drawing of the base plate, dimensions in inches', caption: 'Base plate drawing' },
      { src: 'images/scotch-yoke-crank-drawing.jpg', alt: 'Dimensioned drawing of the crank wheel, dimensions in inches', caption: 'Crank wheel drawing' },
      { src: 'images/scotch-yoke-drawing.jpg', alt: 'Dimensioned drawing of the slot yoke, dimensions in inches', caption: 'Yoke drawing' },
      { src: 'images/scotch-yoke-assembly-drawing.jpg', alt: 'Assembly drawing of the Scotch yoke with item balloons', caption: 'Assembly drawing' },
      { src: 'images/scotch-yoke-printed-base.jpg', alt: 'SLS nylon base plate', caption: 'Printed base plate' },
      { src: 'images/scotch-yoke-printed-crank.jpg', alt: 'SLS nylon crank wheel with drive pin', caption: 'Printed crank wheel' },
      { src: 'images/scotch-yoke-printed-yoke.jpg', alt: 'SLS nylon slot yoke', caption: 'Printed yoke' },
      { src: 'images/scotch-yoke-assembled.jpg', alt: 'Assembled SLS nylon Scotch yoke mechanism', caption: 'Assembled mechanism' },
    ],
  },
  {
    slug: 'ftc-robotics',
    title: 'FTC Robotics',
    meta: 'Teams 22012 and 31000, 2022 to present',
    filters: ['cad', 'electronics', 'team'],
    topics: ['Robots', 'Fabrication'],
    skills: ['Onshape', 'Fusion 360', '3D printing', 'Rapid prototyping', 'Mechanical building', 'Wiring', 'Subsystem integration'],
    lessons: [
      'A broken hook or outtake has to be repaired before the next match.',
      'Team awards and drivetrain numbers are team results. My own work was building, wiring, integration, and the launcher CAD.',
    ],
    cardImage: {
      src: 'images/ftc-decode-cad.jpg',
      alt: 'Team CAD model of the Decode FTC robot',
    },
    summary:
      'I work with FTC teams 22012 and 31000. On team 22012 I build, fabricate, wire, and integrate robot subsystems, and I help with CAD and design ideas.',
    role: 'On team 22012 I work with teammates on mechanical building, fabrication, wiring, and subsystem integration, with some CAD and brainstorming. The drivetrain, virtual four-bar, and cycle-time numbers below are team results.',
    process: [
      'I modeled an early prototype of the paper airplane launching mechanism in Onshape.',
      'At an Into the Deep meet, I repaired the broken hook and part of the outtake bucket before the next match.',
      'The team’s first drivetrain model in Fusion 360 grew into a full robot with linear slides. I modeled the launcher study in Onshape.',
    ],
    result:
      'These are team results. The team qualified for the FTC World Championship and earned the 1st Place Control Award and the 3rd Place Inspire Award at State. On the Into the Deep robot, the team used a 14 x 14 in belted drivetrain. Faster motors raised the top speed to about 70 in/s. The intake and outtake used a coaxial virtual four-bar that rotates on two axes. A motor change cut the sample cycle time from 10 seconds to 7 seconds.',
    images: [
      { src: 'images/ftc-rookie-robot.jpg', alt: 'Rookie season FTC robot, team 22012', caption: 'Rookie season robot (team)' },
      { src: 'images/ftc-into-the-deep-robot.jpg', alt: 'Person repairing an FTC robot with pocketed metal side plates', caption: 'Into the Deep robot (team)' },
      { src: 'images/ftc-decode-cad.jpg', alt: 'Team CAD model of the Decode robot', caption: 'Decode robot (team CAD)' },
      { src: 'images/ftc-launcher-prototype.jpg', alt: 'Onshape model of an early paper airplane launcher prototype', caption: 'Launcher prototype (my CAD)' },
      { src: 'images/ftc-launcher-study.jpg', alt: 'Onshape screenshot of the plane launcher study', caption: 'Launcher study (my CAD)' },
      { src: 'images/ftc-into-the-deep-robot.jpg', alt: 'Repairing the FTC robot between matches', caption: 'Repairing the robot between matches' },
      { src: 'images/ftc-cnc-side-plates.jpg', alt: 'CNC side plates on the Into the Deep robot, pocketed to save weight', caption: 'CNC side plates, pocketed to save weight' },
      { src: 'images/ftc-four-bar-cad.jpg', alt: 'Team CAD of the virtual four-bar intake', caption: 'Virtual four-bar (team CAD)' },
      { src: 'images/ftc-first-drivetrain.jpg', alt: 'Fusion 360 model of the first team drivetrain', caption: 'First drivetrain (team)' },
      { src: 'images/ftc-state-robot-cad.jpg', alt: 'Team CAD model of the state robot', caption: 'State robot (team)' },
    ],
  },
  {
    slug: 'casio-sunglasses',
    title: 'Casio-Inspired Sunglasses',
    meta: 'ME 1670 five-person team project, Fall 2026',
    filters: ['cad', 'team'],
    topics: ['Product design', 'Drawings', 'Surface modeling'],
    skills: ['SolidWorks drawings', 'Assembly drawings', 'Engineering drawings', 'Surface modeling', 'Knurling', 'SolidWorks Visualize', 'GD&T'],
    lessons: [
      'The folded position belongs on the assembly drawing, because the sunglasses have to store with the arms closed.',
      'The case top and bottom close cleanly when the wall thickness and the hinge tab are both dimensioned.',
      'The knurl has to follow the curved lid and sit flush with the shell so it stays usable as a grip.',
    ],
    cardImage: {
      src: 'images/casio-product-views.jpg',
      alt: 'Team renders of the sunglasses from the front, an angle, and the side',
    },
    coverImage: {
      src: 'images/casio-product-views.jpg',
      alt: 'Team renders of the sunglasses from the front, an angle, and the side',
    },
    coverContain: true,
    notice:
      'Student concept for ME 1670. Not affiliated with Casio.',
    summary:
      'I drew the sunglasses assembly, the case, the strap, and the strap adjuster, and I modeled a knurled grip on the case lid. Our five-person ME 1670 team designed the pair as a Casio F91W accessory, with a target price under $50.',
    cards: [
      {
        title: 'Problem',
        body: [
          'The brief asked for sunglasses a working adult could wear every day and buy for under $50. The pair had to be durable, comfortable for all-day wear, and provide UV protection. It also had to read as a Casio product: simple, low-profile, and close to the F91W materials, including polyurethane and stainless steel.',
        ],
      },
      {
        title: 'My role',
        body: [
          'I made the open and folded assembly drawings, the exploded assembly, and the exploded views of both cases. I also drew the case top, case bottom, strap, and strap adjuster, and I designed and rendered the knurled grip on the case lid.',
        ],
      },
      {
        title: 'Assembly drawings',
        body: [
          'I made the assembly drawings that show how the sunglasses are used. One drawing shows the arms open, and one shows the arms folded for storage. The exploded assembly separates the frame, bridge, end pieces, hinges, temples, nose pads, arms, and the two Phillips head screws.',
        ],
      },
      {
        title: 'Rectangular case',
        body: [
          'The rectangular case is a low-profile shell. The top and the bottom are each 12.01 in long, 3.62 in wide, and 1.97 in tall, with 0.20 in walls. A 1.97 in notch in the top matches a 1.97 in hinge tab on the bottom, and section A-A shows the R.20 radius on that tab. The case is injection-molded resin with filleted corners.',
        ],
      },
      {
        title: 'Second case',
        body: [
          'Case 2 is a two-piece oval case, and I drew its exploded view as a bottom and a top. The shell is a symmetrical oval, about 110 mm by 295 mm by 88 mm, with a 2 mm wall and filleted transitions. The rear hinge keeps the outside of the case continuous.',
        ],
      },
      {
        title: 'Strap',
        body: [
          'The strap uses the U-shaped profile of the Casio F-line band. It is 6.89 in wide and 4.80 in deep, with 6.09 in between the end features and a 0.59 in height. Section E-E shows the rounded cross sections, and the end connectors are dimensioned at both ends. The strap is molded polyurethane, matching the F91W band.',
        ],
      },
      {
        title: 'Strap adjuster',
        body: [
          'The adjuster is 1.02 in by 0.71 in and 0.14 in thick, with two slots and R.04 fillets so the strap can be tightened. The rounded slot fillets let the strap slide without snagging. It is molded polyurethane, the same material family as the strap and the F91W band.',
        ],
      },
      {
        title: 'Knurled grip',
        body: [
          'On the case lid I modeled a partial knurl that follows the curved top. The form uses a 3D curve, sweeps, surface offsets, and a boundary surface, and the border sits flush with the shell. I rendered the grip in SolidWorks Visualize. The knurl gives a finger hold for opening and carrying the case.',
        ],
      },
      {
        title: 'Casio reference',
        body: [
          'The team used the F91W as the reference. The watch case is 38.2 by 35.2 by 8.5 mm, with a polyurethane case and band and a stainless steel caseback. The sunglasses carry that over with a black frame and clipped corners. The arms fold through 42 degrees and 90 degrees, the nose pads are rounded, and the temple tips curve behind the ears.',
        ],
      },
      {
        title: 'Team parts',
        body: [
          'Teammates developed the frame, hinges, temples, display stand, and the other case parts. My assembly drawings show those parts open and folded. The folded position is on the drawing because the sunglasses have to store with the arms closed.',
        ],
      },
      {
        title: 'Drawing set',
        body: [
          'The set includes the open and folded assemblies, the exploded assembly, the case top and bottom drawings, the strap and adjuster drawings, and exploded views of both cases. Those drawings are the record of how the parts fit and how the sunglasses store.',
        ],
      },
      {
        title: 'Result',
        body: [
          'The knurled lid grip is shown in the SolidWorks Visualize renders, including the close-up, the isolated grip, and the case-top view. The grip sits on the curved lid and gives a hold when the case is opened or carried in a bag or a pocket.',
        ],
      },
    ],
    images: [
      { src: 'images/casio-product-views.jpg', alt: 'Team render showing front, angled, and side views of the sunglasses', caption: 'Product views (team render)' },
      { src: 'images/casio-mannequin.jpg', alt: 'Team render of the sunglasses on a mannequin', caption: 'On mannequin (team render)' },
      { src: 'images/casio-assembly-drawing.jpg', alt: 'Assembly drawing of the sunglasses with default configuration views', caption: 'Assembly, open (my drawing)' },
      { src: 'images/casio-assembly-folded.jpg', alt: 'Assembly drawing of the sunglasses with the arms folded', caption: 'Assembly, arms folded (my drawing)' },
      { src: 'images/casio-exploded-assembly.jpg', alt: 'Exploded assembly drawing of the sunglasses', caption: 'Exploded assembly (my drawing)' },
      { src: 'images/casio-strap-drawing.jpg', alt: 'Dimensioned drawing of the sunglass strap', caption: 'Strap (my drawing)' },
      { src: 'images/casio-strap-adjuster-drawing.jpg', alt: 'Dimensioned drawing of the strap adjuster', caption: 'Strap adjuster (my drawing)' },
      { src: 'images/casio-case-render.jpg', alt: 'Team render of the closed and open sunglasses case', caption: 'Case (team render)' },
      { src: 'images/casio-case-top-drawing.jpg', alt: 'Dimensioned drawing of the sunglass case top', caption: 'Case top (my drawing)' },
      { src: 'images/casio-case-bottom-drawing.jpg', alt: 'Dimensioned drawing of the sunglass case bottom', caption: 'Case bottom (my drawing)' },
      { src: 'images/casio-case-exploded.jpg', alt: 'Exploded view drawing of sunglasses case 1', caption: 'Case 1 exploded (my drawing)' },
      { src: 'images/casio-case2-exploded.jpg', alt: 'Exploded view drawing of sunglasses case 2', caption: 'Case 2 exploded (my drawing)' },
      { src: 'images/casio-grip-close.jpg', alt: 'Close-up render of the knurled grip on the curved case lid', caption: 'Knurl close-up (my render)' },
      { src: 'images/casio-grip-isolated.jpg', alt: 'Isolated render of the knurled lid grip', caption: 'Isolated grip (my render)' },
      { src: 'images/casio-grip-full.jpg', alt: 'Render of the knurled grip form', caption: 'Lid grip form (my render)' },
      { src: 'images/casio-grip-top.jpg', alt: 'Side render of the knurled case-top grip', caption: 'Case-top grip (my render)' },
    ],
  },
  {
    slug: 'tornado-detection',
    title: 'Tornado Detection AI',
    meta: '2024 to 2026, in development',
    filters: ['software'],
    topics: ['Radar', 'CNN'],
    skills: ['Python', 'CNN', 'LSTM', 'Streamlit', 'Data pipelines'],
    lessons: [
      'A CNN can read the shape of a radar image, and an LSTM can follow how that shape changes over time.',
      'An unfinished model should not report an accuracy it has not measured.',
    ],
    summary:
      'I am building a tornado detection system that uses hybrid CNN and LSTM models on more than 100 GB of NEXRAD Level II radar data.',
    role: 'I am building the models and a Streamlit dashboard in Python that shows live telemetry from the data pipeline.',
    process: [
      'The system uses hybrid CNN and LSTM models on NEXRAD Level II radar data. The radar archive is more than 100 GB.',
      'I built a real-time data pipeline and a dashboard in Python and Streamlit so the live telemetry can be watched while a case is processed.',
      'The project is still in development, and the model repository is private.',
    ],
    result: 'The project is still in development. A measured accuracy is not available yet.',
    program: {
      title: 'What the system is for',
      intro:
        'The system is meant to read weather radar and flag signs of a tornado, then show the pipeline status while a case is processed.',
      points: [
        'A CNN can look at the shape of the radar image, and an LSTM can follow how that shape changes over time.',
        'The dashboard is meant to show live telemetry from the data pipeline during a run.',
        'A measured accuracy is not available yet, so none is reported on this page.',
      ],
    },
    images: [],
  },
  {
    slug: 'orp-sensor',
    title: 'ORP Salt Concentration Sensor',
    meta: '2024 to 2025',
    filters: ['electronics'],
    topics: ['Sensors', 'Calibration'],
    skills: ['Arduino', 'Galvanic cell', 'Calibration', 'Polynomial fitting'],
    lessons: [
      'A straight-line conversion was not enough for this probe, so the later readout uses a fourth-order fit.',
      'The fit is valid only inside the calibrated voltage range of 0.166 to 0.240 V.',
    ],
    cardImage: {
      src: 'images/orp-probe-circuit.jpg',
      alt: 'ORP probe, Arduino, breadboard, and calibration cups on a table',
    },
    summary:
      'I built an oxidation-reduction potential galvanic cell and used an Arduino UNO to estimate sodium chloride concentration from 0 to 5,000 ppm.',
    role: 'I built the probe, wired the circuit, wrote the code, and calibrated the sensor against standard solutions with a fourth-order polynomial fit. I also wrote a 32-page engineering design log.',
    process: [
      'The probe is a galvanic cell with copper and silver wire and a CuSO4 salt bridge.',
      'The signal chain is the galvanic cell, then Arduino 10-bit analog input, voltage, the polynomial model, ppm, and an LED range.',
      'I calibrated the sensor against 11 NaCl standards from 0 to 5,000 ppm in 500 ppm steps.',
      'The Arduino lights an LED for the concentration range and prints the reading as it runs.',
      'The Arduino sketches for this readout are in a private repository. The later sketch reads the sensor, converts the reading to ppm, and lights an LED for the matching range.',
    ],
    program: {
      title: 'What the Arduino program does',
      intro:
        'The Arduino program runs on the board with the probe. It reports the concentration on the serial monitor and with LEDs.',
      points: [
        'It reads the analog sensor, then converts the 10-bit reading to volts with volts = reading × 5.0 / 1023.',
        'The later version applies the fourth-order calibration model and prints the sensor reading, the voltage, and the ppm value.',
        'A green LED marks 0 to 1,000 ppm, a red LED marks 1,000.1 to 2,500 ppm, and a blue LED marks 2,500.1 to 5,000 ppm. Outside those ranges the LEDs turn off.',
        'An earlier version of the same sketch read a different analog pin and used a straight-line conversion, p = 50000v − 68000, before the polynomial fit.',
      ],
    },
    result:
      'The conversion model is p = -273086214v^4 + 216825407v^3 - 63372769v^2 + 8135828v - 388707, where v is volts and p is ppm NaCl. It is valid only within the calibrated range of 0.166 to 0.240 V.',
    images: [
      { src: 'images/orp-probe-circuit.jpg', alt: 'Probe and circuit for the ORP salt sensor', caption: 'Probe and circuit' },
      { src: 'images/orp-calibration-chart.jpg', alt: 'Calibration chart of NaCl concentration in ppm against voltage', caption: 'Measured calibration data' },
    ],
  },
  {
    slug: 'force-mass-sensor',
    title: 'Force and Mass Sensing Device',
    meta: 'Science Olympiad Detector Building, 2023 to 2024',
    filters: ['electronics'],
    topics: ['Sensors', 'Mass sensing'],
    skills: ['Force-sensitive resistor', 'Voltage divider', 'Arduino', 'Threshold LEDs'],
    lessons: [
      'A force-sensitive resistor needs a voltage divider before the Arduino can read the force as a voltage.',
      'Threshold LEDs show the mass range without reading the serial monitor.',
    ],
    cardImage: {
      src: 'images/force-sensor-setup.jpg',
      alt: 'Force-sensitive resistor, breadboard, and Arduino wired together',
    },
    summary:
      'I built a force-sensing device that measured voltage and mass from 50 g to 1 kg in real time.',
    role: 'I built the sensor fixture, the voltage divider, and the Arduino circuit around a force-sensitive resistor. I also wrote the readout code and the threshold LEDs.',
    process: [
      'A force-sensitive resistor and a voltage divider turn the applied force into a voltage.',
      'The Arduino reads that voltage and reports mass from 50 g to 1 kg.',
      'Threshold LEDs show which mass range the reading falls in.',
    ],
    images: [
      { src: 'images/force-sensor-setup.jpg', alt: 'Sensor, breadboard, and Arduino for the force and mass device', caption: 'Sensor, breadboard and Arduino' },
    ],
  },
  {
    slug: 'stock-prediction',
    title: 'Stock Price Prediction',
    meta: 'Independent project',
    filters: ['software'],
    topics: ['Prediction models', 'LSTM'],
    skills: ['TensorFlow', 'LSTM', 'Sentiment analysis', 'Node.js', 'React.js'],
    lessons: [
      'The prediction model and the page that shows its results are separate parts of the same project.',
      'Sentiment analysis is part of the prediction, alongside the LSTM model.',
    ],
    summary:
      'I built a TensorFlow LSTM model that predicts stock prices and uses sentiment analysis. Node.js APIs and a React.js page show the results.',
    role: 'I built the model, the data APIs, and the charts.',
    process: [
      'The prediction model is a TensorFlow LSTM neural network.',
      'Sentiment analysis is part of how the model makes a prediction.',
      'Node.js REST APIs supply the data, and React.js shows the results.',
    ],
    images: [],
  },
  {
    slug: 'tumor-classification',
    title: 'Breast Tumor Classification',
    meta: 'Independent project',
    filters: ['software'],
    topics: ['Classification', 'Deep learning'],
    skills: ['Deep learning', 'Classification models'],
    lessons: [
      'This project is the classification model itself. The page records the model I built, and it does not list a measured score.',
    ],
    summary: 'I built a deep learning model that classifies breast tumors.',
    role: 'I built the classification model.',
    images: [],
  },
  {
    slug: 'robot-muscles-book',
    title: 'Move Like US! The Science of Robot Muscles',
    meta: 'Independently published, August 2025',
    filters: [],
    topics: ['STEM writing', 'Soft robotics'],
    skills: ['Research', 'Writing', 'Editing', 'Self-publishing'],
    lessons: [
      'A book for readers ages 10 to 18 still has to stay accurate about electroactive polymers, ferroelectric crystals, and ionic polymer-metal composites.',
      'Writing the book also meant editing it and publishing the paperback and Kindle editions myself.',
    ],
    viewer: {
      title: 'Read a sample',
      note: 'The Amazon sample of the paperback is on this page. It stops before the rest of the book.',
      src: 'https://read.amazon.com/sample/B0FLYNCQMW?clientId=share',
      frameTitle: 'Amazon sample of Move Like US! The Science of Robot Muscles',
      tall: true,
      href: 'https://read.amazon.com/sample/B0FLYNCQMW?clientId=share',
      label: 'Open the sample on Amazon',
    },
    summary:
      'I wrote, edited, and self-published Move Like US!, a STEM book for readers ages 10 to 18. It introduces soft robotics, artificial muscles, and smart materials. The research covered electroactive polymers, ferroelectric crystals, and ionic polymer-metal composites, using materials studies from Penn State.',
    problem:
      'The book is written for readers ages 10 to 18. It explains soft robotics, including artificial muscles, smart materials, and machines that bend, stretch, and move with the body.',
    role: 'I wrote, edited, and independently published the book.',
    process: [
      'The research covered electroactive polymers, ferroelectric crystals, and ionic polymer-metal composites, using materials studies from Penn State.',
      'I wrote and edited the book, then published the paperback on August 9, 2025 and the Kindle edition on August 11, 2025.',
    ],
    result:
      'Move Like US! The Science of Robot Muscles: For Young Robotics Enthusiasts is available on Amazon. The paperback is 54 pages, ISBN-13 979-8291333501. The Kindle edition is listed at 56 pages.',
    links: [
      { href: 'https://www.amazon.com/Move-Like-Science-Robot-Muscles/dp/B0FLYNCQMW', label: 'Paperback on Amazon' },
      { href: 'https://www.amazon.com/Move-Like-Science-Robot-Muscles-ebook/dp/B0FLYM33LD', label: 'Kindle edition on Amazon' },
    ],
    images: [],
  },
  {
    slug: 'valo-analyzer',
    title: 'Valorant Performance Analyzer',
    meta: 'Personal software project',
    filters: ['software'],
    topics: ['APIs', 'Dashboards'],
    skills: ['Python', 'HenrikDev API', 'Local cache', 'Streamlit'],
    lessons: [
      'Past matches do not change, so caching them avoids downloading the same history again.',
      'A terminal view and a dashboard can show the same match data in two ways.',
    ],
    summary:
      'I built a Python tool that pulls recent Valorant matches from the HenrikDev API, caches them, and shows the results in a terminal or a Streamlit dashboard.',
    role: 'I built the API client, local cache, command-line tables, and Streamlit dashboard.',
    process: [
      'The tool reads public match data from the HenrikDev API and caches past matches locally, because those matches do not change.',
      'The Streamlit app filters matches and charts win rate, kill/death ratio, trends, play time, and kill and death locations on each map.',
      'The command-line version prints recent matches and summary tables.',
    ],
    links: [
      { href: 'https://github.com/DaniSid8002/ValoAnalyzer', label: 'View on GitHub' },
    ],
    program: {
      title: 'What the program does',
      intro:
        'ValoAnalyzer is a local Python app. It uses a HenrikDev API key and runs on the reader’s own computer. This page describes the program and links to the source.',
      points: [
        'The command-line version prints recent matches and summary tables with python -m src.main.',
        'The Streamlit dashboard filters matches and charts win rate, kill/death ratio, ACS, ADR, headshot rate, and first bloods.',
        'Maps, agents, and roles each have their own breakdown. Trends show rolling win rate, kill/death over time, and streaks.',
        'A day-and-hour heatmap shows when matches were played, and a kill map plots kills and deaths on each map minimap.',
        'Past matches are cached locally, because those matches do not change.',
      ],
      sample: `=== Last 5 matches ===
Date        Map          Agent      K/D/A      Result
-----------------------------------------------------
2026-06-10  Ascent       Jett       21/14/5    WIN  (13-11)
2026-06-09  Bind         Sage       8/12/9     LOSS (9-13)`,
      sampleNote: 'Example command-line output from the project README.',
    },
    images: [],
  },
  {
    slug: 'robot-tour',
    title: 'Science Olympiad Robot Tour',
    meta: 'Science Olympiad, 2023 to 2024',
    filters: ['electronics', 'software'],
    topics: ['Robots', 'Micro:bit'],
    skills: ['MakeCode', 'micro:bit', 'Motor control', 'Timed sequences'],
    lessons: [
      'A timed sequence can drive, stop, and turn without a sensor on the field.',
      'The number on the LED display shows which step is running while the motors move.',
    ],
    summary:
      'I built a MakeCode micro:bit program for Science Olympiad Robot Tour. The robot drives, stops, and turns on a timer, and the LED display shows which part of the run is active.',
    role: 'I wrote the Robot Tour program in MakeCode. The same project can be imported as a micro:bit extension.',
    process: [
      'The program is published as a MakeCode project. The simulator on this page runs that published version.',
      'Button A turns the motors on. For the first 5 seconds the display shows 2 and the robot drives straight in small steps.',
      'At 5 seconds the display shows 3 and the motors stop. From 5 seconds to 10.5 seconds the display shows 4 and the robot turns right in small steps.',
      'After the turn, the display shows 5 and the program pauses. Commented lines in the source show an earlier try at turning and driving again.',
    ],
    program: {
      title: 'How the run is sequenced',
      intro:
        'Robot Tour asks the robot to follow a set path. This program uses elapsed time to switch between driving, stopping, and turning.',
      points: [
        'The loop checks the running time and changes the motion only inside each time window.',
        'The number on the display marks the current step, so the run can be watched on the micro:bit while the motors move.',
        'The source on this page is the public MakeCode project.',
      ],
    },
    links: [
      { href: 'https://github.com/DaniSid8002/RobotTour23-24', label: 'View on GitHub' },
      { href: 'https://makecode.microbit.org/#pub:github:DaniSid8002/RobotTour23-24', label: 'Open the blocks in MakeCode' },
      { href: 'https://danisid8002.github.io/RobotTour23-24/', label: 'Open the project page' },
    ],
    embed: {
      src: 'https://makecode.microbit.org/---run?id=github:DaniSid8002/RobotTour23-24',
      title: 'Robot Tour MakeCode simulator',
    },
    code: {
      title: 'Program',
      language: 'MakeCode TypeScript',
      source: 'https://github.com/DaniSid8002/RobotTour23-24/blob/master/main.ts',
      text: `input.onButtonPressed(Button.A, function () {
    motion.setPowers(MotorPower.ON)
})
basic.forever(function () {
    while (input.runningTime() < 5000) {
        basic.showNumber(2)
        motion.setPowers(MotorPower.ON)
        motion.driveStraight(5)
    }
    while (input.runningTime() == 5000) {
        basic.showNumber(3)
        motion.setPowers(MotorPower.OFF)
    }
    motion.setPowers(MotorPower.OFF)
    while (input.runningTime() > 5000 && input.runningTime() < 10500) {
        basic.showNumber(4)
        motion.setPowers(MotorPower.ON)
        motion.turnRight(5)
    }
    basic.showNumber(5)
    basic.pause(1000)
    // motion.turnRight(10)
    // while (input.runningTime() < 500) {
    // motion.driveStraight(10)
    // }
    basic.pause(1000)
})`,
    },
    images: [],
  },
  {
    slug: 'fatigue-cycle-counting',
    title: 'Cycle Counting Modeling Tool',
    meta: 'Fatigue Fracture, led by Dr. Ali P. Gordon, 2026',
    filters: ['software'],
    topics: ['Fatigue analysis', 'Cycle counting'],
    skills: ['Python', 'Cycle counting', 'Rainflow', 'Data plots', 'CSV output'],
    lessons: [
      'The same load history can give different cycle counts depending on the counting method.',
      'Fatigue life depends on how large the load swings are, not only on the peak load.',
    ],
    cardImage: {
      src: 'images/cycle-counting-tool.png',
      alt: 'Cycle Counting Modeling Tool page on Fatigue Fracture',
    },
    coverImage: {
      src: 'images/cycle-counting-tool-full.png',
      alt: 'Full Cycle Counting Modeling Tool page, including methods, output options, and credits',
    },
    coverContain: true,
    viewer: {
      title: 'Cycle counting tool',
      note: 'The tool runs on Fatigue Fracture. Upload a load history, choose a method, and it shows the counted cycles.',
      href: 'https://fatigue-fracture.com/cycle-counting/',
      label: 'Open the cycle counting tool',
    },
    summary:
      'Dr. Ali P. Gordon led this project. Drew Takeda and I wrote the code. Dr. Gordon helped with feedback and resources.',
    problem:
      'Most structures see irregular vibration, not a clean repeating wave. Fatigue rules such as the Palmgren-Miner rule need the number of cycles at each stress or strain amplitude before damage can be added up.',
    role: 'Dr. Ali P. Gordon, my Ph.D. professor, led the project and helped with feedback and resources. Drew Takeda from the University of Central Florida and I wrote the code. The Python scripts and the sample load histories are in a public GitHub repository.',
    process: [
      'Cycle counting turns a stress or strain history into separate cycles. About 15 methods exist. Rainflow, level-crossing, and peak counting are the common ones, and the same history can give different counts depending on the method.',
      'A fatigue life estimate usually has four steps: record the load history, count the cycles, calculate the damage from those cycles, and add the damage together.',
      'The tool takes a stress or strain history and a counting method, then shows the counted results as a histogram.',
      'An input file has two columns. The first column is time or a sample index. It keeps the readings in order and can be used for plots. The count itself needs the order of the readings, not even time spacing. The second column is the load history, such as stress, strain, force, or displacement, in consistent units such as MPa, N, or mm.',
      'The methods on the tool are 4-point rainflow, 3-point rainflow, fatigue-meter, Hayes, level-crossing, Markov matrix, mean-crossing, NRL, overall ordered range, peak-valley, racetrack, range pair, reservoir, 3-band RMS, and simple range.',
      'Output options include a scatter plot, a 2D histogram, a colormap, a 3D histogram, and a CSV.',
    ],
    result:
      'The tool is published on Fatigue Fracture, and example histories for an ankle load and a sawtooth load can be downloaded from that page. The public GitHub repository includes the Python counting scripts and 29 sample load histories, from short ASTM and textbook cases to longer histories such as an ankle load, a bracket, and a notched tractor shaft in bending.',
    links: [
      { href: 'https://fatigue-fracture.com/cycle-counting/', label: 'Open the cycle counting tool' },
      { href: 'https://github.com/DaniSid8002/FatigueFractureGroup_CycleCountingResearch', label: 'Open the counting scripts and sample histories on GitHub' },
      { href: 'https://fatigue-fracture.com/public-file-view/file/Ankle.csv', label: 'Example input file 1' },
      { href: 'https://fatigue-fracture.com/public-file-view/file/Sawtooth.csv', label: 'Example input file 2' },
    ],
    program: {
      title: 'Python counting scripts',
      intro:
        'Drew Takeda and I wrote these scripts. Dr. Ali P. Gordon led the project and helped with feedback and resources. Each script reads a load history and returns the counted cycles. The same repository also holds 29 sample load histories.',
      points: [
        'The public repository includes scripts for 4-point rainflow, 3-point rainflow, fatigue-meter, Hayes, level-crossing, Markov matrix, mean-crossing, NRL, ordered overall range, peak-valley, racetrack, range pair, reservoir, 3-band RMS, and simple range.',
        'Hayes, level-crossing, NRL, ordered overall range, racetrack, and range pair each have an earlier file and an updated file. The files with an author line list Daniyal Siddiquie and Ali P. Gordon.',
        'A shared reader ignores the header row and takes the first column as time and the second column as the signal. The count uses the order of the readings. Time can be seconds or a sample index.',
        'Most scripts drop repeated equal samples, then keep peaks and valleys as turning points. The first and last samples stay in that list.',
        'Hayes, NRL, racetrack, and range pair walk those turning points on a stack and record each cycle’s range, mean, and whether it is a half cycle or a full cycle.',
        'Level-crossing and fatigue-meter count upward crossings at each level and report a count for each level band. Mean-crossing reports upward and downward crossings at the signal mean.',
        'Simple range, peak-valley, and ordered overall range form a half cycle from each pair of neighboring turning points. Ordered overall range then sorts those half cycles by range.',
        'The library scripts can write a CSV with range, mean, count, and the start and end sample of each cycle. Level-crossing, fatigue-meter, and mean-crossing store -1 for those sample indexes because each row is a level total. The 4-point rainflow, 3-point rainflow, Markov matrix, reservoir, and 3-band RMS scripts return the counted cycles and can plot histograms.',
        'The 29 sample histories include ASTM figure data, textbook cases such as Banantine, Dowling, Hayes, and Lee, and longer records such as ankle, hip, bracket, suspension, transmission, helicopter blade, and hypersonic platform loads.',
      ],
    },
    images: [],
  },
  {
    slug: 'vanta-blackbook',
    title: 'VANTA Robotics Blackbook',
    meta: 'FTC Team 31000, 2025 to 2026',
    filters: ['team'],
    topics: ['Team handbook', 'Outreach'],
    skills: ['Technical writing', 'Team process', 'Outreach'],
    lessons: [
      'A community team needs a plan for leadership, funding, and documentation after the first season.',
      'Templates for a budget, a meeting agenda, and a sponsor email make that plan easier to use.',
    ],
    cardImage: {
      src: 'images/blackbook-home.png',
      alt: 'VANTA Robotics Blackbook handbook homepage',
    },
    coverContain: true,
    summary:
      'I worked on the VANTA Robotics Blackbook, a handbook for students starting community FTC teams. It covers team management, funding, and how a team can stay together after the first season.',
    role: 'I worked on the Blackbook with FTC Team 31000, VANTA Robotics. The published guide is the team’s handbook for new community teams.',
    process: [
      'The handbook is written for students who want to form a community team and do not yet have a structure for it.',
      'It covers founding a team, leadership and subteams, engineering process, meetings, finance, mentors, sponsors, outreach, and competition awards.',
      'Later sections cover succession, alumni, funding over several years, and the reasons community teams fail, including leadership turnover, unstable funding, burnout, and thin documentation.',
      'The site also includes templates for a budget, a meeting agenda, outreach tracking, sponsor email, judging prep, and risk assessment.',
    ],
    result:
      'The handbook is published at blackbook.team31000.org. The team repository for the Blackbook is private.',
    links: [{ href: 'https://blackbook.team31000.org/', label: 'Open the Blackbook' }],
    images: [],
  },
  {
    slug: 'internship-finder',
    title: 'Internship Finder',
    meta: 'Personal software project',
    filters: ['software'],
    topics: ['Job search', 'Ranking'],
    skills: ['Python', 'Job-board APIs', 'Ranking', 'GitHub Actions'],
    lessons: [
      'A near match is useful when the report records why it missed the main list.',
      'Closed postings, dead links, and duplicates have to be removed before the ranking is useful.',
    ],
    summary:
      'I built a Python tool that finds Summer 2027 mechanical engineering internships in the United States. It reads public internship lists and employer job boards, then ranks each posting against a mechanical engineering profile.',
    role: 'I built the search, the ranking, the results page, and the daily report.',
    process: [
      'The script reads public GitHub internship lists and public Greenhouse, Lever, Ashby, and Workday job-board APIs.',
      'List A keeps Summer 2027 mechanical engineering internships. List B keeps near matches and records why each one missed List A.',
      'Closed postings and confirmed dead links are dropped. Duplicate postings are merged. Postings already marked applied are skipped on later runs.',
      'A local results page lists the latest report, with location, pay, qualifications, and the apply link. It can filter by role, place cities on a map, and score a resume against the posting text on the same computer.',
      'A daily GitHub Actions run can write the report and email the List A postings.',
    ],
    result:
      'The repository is private because it stores the search profile, the application record, and the daily results.',
    images: [],
  },
]

export const experience = [
  {
    org: 'Yellow Jacket Space Program',
    logo: 'images/logos/yjsp.webp',
    logoAlt: 'Yellow Jacket Space Program logo',
    logoPlate: 'light',
    role: 'Avionics Hardware Engineer',
    dates: 'Sep 2026 – Present',
    points: [
      'Designing an STM32 rapid-test circuit board in Altium Designer as an avionics onboarding project.',
      'Learning to design, lay out, and test multi-layer circuit boards in Altium Designer for liquid-rocket flight avionics.',
    ],
  },
  {
    org: 'HyTech Racing at Georgia Tech',
    logo: 'images/logos/hytech.png',
    logoAlt: 'HyTech Racing logo',
    logoPlate: 'light',
    role: 'Mechanical Engineer',
    dates: 'Sep 2026 – Present',
    points: [
      'Learning to design, analyze, and build mechanical parts and assemblies for a Formula SAE electric race car, using CATIA and Ansys.',
    ],
  },
  {
    org: 'UCF Mechanics of Materials Research Group',
    logo: 'images/logos/ucf.svg',
    logoAlt: 'University of Central Florida logo',
    logoPlate: 'dark',
    role: 'Student Researcher',
    dates: 'Sep 2025 – Jul 2026',
    points: [
      'Cut the runtime of structural perturbation analysis by 25% by building signal-processing pipelines in Python, R, and MATLAB.',
      'Mapped failure modes and checked structural reliability under heat and stress with more than 100 finite-element simulations.',
      'Researched vibration, fatigue life, and structural performance of hypersonic components under Ph.D. mentorship.',
    ],
  },
  {
    org: 'CSR-X International Summer Research Program',
    logo: 'images/logos/csrx-light.png',
    logoDark: 'images/logos/csrx-dark.png',
    logoAlt: 'CSR-X logo',
    logoPlate: 'tall',
    role: 'AI/ML Research Intern',
    dates: 'Jun 2025 – Dec 2025',
    points: [
      'Tested how neural networks hold up across more than 50 structural and data changes, using experiment frameworks I wrote in Python.',
      'Studied biologically inspired self-healing neural networks for adaptive learning and redundancy in autonomous systems.',
      'Presented the findings at the symposium and made a research poster.',
    ],
  },
  {
    org: 'FTC Team 22012, Loose Screws',
    logo: 'images/logos/loose-screws.png',
    logoAlt: 'Loose Screws team logo',
    logoPlate: 'plain',
    role: 'Mechanical and Electrical Engineer',
    dates: 'Aug 2022 – Present',
    points: [
      'Work with teammates on mechanical building, fabrication, wiring, and subsystem integration for the season’s robot.',
      'The team qualified for the FTC World Championship and earned the 1st Place Control Award and the 3rd Place Inspire Award at State.',
    ],
  },
  {
    org: 'FTC Team 22012, Loose Screws',
    logo: 'images/logos/loose-screws.png',
    logoAlt: 'Loose Screws team logo',
    logoPlate: 'plain',
    role: 'Mechanical Outreach',
    dates: 'Aug 2023 – Present',
    points: [
      'Design and manage the team website, mentor other teams, and make outreach content, including videos, to promote STEM.',
      'Take part in events that show the robot and support community interest in robotics.',
    ],
  },
  {
    org: 'FTC Team 31000, VANTA',
    logo: 'images/logos/first.png',
    logoAlt: 'FIRST logo',
    logoPlate: 'first',
    role: 'Build and Mechanical Team',
    dates: '2025 – 2026',
    points: [
      'Helped with assembly, mechanical design, and subsystem integration.',
      'Helped test the mechanical systems and improve them between iterations.',
    ],
  },
  {
    org: 'FTC Team 22012, Loose Screws',
    logo: 'images/logos/loose-screws.png',
    logoAlt: 'Loose Screws team logo',
    logoPlate: 'plain',
    role: 'Assistant Design and CAD',
    dates: 'Aug 2022 – May 2023',
    points: [
      'Helped design and model robot parts in CAD, then refined those parts for competition.',
    ],
  },
  {
    org: 'Bright Minds Inc.',
    logo: 'images/logos/bright-minds.png',
    logoAlt: 'Bright Minds logo',
    logoPlate: 'light',
    role: 'Treasurer and CFO',
    dates: 'Aug 2024 – Present',
    points: [
      'Manage the nonprofit finances and oversee STEM outreach events for underserved youth, with hands-on experiments and engineering projects.',
      'Manage the website and day-to-day operations. The programs reach 400 youth in person and 10,000 online.',
    ],
  },
  {
    org: 'Science Olympiad',
    logo: 'images/logos/science-olympiad.png',
    logoAlt: 'Science Olympiad logo',
    logoPlate: 'dark wide',
    role: 'Co-Captain',
    dates: 'Aug 2022 – Present',
    points: [
      'Prepare with teammates for engineering, problem-solving, and knowledge events.',
      'Help plan competitions, manage finances, and organize team activities.',
      'The team earned 1st place at the Orlando Regional in 2024–2025.',
    ],
  },
  {
    org: 'National Honor Society',
    monogram: 'NHS',
    role: 'Vice President',
    dates: 'Aug 2024 – Present',
    points: [
      'Lead community service projects, organize events, and guide peers in volunteer and leadership opportunities.',
    ],
  },
]

export const education = [
  {
    school: 'Georgia Institute of Technology',
    degree: 'B.S. Mechanical Engineering',
    dates: 'Aug 2026 – Present',
    current: true,
    facts: [
      { label: 'GPA', value: '3.61 / 4.00' },
      { label: 'Expected graduation', value: 'May 2029' },
      { label: 'Planned minor', value: 'Robotics and AI/ML' },
    ],
    logo: 'images/logos/georgia-tech-2021.svg',
    logoAlt: 'Georgia Institute of Technology logo',
    logoTone: 'light',
    activities: ['Yellow Jacket Space Program', 'HyTech Racing', 'ASME'],
    coursework: [
      'Linear Algebra',
      'Calculus I',
      'Calculus II',
      'Physics 2211',
      'Statics (COE 2001)',
      'Principles of Material Science (MSE 2001)',
      'Engineering Graphics (ME 1670)',
    ],
  },
  {
    school: 'University of Florida',
    degree: 'Dual enrollment',
    dates: 'Jan 2025 – May 2025',
    facts: [{ label: 'Course', value: 'EEL 3872, Artificial Intelligence Fundamentals' }],
    logo: 'images/logos/uf.svg',
    logoAlt: 'University of Florida logo',
    logoTone: 'light',
    coursework: ['EEL 3872 Artificial Intelligence Fundamentals'],
  },
  {
    school: 'University of Central Florida',
    degree: 'Dual enrollment',
    dates: 'Aug 2025 – May 2026',
    facts: [
      { label: 'GPA', value: '4.00' },
      { label: 'Course', value: 'LIT 2110, World Literature 1' },
    ],
    logo: 'images/logos/ucf.svg',
    logoAlt: 'University of Central Florida logo',
    logoTone: 'dark',
    coursework: ['LIT 2110 World Literature 1'],
  },
  {
    school: 'Valencia College',
    degree: 'Associate in Arts, dual enrollment',
    dates: 'Aug 2025 – May 2026',
    facts: [
      { label: 'GPA', value: '4.00' },
      { label: 'Honor', value: 'President’s List Honor Roll' },
      { label: 'Degree issued', value: 'Associate in Arts, May 2026' },
    ],
    logo: 'images/logos/valencia.svg',
    logoAlt: 'Valencia College logo',
    logoTone: 'light',
    coursework: [
      'SLS-1122 New Student Experience',
      'COP-2822C Web Development 1',
      'SPC 1608 Fundamentals of Speech',
      'HUM 1020 Introduction to Humanities',
      'FIN 2010 Personal Investments',
    ],
  },
  {
    school: 'Orlando Science High School',
    degree: 'Class of 2026',
    dates: 'Aug 2022 – May 2026',
    facts: [
      { label: 'Honor', value: 'Valedictorian' },
      { label: 'Unweighted GPA', value: '4.00' },
      { label: 'Weighted GPA', value: '5.385' },
      { label: 'AP courses', value: '18' },
      { label: 'AP scores', value: '11 scores of 5 and 3 scores of 4' },
      { label: 'SAT', value: '1540' },
      { label: 'ACT', value: '36' },
      { label: 'PSAT', value: '1500' },
    ],
    logo: 'images/logos/oshs.png',
    logoAlt: 'Orlando Science Schools logo',
    logoTone: 'light',
    activities: [
      'FTC Robotics',
      'Science Olympiad',
      'Mu Alpha Theta Honor Society',
      'National Honor Society',
      'Chess Club',
      'UNESCO',
    ],
    coursework: [
      'AP Biology',
      'AP Calculus AB',
      'AP Chemistry',
      'AP Computer Science A',
      'AP Computer Science Principles',
      'AP Environmental Science',
      'AP Government',
      'AP Language',
      'AP Macroeconomics',
      'AP Physics 1',
      'AP Precalculus',
      'AP Seminar',
      'AP United States History',
      'AP World History',
    ],
  },
]

export const certifications = [
  {
    name: 'Associate in Arts',
    issuer: 'Valencia College',
    date: 'May 2026',
    detail: 'Associate in Arts diploma, conferred May 3, 2026.',
    image: {
      src: 'images/certs/valencia-aa.png',
      alt: 'Valencia College Associate in Arts diploma for Daniyal Ahmed Siddiquie',
    },
    href: 'https://www.parchment.com/lp/award/67dc453a-2610-49cd-91d7-a80f2c3abc30',
    hrefLabel: 'Open the Parchment record',
  },
  {
    name: 'Autodesk Certified User',
    issuer: 'Certiport, A Pearson VUE Business',
    date: 'February 2025',
    detail: 'Certification in AutoCAD and computer-aided design.',
  },
  {
    name: 'Mastercard Cybersecurity Job Simulation',
    issuer: 'Forage',
    date: 'May 31, 2025',
    detail: 'Certificate of completion for a phishing simulation and a review of the results.',
    image: {
      src: 'images/certs/mastercard-cybersecurity.jpg',
      alt: 'Forage certificate of completion for Daniyal Siddiquie, Mastercard Cybersecurity Job Simulation',
    },
    href: 'images/certs/mastercard-cybersecurity.pdf',
    hrefLabel: 'Open the certificate PDF',
    hrefLocal: true,
  },
]

export const memberships = [
  {
    org: 'ASME',
    role: 'Member',
    detail: 'American Society of Mechanical Engineers.',
  },
  {
    org: 'Mu Alpha Theta Honor Society',
    role: 'Member',
    detail: 'Math contests including FAMAT and AMC, peer tutoring, and math outreach, from January 2023 to present.',
  },
]

export const skills = [
  {
    group: 'CAD and simulation',
    items: ['SolidWorks', 'CATIA', 'Fusion 360', 'AutoCAD', 'Onshape', 'Ansys', 'SolidWorks Simulation', 'FEA', 'GD&T', 'Engineering drawings', 'Surface modeling'],
  },
  {
    group: 'Electronics and prototyping',
    items: ['Altium Designer', 'PCB layout', 'STM32', 'Arduino', 'Rapid prototyping', '3D printing (SLS)'],
  },
  {
    group: 'Programming',
    items: ['Python', 'C++', 'C', 'MATLAB', 'Simulink', 'Java', 'R', 'JavaScript', 'SQL', 'HTML'],
  },
  {
    group: 'ML and data',
    items: ['TensorFlow', 'CNN', 'LSTM', 'Neural networks', 'Supervised learning', 'Signal processing', 'Predictive modeling', 'Data pipelines'],
  },
  {
    group: 'Frameworks and tools',
    items: ['React.js', 'Node.js', 'Streamlit', 'Git', 'Excel', 'PowerPoint', 'Claude Code', 'Codex', 'Cursor', 'Plotly'],
  },
]

export const awards = [
  '2026 United States Presidential Scholars Candidate',
  'Valedictorian, Orlando Science High School',
  'National Merit Semifinalist',
  'AP Scholar with Distinction, twice',
  'College Board National Recognition Award',
  'ACT 36, ACT Perfect Scorer Award',
  'SAT 1540',
  'PSAT 1500, 224 index',
  'United Nations Global InnerView Award',
  'FTC World Championship qualification (team)',
  '1st Place Control Award, FTC, 2024 (team)',
  '1st Place Motivate Award, FTC, 2025 (team)',
  'FTC Inspire Award and Design Award (team)',
  'FTC Winning Alliance, 2023 and 2025 (team)',
  '3rd Place Inspire Award, State (team)',
  'Science Olympiad, 1st Place team, Orlando Regional, 2025',
  'Science Olympiad, 6th Place, Georgia Tech Invitational',
  'Science Olympiad, top 6, Rickards National Invitational',
  'Science Olympiad, 5th Place Optics, Rickards National Invitational',
  'Math Kangaroo, 2nd Place Florida and 48th National, 2025',
  'Math Kangaroo, 5th Place Florida and 55th National, 2024',
  'National History Day, regional 2nd Place twice, state qualifier twice',
  'Rotary Club Essay Contest Winner',
  'Duke TIP Selectee',
  'Orange County Chess Tournament, 4th Place',
]

export const highlights = [
  'Member of ASME',
  '2026 United States Presidential Scholars Candidate',
  'National Merit Semifinalist',
  'Valedictorian',
  'Autodesk Certified User',
  'Associate in Arts, Valencia College',
]

export const volunteer = [
  {
    org: 'Orlando Science Center',
    role: 'Youth Camp Volunteer',
    dates: 'Jun 2024 – Jul 2024',
    detail: 'Instructor and teacher’s assistant for STEM activities with K–6 students. About 130 hours.',
  },
  {
    org: 'Orlando Science Schools',
    role: 'Youth Summer Camp Volunteer',
    dates: 'Jun 2023 – Jul 2023',
    detail: 'Guided K–6 students in math, engineering, and robotics. About 75 hours.',
  },
  {
    org: 'FIRST',
    role: 'Outreach Volunteer',
    dates: 'Aug 2022 – Present',
    detail: 'Help organize STEM outreach, mentor younger students, and support robot demonstrations at community events.',
  },
  {
    org: 'National Honor Society',
    role: 'Student Volunteer',
    dates: '2023 – Present',
    detail: 'Participate in and lead community service, including charitable events. 50+ hours.',
  },
  {
    org: 'Second Harvest Food Bank of Central Florida',
    role: 'Volunteer',
    dates: 'May 2018 – Jun 2018',
    detail: 'Sorted, packed, and distributed food. About 15 hours.',
  },
]

export const githubRepos = [
  {
    name: 'ValoAnalyzer',
    slug: 'valo-analyzer',
    href: 'https://github.com/DaniSid8002/ValoAnalyzer',
    language: 'Python',
    detail:
      'Pulls recent Valorant matches from the HenrikDev API, saves matches that will not change, and shows win rate, kill/death, map and agent splits, trends, and kill locations in a terminal or a Streamlit dashboard.',
  },
  {
    name: 'RobotTour23-24',
    slug: 'robot-tour',
    href: 'https://github.com/DaniSid8002/RobotTour23-24',
    language: 'TypeScript',
    detail:
      'MakeCode micro:bit program for Science Olympiad Robot Tour. Button A starts the motors, then a timer drives straight, stops, and turns right while the LED display shows the current step.',
  },
  {
    name: 'CycleCountingResearch',
    slug: 'fatigue-cycle-counting',
    href: 'https://github.com/DaniSid8002/FatigueFractureGroup_CycleCountingResearch',
    language: 'Python',
    detail:
      'Python cycle counting scripts. Dr. Ali P. Gordon led the project and helped with feedback and resources. Drew Takeda and I wrote the code. Each script reads a load history and counts the cycles with one method. The library scripts can write the ranges and means to a CSV. The repository also includes 29 sample load histories. The web tool is on Fatigue Fracture.',
  },
  {
    name: 'jobsearch',
    slug: 'internship-finder',
    language: 'Python',
    detail:
      'Daily finder for Summer 2027 mechanical engineering internships. It reads public lists and employer job boards, ranks postings for a mechanical engineering profile, and shows the latest report on a local results page.',
  },
  {
    name: 'TornadoDetectionAIModel',
    slug: 'tornado-detection',
    language: 'Python',
    detail:
      'Tornado detection work still in development, using hybrid CNN and LSTM models on more than 100 GB of NEXRAD Level II radar data, with a Streamlit dashboard for live telemetry. A measured accuracy is not available yet.',
  },
  {
    name: 'DetectorBuilding2024',
    slug: 'orp-sensor',
    language: 'Arduino',
    detail:
      'Arduino sketches that read an analog sensor, convert the voltage to a concentration, print the result, and light an LED for the matching range.',
  },
]

export const publication = {
  title: 'Move Like US! The Science of Robot Muscles: For Young Robotics Enthusiasts',
  detail:
    'Independently published in August 2025. Written, edited, and self-published. Available as a paperback and a Kindle edition for readers ages 10 to 18.',
  links: [
    { href: '/projects/robot-muscles-book', label: 'Read a sample', internal: true },
    { href: 'https://www.amazon.com/Move-Like-Science-Robot-Muscles/dp/B0FLYNCQMW', label: 'Paperback on Amazon' },
    { href: 'https://www.amazon.com/Move-Like-Science-Robot-Muscles-ebook/dp/B0FLYM33LD', label: 'Kindle edition on Amazon' },
  ],
  progress: 'A CSR-X manuscript on biologically inspired self-healing neural networks is still in progress.',
}
