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
    'Mechanical Engineering student at the Georgia Institute of Technology planning to minor in Robotics and AI/ML, with a strong interest in futuristic robotics, intelligent systems, and human centered technology. I am a member of ASME. Experienced in robotics engineering, STEM outreach, leadership, and programming.',
    'Passionate about building innovative technologies that create meaningful real world impact. Currently seeking research, technical, and collaborative opportunities to grow, learn, and contribute.',
  ],
  facts: [
    { value: '3.61', label: 'GPA at Georgia Tech' },
    { value: '2029', label: 'Expected graduation' },
    { value: '10+', label: 'Engineering projects' },
  ],
  connect:
    'Feel free to connect or reach out for a quick chat about engineering, robotics, AI, or emerging technology.',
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
    cardImage: {
      src: 'images/scotch-yoke-assembled.jpg',
      alt: 'Assembled SLS nylon Scotch yoke mechanism on a wood table',
    },
    summary:
      'I designed a three-part Scotch yoke in SolidWorks, printed it in SLS nylon, and checked the printed parts against the CAD model with dial calipers.',
    problem: 'Turn continuous rotation into reciprocating linear motion with few parts.',
    role: 'This was my individual project. I sketched the concepts, modeled the three parts in SolidWorks, set the SLS nylon design rules, printed the parts, and measured them.',
    process: [
      'I started with three concept sketches, then mapped each function to a part. The crank wheel takes rotary input, an off-center pin drives the slot, and two upright brackets limit the yoke to one direction of travel.',
      'I modeled the crank wheel, slot yoke, and base plate in SolidWorks. The SLS rules I used were 0.3 mm radial pivot clearance, 0.5 mm track clearance per side, 3 mm walls, 3.25 mm minimum holes and pockets, and 1.5 mm minimum features.',
      'I made part drawings for the base plate, crank wheel, and slot yoke, plus an assembly drawing. Dimensions on the drawings are in inches.',
    ],
    result:
      'All 11 features I measured with dial calipers were within 0.008 in of the CAD nominal.',
    change:
      'The drive pin printed 0.008 in undersize, which allowed play in the slot. The next version increases the nominal pin diameter to at least 0.210 in and improves the pivots.',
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
    cardImage: {
      src: 'images/ftc-decode-cad.jpg',
      alt: 'Team CAD model of the Decode FTC robot',
    },
    summary:
      'I work with FTC teams 22012 and 31000. On team 22012 I am a mechanical and electrical engineer, designing, fabricating, and integrating robot subsystems.',
    role: 'On team 22012 I collaborate with teammates to design, develop, fabricate, and integrate key robot subsystems. The drivetrain, virtual four-bar, and cycle-time change below are team results.',
    process: [
      'I modeled an early prototype of the paper airplane launching mechanism in Onshape.',
      'At an Into the Deep meet, I repaired the broken hook and part of the outtake bucket before the next match.',
      'A first team drivetrain model in Fusion 360 grew into a full robot with linear slides. The launcher study was modeled in Onshape.',
    ],
    result:
      'Team results: the team qualified for the FTC World Championship, earned 1st Place Control Award, and earned 3rd Place Inspire Award at State. On the Into the Deep robot, the team drivetrain was a 14 x 14 in belted drivetrain with faster motors that raised top speed to about 70 in/s. The team intake and outtake used a coaxial virtual four-bar that rotates on two axes. A motor trade-off cut sample cycle time from 10 s to 7 s.',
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
    cardImage: {
      src: 'images/casio-product-views.jpg',
      alt: 'Team renders of the sunglasses from the front, an angle, and the side',
    },
    notice:
      'Student concept for ME 1670. Not affiliated with Casio.',
    summary:
      'Our five-person team designed a sunglasses prototype styled after the Casio F91W watch, with a matching case and strap.',
    role: 'My drawings are the case, strap, and strap adjuster, plus assembly and exploded views. I also contributed to surface modeling, rendering, and GD&T.',
    process: [
      'I detailed the case, strap, and strap adjuster with dimensioned SolidWorks drawings, including section and detail views.',
      'I produced assembly and exploded-view drawings of the sunglasses and two case designs.',
    ],
    images: [
      { src: 'images/casio-product-views.jpg', alt: 'Team render showing front, angled, and side views of the sunglasses', caption: 'Product views (team render)' },
      { src: 'images/casio-mannequin.jpg', alt: 'Team render of the sunglasses on a mannequin', caption: 'On mannequin (team render)' },
      { src: 'images/casio-case-render.jpg', alt: 'Team render of the closed and open sunglasses case', caption: 'Case (team render)' },
      { src: 'images/casio-exploded-assembly.jpg', alt: 'Exploded assembly drawing of the sunglasses', caption: 'Exploded assembly (my drawing)' },
      { src: 'images/casio-assembly-drawing.jpg', alt: 'Assembly drawing of the sunglasses with default configuration views', caption: 'Assembly (my drawing)' },
      { src: 'images/casio-case-top-drawing.jpg', alt: 'Dimensioned drawing of the sunglass case top', caption: 'Case top (my drawing)' },
      { src: 'images/casio-case-bottom-drawing.jpg', alt: 'Dimensioned drawing of the sunglass case bottom', caption: 'Case bottom (my drawing)' },
      { src: 'images/casio-case-exploded.jpg', alt: 'Exploded view drawing of the sunglass case', caption: 'Case exploded (my drawing)' },
      { src: 'images/casio-strap-drawing.jpg', alt: 'Dimensioned drawing of the sunglass strap', caption: 'Strap (my drawing)' },
      { src: 'images/casio-strap-adjuster-drawing.jpg', alt: 'Dimensioned drawing of the strap adjuster', caption: 'Strap adjuster (my drawing)' },
    ],
  },
  {
    slug: 'tornado-detection',
    title: 'Tornado Detection AI',
    meta: '2024 to 2026, in development',
    filters: ['software'],
    summary:
      'I am developing a tornado detection system that applies hybrid CNN and LSTM models to more than 100 GB of NEXRAD Level II radar data.',
    role: 'I am building the models and a Python Streamlit dashboard that shows live telemetry from real-time data pipelines.',
    process: [
      'The system uses hybrid CNN and LSTM models on NEXRAD Level II radar data. The radar archive is more than 100 GB of NEXRAD Level II data.',
      'I built real-time data pipelines and interactive dashboards in Python and Streamlit to visualize live telemetry.',
      'The GitHub repository for this project is private. It currently holds a short README and a workspace file that points at a local tornado-detection folder, so the model code is not in that repository yet.',
    ],
    result: 'Status: in development. No measured accuracy is listed here.',
    program: {
      title: 'What the system is for',
      intro:
        'This is an in-progress detection project. The public description below is limited to the work already recorded for it.',
      points: [
        'Hybrid CNN and LSTM models are the planned way to read the radar data. A CNN can look at spatial radar structure, and an LSTM can follow how that structure changes over time.',
        'The dashboard is meant to show live telemetry from the data pipeline while a case is being processed.',
        'Accuracy numbers are not published here, because the project does not yet have a measured result to report.',
      ],
    },
    images: [],
  },
  {
    slug: 'orp-sensor',
    title: 'ORP Salt Concentration Sensor',
    meta: '2024 to 2025',
    filters: ['electronics'],
    cardImage: {
      src: 'images/orp-probe-circuit.jpg',
      alt: 'ORP probe, Arduino, breadboard, and calibration cups on a table',
    },
    summary:
      'I built a custom oxidation-reduction potential galvanic cell and used an Arduino UNO to estimate NaCl concentration from 0 to 5,000 ppm.',
    role: 'I worked on the probe, wiring, code, and calibration against standard solutions, using a fourth-order polynomial fit. I also authored a 32-page engineering design log.',
    process: [
      'The probe is a galvanic cell with copper and silver wire and a CuSO4 salt bridge.',
      'The signal chain is the galvanic cell, then Arduino 10-bit analog input, voltage, the polynomial model, ppm, and an LED range.',
      'I calibrated the sensor against 11 NaCl standards from 0 to 5,000 ppm in 500 ppm steps.',
      'The Arduino triggers concentration-threshold LED indicators and real-time telemetry.',
      'The private DetectorBuilding2024 repository holds the Arduino sketches for this readout. The regional sketch reads the sensor, converts the reading to ppm, and lights an LED for the matching range.',
    ],
    program: {
      title: 'What the Arduino program does',
      intro:
        'The regional detector sketch is an Arduino program. It runs on the board with the probe and reports concentration on the serial monitor and with LEDs.',
      points: [
        'It reads the analog sensor, then converts the 10-bit reading to volts with volts = reading × 5.0 / 1023.',
        'The regional version applies the fourth-order calibration model and prints the sensor reading, the voltage, and the ppm value.',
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
    cardImage: {
      src: 'images/force-sensor-setup.jpg',
      alt: 'Force-sensitive resistor, breadboard, and Arduino wired together',
    },
    summary:
      'I built a force-sensing device that measured voltage and mass from 50 g to 1 kg in real time.',
    role: 'I built the sensor fixture, voltage divider, and Arduino circuit around a force-sensitive resistor, and wrote the readout code with threshold LEDs.',
    process: [
      'The device uses a force-sensitive resistor, a voltage divider, and an analog-to-digital converter to digitize the sensor signal.',
      'The microcontroller reads the voltage and reports mass from 50 g to 1 kg.',
      'I built the sensor fixture, wired the voltage divider on a breadboard, and wrote the Arduino readout with threshold LEDs.',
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
    summary:
      'I built a TensorFlow LSTM model for stock price prediction with sentiment analysis, using Node.js REST APIs and React.js for visualization.',
    role: 'I built the model, the data APIs, and the visualization.',
    process: [
      'The model is a TensorFlow LSTM neural network.',
      'Sentiment analysis is part of the prediction work.',
      'Node.js REST APIs and React.js are used for data visualization.',
    ],
    images: [],
  },
  {
    slug: 'tumor-classification',
    title: 'Breast Tumor Classification',
    meta: 'Independent project',
    filters: ['software'],
    summary: 'I built a deep learning model for breast tumor classification.',
    role: 'I built the classification model.',
    images: [],
  },
  {
    slug: 'robot-muscles-book',
    title: 'Move Like Us! The Science of Robot Muscles',
    meta: 'STEM book, 2025',
    filters: [],
    summary:
      'I authored, edited, and self-published a STEM book for young robotics readers. The research covered electroactive polymers, ferroelectric crystals, and ionic polymer-metal composites, using Penn State materials studies.',
    role: 'I authored, edited, and self-published the book.',
    images: [],
  },
  {
    slug: 'valo-analyzer',
    title: 'Valorant Performance Analyzer',
    meta: 'Personal software project',
    filters: ['software'],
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
        'ValoAnalyzer is a local Python app. It needs a HenrikDev API key and runs on your machine, so this page describes the program and links to the source.',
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
      sampleNote: 'Sample command-line layout from the project README. These rows are the README example, not a live match history.',
    },
    images: [],
  },
  {
    slug: 'robot-tour',
    title: 'Science Olympiad Robot Tour',
    meta: 'Science Olympiad, 2023 to 2024',
    filters: ['electronics', 'software'],
    summary:
      'I built a MakeCode micro:bit project for the Science Olympiad Robot Tour event. The published program drives, stops, and turns on a timer, and the LED display shows which part of the run is active.',
    role: 'I wrote the Robot Tour program as a MakeCode project that can also be imported as a micro:bit extension.',
    process: [
      'The project is published as a MakeCode repository and a GitHub Pages page. The simulator on this page runs that published project.',
      'Button A turns the motors on. For the first 5 seconds the display shows 2 and the robot drives straight in small steps.',
      'At 5 seconds the display shows 3 and the motors stop. From 5 seconds to 10.5 seconds the display shows 4 and the robot turns right in small steps.',
      'After that turn the display shows 5 and the program pauses. Commented lines in the source show an earlier attempt to turn and drive again.',
    ],
    program: {
      title: 'How the run is sequenced',
      intro:
        'Robot Tour asks the robot to follow a set path. This program uses elapsed time, rather than a sensor on the field, to switch between driving, stopping, and turning.',
      points: [
        'The forever loop checks running time and changes the motion only while that time window is open.',
        'The display number is a status light for the current step, so the same run can be watched on the micro:bit while the motors move.',
        'A separate private repository holds a compiled micro:bit hex file named for the real Robot Tour run. The source shown here is the public MakeCode project.',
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
    cardImage: {
      src: 'images/cycle-counting-tool.png',
      alt: 'Cycle Counting Modeling Tool page on Fatigue Fracture',
    },
    coverImage: {
      src: 'images/cycle-counting-tool-full.png',
      alt: 'Full Cycle Counting Modeling Tool page, including methods, output options, and credits',
    },
    coverContain: true,
    summary:
      'Dr. Ali P. Gordon led this fatigue project. I contributed the cycle counting tool with Drew Takeda, and I wrote the Python counting scripts with Dr. Gordon.',
    problem:
      'Most structures see irregular vibration, not a clean repeating wave. Fatigue rules such as the Palmgren-Miner rule need the number of cycles at each stress or strain amplitude before damage can be added up.',
    role: 'Dr. Ali P. Gordon, my Ph.D. professor, led this project and contributed to the cycle counting work. With Drew Takeda of the University of Central Florida, I built the Cycle Counting Modeling Tool on Fatigue Fracture. I also wrote the Python counting scripts with Dr. Gordon. Those scripts are in a public GitHub repository.',
    process: [
      'Cycle counting turns a time history of stress or strain into discrete cycles. About 15 methods exist. Rainflow, level-crossing, and peak counting are the common ones, and the same history can give different counts depending on the method.',
      'A fatigue life estimate usually follows four steps: acquire the load history, count the cycles, calculate damage for those cycles, and sum the damage.',
      'The tool takes a stress or strain history and a counting method, then returns a histogram of the counted results.',
      'An input file has two columns. Column 1 is time or a sample index. It keeps the readings in order and can be used for plots. The count itself needs the sequence, not even time spacing. Column 2 is the load history, such as stress, strain, force, or displacement, in consistent units such as MPa, N, or mm.',
      'The methods on the tool are 4-point rainflow, 3-point rainflow, fatigue-meter, Hayes, level-crossing, Markov matrix, mean-crossing, NRL, overall range, ordered overall range, peak-valley, racetrack, range pair, reservoir, 3-band RMS, and simple range.',
      'Output options include a scatter plot, a 2D histogram, a colormap, a 3D histogram, and a CSV.',
    ],
    result:
      'The published tool is at fatigue-fracture.com/cycle-counting. Example histories for an ankle load and a sawtooth load can be downloaded from that page. The Python counting scripts are at github.com/DaniSid8002/FatigueFractureGroup_CycleCountingResearch.',
    links: [
      { href: 'https://fatigue-fracture.com/cycle-counting/', label: 'Open the cycle counting tool' },
      { href: 'https://github.com/DaniSid8002/FatigueFractureGroup_CycleCountingResearch', label: 'Open the counting scripts on GitHub' },
      { href: 'https://fatigue-fracture.com/public-file-view/file/Ankle.csv', label: 'Example input file 1' },
      { href: 'https://fatigue-fracture.com/public-file-view/file/Sawtooth.csv', label: 'Example input file 2' },
    ],
    program: {
      title: 'Python counting scripts',
      intro:
        'Dr. Ali P. Gordon led the cycle counting research and contributed to the methods. I wrote the Python scripts with him. Each script reads a load history and returns the counted cycles, because fatigue life depends on the size of the load swings, not only on the peak load.',
      points: [
        'The public repository includes scripts for 4-point rainflow, 3-point rainflow, fatigue-meter, Hayes, level-crossing, Markov matrix, mean-crossing, NRL, ordered overall range, peak-valley, racetrack, range pair, reservoir, 3-band RMS, and simple range.',
        'Hayes, level-crossing, NRL, ordered overall range, racetrack, and range pair each have an earlier file and an updated file. The files with an author line list Daniyal Siddiquie and Ali P. Gordon.',
        'A shared reader takes the first column as time or sample index and the second column as the signal. The count uses the order of the readings.',
        'Most scripts drop repeated equal samples, then keep peaks and valleys as turning points. The first and last samples stay in that list.',
        'Hayes and range pair walk those turning points on a stack and record each cycle’s range, mean, and whether it is a half cycle or a full cycle.',
        'Level-crossing and fatigue-meter count upward crossings at each level and report a count for each level band.',
        'Most runs can write a CSV with range, mean, count, and the start and end sample of each cycle. An optional plot marks the turning points on the signal and draws a histogram of the cycle ranges.',
      ],
    },
    images: [],
  },
  {
    slug: 'vanta-blackbook',
    title: 'VANTA Robotics Blackbook',
    meta: 'FTC Team 31000, 2025 to 2026',
    filters: ['team'],
    cardImage: {
      src: 'images/blackbook-home.png',
      alt: 'VANTA Robotics Blackbook handbook homepage',
    },
    coverContain: true,
    summary:
      'I worked on the VANTA Robotics Blackbook, a handbook for students starting community FTC teams. It covers team management, funding, and how a team stays together after the first season.',
    role: 'I worked on the Blackbook with FTC Team 31000, VANTA Robotics. The published guide is the team’s rookie handbook for community teams.',
    process: [
      'The handbook is written for students who want to form a community team and do not yet have a structure for it.',
      'It covers founding a team, leadership and subteams, engineering process, meetings, finance, mentors, sponsors, outreach, and competition awards.',
      'Later sections cover succession, alumni, funding over several years, and the reasons community teams fail, including leadership turnover, unstable funding, burnout, and thin documentation.',
      'The site also includes templates for a budget, a meeting agenda, outreach tracking, sponsor email, judging prep, and risk assessment.',
    ],
    result:
      'The handbook is published at blackbook.team31000.org. The team repository is github.com/Vanta-Robotics/blackbook, and that repository is not publicly visible.',
    links: [{ href: 'https://blackbook.team31000.org/', label: 'Open the Blackbook' }],
    images: [],
  },
  {
    slug: 'internship-finder',
    title: 'Internship Finder',
    meta: 'Personal software project',
    filters: ['software'],
    summary:
      'I built a Python finder for Summer 2027 mechanical engineering internships in the United States. It reads public internship lists and employer job boards, then ranks postings against a mechanical engineering profile.',
    role: 'I built the search, the ranking, the results page, and the daily report.',
    process: [
      'The script reads public GitHub internship lists and public Greenhouse, Lever, Ashby, and Workday job-board APIs.',
      'List A keeps Summer 2027 mechanical engineering internships. List B keeps near matches and records why each one missed List A.',
      'Closed postings and confirmed dead links are dropped. Duplicate postings are merged. Postings already marked applied are skipped on later runs.',
      'A local results page lists the latest report, with location, pay, qualifications, and the apply link. It can filter by role, place cities on a map, and score a resume against the posting text on the same computer.',
      'A daily GitHub Actions run can write the report and email the List A postings.',
    ],
    result:
      'The repository stays private because it stores the search profile, the application record, and the daily results.',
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
      'Designing an STM32-based rapid-test PCB in Altium Designer as an avionics onboarding project.',
      'Training in the design, layout, and testing of multi-layer PCBs in Altium Designer for liquid rocket flight avionics.',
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
      'Training in the design, analysis, and fabrication of mechanical components and assemblies for a Formula SAE electric race car using CATIA and Ansys.',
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
      'Cut structural perturbation analysis runtime by 25% by developing signal processing pipelines in Python, R, and MATLAB.',
      'Mapped failure modes and evaluated structural reliability under thermal and stress loads by executing 100+ finite-element simulations.',
      'Researched vibration, fatigue life, and structural performance of hypersonic components under PhD mentorship.',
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
      'Evaluated neural network resilience across 50+ structural and data perturbation scenarios by designing Python experimental frameworks.',
      'Investigated biologically inspired self-healing neural networks for adaptive learning and redundancy in autonomous systems.',
      'Presented findings at the symposium and created a research poster.',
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
      'Collaborate with teammates to design, develop, fabricate, and integrate key robot subsystems for the game challenge and competition.',
      'The team qualified for the FTC World Championship and earned 1st Place Control Award and 3rd Place Inspire Award at State.',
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
      'Design and manage the team website, mentor other teams, and create outreach content such as videos to promote STEM.',
      'Participate in events that showcase the robot and support community interest in robotics.',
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
      'Assisted with assembly, mechanical design, and subsystem integration.',
      'Supported testing and iterative improvements in mechanical systems.',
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
      'Assisted with designing and creating 3D models, using CAD software to develop and refine robot components for competition.',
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
      'Manage the website, operations, and STEM outreach. The programs reach 400 youth in person and 10,000 online.',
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
      'Assist with planning competitions, managing finances, and organizing activities.',
      'The team earned 1st Place at the Orlando Regional in 2024–2025.',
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
    detail: 'AutoCAD and computer-aided design.',
  },
  {
    name: 'Mastercard Cybersecurity Job Simulation',
    issuer: 'Forage',
    date: 'May 31, 2025',
    detail: 'Certificate of completion for the phishing simulation and the results review.',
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
    detail: 'Math contests including FAMAT and AMC, peer tutoring, and math outreach. January 2023 to present.',
  },
]

export const skills = [
  {
    group: 'CAD and simulation',
    items: ['SolidWorks', 'CATIA', 'Fusion 360', 'AutoCAD', 'Onshape', 'Ansys', 'SolidWorks Simulation', 'FEA', 'GD&T', 'Surface modeling'],
  },
  {
    group: 'Electronics and prototyping',
    items: ['Altium Designer', 'PCB layout', 'STM32', 'Arduino', '3D printing (SLS)'],
  },
  {
    group: 'Programming',
    items: ['Python', 'C++', 'C', 'MATLAB', 'Java', 'R', 'JavaScript', 'HTML'],
  },
  {
    group: 'ML and data',
    items: ['TensorFlow', 'CNN', 'LSTM', 'Neural networks', 'Supervised learning', 'Signal processing', 'Predictive modeling', 'Data pipelines'],
  },
  {
    group: 'Frameworks and tools',
    items: ['React.js', 'Node.js', 'Streamlit', 'Git', 'Plotly'],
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
      'Pulls recent Valorant matches from the HenrikDev API, caches matches that will not change, and shows win rate, kill/death, map and agent splits, trends, and kill locations in a terminal or a Streamlit dashboard.',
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
      'Python cycle counting scripts written with Dr. Ali P. Gordon, who led the project. Each script reads a time history, counts cycles with one method, and can write the ranges and means to a CSV. The web tool built with Drew Takeda is on Fatigue Fracture.',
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
      'In-progress tornado detection work using hybrid CNN and LSTM models on more than 100 GB of NEXRAD Level II radar data, with a Streamlit dashboard for live telemetry. No measured accuracy yet.',
  },
  {
    name: 'DetectorBuilding2024',
    slug: 'orp-sensor',
    language: 'Arduino',
    detail:
      'Arduino detector sketches that read an analog sensor, convert the voltage to a concentration, print the result, and light an LED for the matching range.',
  },
]

export const publication = {
  title: 'Move Like Us! The Science of Robot Muscles: For Young Robotics Enthusiasts',
  detail: '2025. Authored, edited, and self-published.',
  progress: 'CSR-X manuscript on biologically inspired self-healing neural networks, in progress.',
}
