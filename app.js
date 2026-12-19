// Future Human Daily - Podcast Engine & Web Application
document.addEventListener('DOMContentLoaded', () => {
    // --- Episode Database ---
    const episodes = [
        {
            id: 'ep-weekend-sat-20261219',
            number: 'WEEKEND RECAP',
            date: 'December 19, 2026',
            title: 'Saturday Weekend Recap: Post-Quantum Cryptography and Cloud Seeding',
            subtitle: 'Veda and Rami recap a week of invisible architectures, exploring how lattice-based mathematics is safeguarding digital secrets against future quantum computers and how autonomous drones are seeding clouds to prevent damaging hail.',
            duration: '09:20',
            durationSeconds: 560,
            audioUrl: 'audio/ep-weekend-sat-20261219.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap a week of invisible architectures, exploring how lattice-based mathematics is safeguarding digital secrets against future quantum computers and how autonomous drones are seeding clouds to prevent damaging hail.</p>
            `
        },
        {
            id: 'fhd-20261216',
            number: 'DECEMBER 16, 2026',
            date: 'December 16, 2026',
            title: 'Cloud Seeding, Weather Modification & Hail Prevention',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how cloud seeding and autonomous drones coax rain and snow from storm clouds, how seeding mitigates hail damage, and the environmental and geopolitical questions surrounding weather modification.',
            duration: '10:16',
            durationSeconds: 616,
            audioUrl: 'audio/future_human_20261216.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 16, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how cloud seeding and autonomous drones coax rain and snow from storm clouds, how seeding mitigates hail damage, and the environmental and geopolitical questions surrounding weather modification.</p>
            `
        },

        {
            id: 'fhd-20261215',
            number: 'DECEMBER 15, 2026',
            date: 'December 15, 2026',
            title: 'Post-Quantum Cryptography & the Encryption Deadline',
            subtitle: 'Alex and Elena explore the looming threat quantum computers pose to current internet security and the sophisticated lattice-based mathematics being deployed to protect our digital lives.',
            duration: '08:57',
            durationSeconds: 537,
            audioUrl: 'audio/future_human_20261215.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 15, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Elena explore the looming threat quantum computers pose to current internet security and the sophisticated lattice-based mathematics being deployed to protect our digital lives.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261213',
            number: 'WEEKEND RECAP',
            date: 'December 13, 2026',
            title: 'Sunday AI Catchup: AI Mathematicians & Machine-Checked Proofs',
            subtitle: 'Veda and Rami explore how language models paired with formal proof assistants are tackling Olympiad-level mathematics, verifying complex research, and reshaping how we prove truth.',
            duration: '10:07',
            durationSeconds: 607,
            audioUrl: 'audio/ep-weekend-sun-20261213.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami explore how language models paired with formal proof assistants are tackling Olympiad-level mathematics, verifying complex research, and reshaping how we prove truth.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261212',
            number: 'WEEKEND RECAP',
            date: 'December 12, 2026',
            title: 'Saturday Weekend Recap: Mass Timber Skyscrapers and Living Microbes',
            subtitle: 'Veda and Rami cozy up with weekend coffee to revisit a fascinating week covering cross-laminated timber towers, internet-delivered touch, reusable rocketry, urban digital twins, and programmable gut bacteria.',
            duration: '09:01',
            durationSeconds: 541,
            audioUrl: 'audio/ep-weekend-sat-20261212.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami cozy up with weekend coffee to revisit a fascinating week covering cross-laminated timber towers, internet-delivered touch, reusable rocketry, urban digital twins, and programmable gut bacteria.</p>
            `
        },
        {
            id: 'fhd-20261211',
            number: 'DECEMBER 11, 2026',
            date: 'December 11, 2026',
            title: 'Engineered Gut Microbes as Living Medicine',
            subtitle: 'Alex and Dr. Elena Vance explore how synthetic biologists are turning probiotic bacteria into intelligent biological micro-factories capable of sensing gut inflammation and producing targeted therapeutics right on the spot.',
            duration: '09:15',
            durationSeconds: 555,
            audioUrl: 'audio/future_human_20261211.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 11, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Dr. Elena Vance explore how synthetic biologists are turning probiotic bacteria into intelligent biological micro-factories capable of sensing gut inflammation and producing targeted therapeutics right on the spot.</p>
            `
        },

        {
            id: 'fhd-20261210',
            number: 'DECEMBER 10, 2026',
            date: 'December 10, 2026',
            title: 'Digital Twins & Simulating Entire Cities',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore digital twins—real-time software replicas of factories, power grids, and whole cities that let engineers model storms, traffic failures, and blackouts before they ever happen in the physical world.',
            duration: '10:40',
            durationSeconds: 640,
            audioUrl: 'audio/future_human_20261210.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 10, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore digital twins—real-time software replicas of factories, power grids, and whole cities that let engineers model storms, traffic failures, and blackouts before they ever happen in the physical world.</p>
            `
        },

        {
            id: 'fhd-20261209',
            number: 'DECEMBER 09, 2026',
            date: 'December 09, 2026',
            title: 'Fully Reusable Rockets & the Collapsing Cost of Orbit',
            subtitle: 'Alex and Elena explore how mid-air booster catches and orbital refueling are driving down launch costs, enabling new frontiers in space science, satellite networks, and zero-gravity manufacturing.',
            duration: '09:02',
            durationSeconds: 542,
            audioUrl: 'audio/future_human_20261209.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 09, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Elena explore how mid-air booster catches and orbital refueling are driving down launch costs, enabling new frontiers in space science, satellite networks, and zero-gravity manufacturing.</p>
            `
        },

        {
            id: 'fhd-20261208',
            number: 'DECEMBER 08, 2026',
            date: 'December 08, 2026',
            title: 'Haptic Technology & Sending Touch Over the Internet',
            subtitle: 'Alex and Elena explore the cutting-edge of haptic technology, discussing how ultrasound and vibrotactile systems are bringing the sense of touch to the digital world.',
            duration: '09:15',
            durationSeconds: 555,
            audioUrl: 'audio/future_human_20261208.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 08, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Elena explore the cutting-edge of haptic technology, discussing how ultrasound and vibrotactile systems are bringing the sense of touch to the digital world.</p>
            `
        },

        {
            id: 'fhd-20261207',
            number: 'DECEMBER 07, 2026',
            date: 'December 07, 2026',
            title: 'Mass Timber Skyscrapers & the Return of Wooden Cities',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how engineered cross-laminated timber is transforming urban skylines, locking away carbon, and creating fire-resistant, earthquake-friendly wooden skyscrapers.',
            duration: '09:30',
            durationSeconds: 570,
            audioUrl: 'audio/future_human_20261207.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 07, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how engineered cross-laminated timber is transforming urban skylines, locking away carbon, and creating fire-resistant, earthquake-friendly wooden skyscrapers.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261206',
            number: 'WEEKEND RECAP',
            date: 'December 06, 2026',
            title: 'Sunday AI Catchup: Self-Driving Science Labs & AI That Runs Experiments',
            subtitle: 'Veda and Rami explore closed-loop self-driving laboratories where artificial intelligence designs experiments, robotic arms run them overnight, and real-time results feed straight back into the next hypothesis.',
            duration: '09:17',
            durationSeconds: 557,
            audioUrl: 'audio/ep-weekend-sun-20261206.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami explore closed-loop self-driving laboratories where artificial intelligence designs experiments, robotic arms run them overnight, and real-time results feed straight back into the next hypothesis.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261205',
            number: 'WEEKEND RECAP',
            date: 'December 05, 2026',
            title: 'Saturday Weekend Recap: Thermal Batteries and 3D Bioprinting',
            subtitle: 'Veda and Rami recap a week of breakthroughs covering industrial thermal batteries, vascularized 3D bioprinting, planetary defense against asteroids, and light-recipe vertical farming.',
            duration: '09:26',
            durationSeconds: 566,
            audioUrl: 'audio/ep-weekend-sat-20261205.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap a week of breakthroughs covering industrial thermal batteries, vascularized 3D bioprinting, planetary defense against asteroids, and light-recipe vertical farming.</p>
            `
        },
        {
            id: 'fhd-20261204',
            number: 'DECEMBER 04, 2026',
            date: 'December 04, 2026',
            title: 'Vertical Farming & LED Light Recipes for Crops',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how indoor stacked towers and customized LED light spectrums enable vertical farms to grow fresh produce year-round using ninety-five percent less water.',
            duration: '10:06',
            durationSeconds: 606,
            audioUrl: 'audio/future_human_20261204.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 04, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how indoor stacked towers and customized LED light spectrums enable vertical farms to grow fresh produce year-round using ninety-five percent less water.</p>
            `
        },

        {
            id: 'fhd-20261202',
            number: 'DECEMBER 02, 2026',
            date: 'December 02, 2026',
            title: 'Planetary Defense & Nudging Asteroids Off Course',
            subtitle: 'Alex and Dr. Elena Vance explore how humanity protects Earth from hazardous asteroids using kinetic impactors, gravity tractors, and next-generation space telescopes.',
            duration: '08:46',
            durationSeconds: 526,
            audioUrl: 'audio/future_human_20261202.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 02, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Dr. Elena Vance explore how humanity protects Earth from hazardous asteroids using kinetic impactors, gravity tractors, and next-generation space telescopes.</p>
            `
        },

        {
            id: 'fhd-20261201',
            number: 'DECEMBER 01, 2026',
            date: 'December 01, 2026',
            title: '3D Bioprinting & Lab-Grown Transplant Tissue',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how 3D bioprinting is moving from simple cartilage and skin grafts toward fully vascularized, functional transplant organs.',
            duration: '10:38',
            durationSeconds: 638,
            audioUrl: 'audio/future_human_20261201.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is December 01, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how 3D bioprinting is moving from simple cartilage and skin grafts toward fully vascularized, functional transplant organs.</p>
            `
        },

        {
            id: 'fhd-20261130',
            number: 'NOVEMBER 30, 2026',
            date: 'November 30, 2026',
            title: 'Thermal Batteries & Storing Electricity as Red-Hot Heat',
            subtitle: 'Alex and Dr. Elena Vance explore how thermal batteries convert cheap solar power into fifteen-hundred-degree heat stored inside brick and graphite, offering heavy industry a pathway to zero-carbon manufacturing.',
            duration: '08:44',
            durationSeconds: 524,
            audioUrl: 'audio/future_human_20261130.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 30, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Dr. Elena Vance explore how thermal batteries convert cheap solar power into fifteen-hundred-degree heat stored inside brick and graphite, offering heavy industry a pathway to zero-carbon manufacturing.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261129',
            number: 'WEEKEND RECAP',
            date: 'November 29, 2026',
            title: 'Sunday AI Catchup: AI Materials Discovery & Millions of New Crystals',
            subtitle: 'Veda and Rami explore how AI models and autonomous robotic labs are predicting and synthesizing millions of stable new crystal structures to revolutionize batteries, solar panels, and microchips.',
            duration: '09:43',
            durationSeconds: 583,
            audioUrl: 'audio/ep-weekend-sun-20261129.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami explore how AI models and autonomous robotic labs are predicting and synthesizing millions of stable new crystal structures to revolutionize batteries, solar panels, and microchips.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261128',
            number: 'WEEKEND RECAP',
            date: 'November 28, 2026',
            title: 'Saturday Weekend Recap: Optical Atomic Clocks and Brain Washing Sleep',
            subtitle: 'Veda and Rami recap a week of breakthroughs on Future Human Daily, covering small modular reactors, ultra-precise atomic clocks, the brain's glymphatic system, green steel, and wave-bending metamaterials.',
            duration: '09:15',
            durationSeconds: 555,
            audioUrl: 'audio/ep-weekend-sat-20261128.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap a week of breakthroughs on Future Human Daily, covering small modular reactors, ultra-precise atomic clocks, the brain's glymphatic system, green steel, and wave-bending metamaterials.</p>
            `
        },
        {
            id: 'fhd-20261127',
            number: 'NOVEMBER 27, 2026',
            date: 'November 27, 2026',
            title: 'Metamaterials & Bending Light Around Objects',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore metamaterials—engineered structures smaller than a wavelength that can bend light, sound, and radio waves in ways nature never intended, opening the door to flat lenses and wave-cloaking technology.',
            duration: '09:05',
            durationSeconds: 545,
            audioUrl: 'audio/future_human_20261127.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 27, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore metamaterials—engineered structures smaller than a wavelength that can bend light, sound, and radio waves in ways nature never intended, opening the door to flat lenses and wave-cloaking technology.</p>
            `
        },

        {
            id: 'fhd-20261126',
            number: 'NOVEMBER 26, 2026',
            date: 'November 26, 2026',
            title: 'Green Hydrogen Electrolyzers & Decarbonizing Steel',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how green hydrogen electrolyzers split water to replace coal in steelmaking, tackling one of heavy industry\'s largest sources of carbon emissions.',
            duration: '09:25',
            durationSeconds: 565,
            audioUrl: 'audio/future_human_20261126.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 26, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how green hydrogen electrolyzers split water to replace coal in steelmaking, tackling one of heavy industry\'s largest sources of carbon emissions.</p>
            `
        },

        {
            id: 'fhd-20261125',
            number: 'NOVEMBER 25, 2026',
            date: 'November 25, 2026',
            title: 'The Glymphatic System & How Sleep Washes the Brain',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore the glymphatic system—the nightly biological rinse that flushes metabolic waste and toxic proteins from the brain during deep sleep—and its critical role in preventing Alzheimer\'s disease.',
            duration: '09:48',
            durationSeconds: 588,
            audioUrl: 'audio/future_human_20261125.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 25, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore the glymphatic system—the nightly biological rinse that flushes metabolic waste and toxic proteins from the brain during deep sleep—and its critical role in preventing Alzheimer\'s disease.</p>
            `
        },

        {
            id: 'fhd-20261124',
            number: 'NOVEMBER 24, 2026',
            date: 'November 24, 2026',
            title: 'Optical Atomic Clocks & Redefining the Second',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore optical atomic clocks—timekeepers so precise they would not lose a second over fourteen billion years—and how their sensitivity to gravitational time dilation is turning timekeeping into a tool for mapping Earth and deep space.',
            duration: '09:23',
            durationSeconds: 563,
            audioUrl: 'audio/future_human_20261124.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 24, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore optical atomic clocks—timekeepers so precise they would not lose a second over fourteen billion years—and how their sensitivity to gravitational time dilation is turning timekeeping into a tool for mapping Earth and deep space.</p>
            `
        },

        {
            id: 'fhd-20261123',
            number: 'NOVEMBER 23, 2026',
            date: 'November 23, 2026',
            title: 'Small Modular Nuclear Reactors & Factory-Built Power Plants',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how small modular nuclear reactors (SMRs) built on factory assembly lines could revolutionize clean power for data centers, remote towns, and heavy industry through passive safety physics.',
            duration: '09:15',
            durationSeconds: 555,
            audioUrl: 'audio/future_human_20261123.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 23, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how small modular nuclear reactors (SMRs) built on factory assembly lines could revolutionize clean power for data centers, remote towns, and heavy industry through passive safety physics.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261122',
            number: 'WEEKEND RECAP',
            date: 'November 22, 2026',
            title: 'Sunday AI Catchup: AI Video, Deepfake Detection & Invisible Watermarks',
            subtitle: 'Veda and Rami explore the ongoing arms race between ultra-realistic AI video generation and the invisible watermarks and content credentials designed to keep visual truth intact.',
            duration: '09:30',
            durationSeconds: 570,
            audioUrl: 'audio/ep-weekend-sun-20261122.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami explore the ongoing arms race between ultra-realistic AI video generation and the invisible watermarks and content credentials designed to keep visual truth intact.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261121',
            number: 'WEEKEND RECAP',
            date: 'November 21, 2026',
            title: 'Saturday Weekend Recap: Designer Proteins and Lunar Fuel',
            subtitle: 'Veda and Rami recap an exciting week covering AI protein design, lunar ice mining for rocket fuel, and self-healing bacterial concrete.',
            duration: '08:42',
            durationSeconds: 522,
            audioUrl: 'audio/ep-weekend-sat-20261121.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap an exciting week covering AI protein design, lunar ice mining for rocket fuel, and self-healing bacterial concrete.</p>
            `
        },
        {
            id: 'fhd-20261119',
            number: 'NOVEMBER 19, 2026',
            date: 'November 19, 2026',
            title: 'Self-Healing Concrete & Living Building Materials',
            subtitle: 'Alex and Elena explore self-healing concrete and living building materials, discovering how dormant bacterial spores encapsulated in cement wake up upon cracking to produce limestone and repair structures from within.',
            duration: '09:05',
            durationSeconds: 545,
            audioUrl: 'audio/future_human_20261119.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 19, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Elena explore self-healing concrete and living building materials, discovering how dormant bacterial spores encapsulated in cement wake up upon cracking to produce limestone and repair structures from within.</p>
            `
        },

        {
            id: 'fhd-20261118',
            number: 'NOVEMBER 18, 2026',
            date: 'November 18, 2026',
            title: 'Lunar Ice Mining & Making Rocket Fuel on the Moon',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how harvesting water ice from permanently shadowed lunar craters and splitting it into hydrogen and oxygen could transform the Moon into a deep-space gas station.',
            duration: '08:39',
            durationSeconds: 519,
            audioUrl: 'audio/future_human_20261118.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 18, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how harvesting water ice from permanently shadowed lunar craters and splitting it into hydrogen and oxygen could transform the Moon into a deep-space gas station.</p>
            `
        },

        {
            id: 'fhd-20261116',
            number: 'NOVEMBER 16, 2026',
            date: 'November 16, 2026',
            title: 'AI Protein Design & Custom-Built Enzymes',
            subtitle: 'Generative AI models are no longer just predicting natural proteins—they are designing brand-new molecular machines from scratch. Host Alex Mercer and Dr. Elena Vance explore how custom-built enzymes could revolutionize antivenoms, industrial carbon capture, and the future of bio-engineering.',
            duration: '09:11',
            durationSeconds: 551,
            audioUrl: 'audio/future_human_20261116.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 16, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Generative AI models are no longer just predicting natural proteins—they are designing brand-new molecular machines from scratch. Host Alex Mercer and Dr. Elena Vance explore how custom-built enzymes could revolutionize antivenoms, industrial carbon capture, and the future of bio-engineering.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261115',
            number: 'WEEKEND RECAP',
            date: 'November 15, 2026',
            title: 'Sunday AI Catchup: AI-Discovered Drugs Entering Clinical Trials',
            subtitle: 'Veda and Rami explore how artificial intelligence is drastically compressing the decade-long pipeline for drug discovery and bringing the first generative biological molecules into human clinical trials.',
            duration: '08:58',
            durationSeconds: 538,
            audioUrl: 'audio/ep-weekend-sun-20261115.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami explore how artificial intelligence is drastically compressing the decade-long pipeline for drug discovery and bringing the first generative biological molecules into human clinical trials.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261114',
            number: 'WEEKEND RECAP',
            date: 'November 14, 2026',
            title: 'Saturday Weekend Recap: Cultivated Steaks & Inner-Ear Hair Cells',
            subtitle: 'Veda and Rami recap a fascinating week of science, exploring lab-grown meats, biological computer logic, gene therapies for hearing restoration, and salt-based sodium-ion grid batteries.',
            duration: '09:45',
            durationSeconds: 585,
            audioUrl: 'audio/ep-weekend-sat-20261114.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap a fascinating week of science, exploring lab-grown meats, biological computer logic, gene therapies for hearing restoration, and salt-based sodium-ion grid batteries.</p>
            `
        },
        {
            id: 'fhd-20261113',
            number: 'NOVEMBER 13, 2026',
            date: 'November 13, 2026',
            title: 'Sodium-Ion Batteries & Energy Storage Beyond Lithium',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how sodium-ion batteries—built from abundant table salt elements—are poised to transform renewable grid storage with cheaper, safer, and ethically sourced chemistry.',
            duration: '09:20',
            durationSeconds: 560,
            audioUrl: 'audio/future_human_20261113.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 13, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how sodium-ion batteries—built from abundant table salt elements—are poised to transform renewable grid storage with cheaper, safer, and ethically sourced chemistry.</p>
            `
        },

        {
            id: 'fhd-20261112',
            number: 'NOVEMBER 12, 2026',
            date: 'November 12, 2026',
            title: 'Regenerating Inner-Ear Hair Cells to Reverse Hearing Loss',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how novel gene therapies and small-molecule drug cocktails are coaxing the cochlea to regrow sensory hair cells, offering a potential cure for permanent sensorineural hearing loss.',
            duration: '11:05',
            durationSeconds: 665,
            audioUrl: 'audio/future_human_20261112.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 12, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how novel gene therapies and small-molecule drug cocktails are coaxing the cochlea to regrow sensory hair cells, offering a potential cure for permanent sensorineural hearing loss.</p>
            `
        },

        {
            id: 'fhd-20261110',
            number: 'NOVEMBER 10, 2026',
            date: 'November 10, 2026',
            title: 'Synthetic Biology & Cellular Logic Gates',
            subtitle: 'Programming living cells like computer code to hunt down diseases, manufacture clean fuels, and heal human tissues with Dr. Elena Vance & Alex Mercer.',
            duration: '09:21',
            durationSeconds: 561,
            audioUrl: 'audio/future_human_20261110.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 10, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Programming living cells like computer code to hunt down diseases, manufacture clean fuels, and heal human tissues with Dr. Elena Vance & Alex Mercer.</p>
            `
        },

        {
            id: 'fhd-20261109',
            number: 'NOVEMBER 09, 2026',
            date: 'November 09, 2026',
            title: 'Cultivated Meat & Growing Steak From Cells',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how cellular agriculture grows genuine animal muscle and fat inside bioreactors, dissecting the bio-scaffolding, fluid dynamics, cost barriers, and vascularization challenges standing between lab-grown steak and grocery store shelves.',
            duration: '09:30',
            durationSeconds: 570,
            audioUrl: 'audio/future_human_20261109.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 09, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how cellular agriculture grows genuine animal muscle and fat inside bioreactors, dissecting the bio-scaffolding, fluid dynamics, cost barriers, and vascularization challenges standing between lab-grown steak and grocery store shelves.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261108',
            number: 'WEEKEND RECAP',
            date: 'November 08, 2026',
            title: 'Sunday AI Catchup: Robot Foundation Models & Teaching Machines General Skills',
            subtitle: 'Veda and Rami unpack how robot foundation models are teaching physical machines general-purpose motor skills, moving robotics past rigid programming into adaptive home and industrial helpers.',
            duration: '09:35',
            durationSeconds: 575,
            audioUrl: 'audio/ep-weekend-sun-20261108.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami unpack how robot foundation models are teaching physical machines general-purpose motor skills, moving robotics past rigid programming into adaptive home and industrial helpers.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261107',
            number: 'WEEKEND RECAP',
            date: 'November 07, 2026',
            title: 'Saturday Weekend Recap: Superhot Geothermal and Smart Contact Lenses',
            subtitle: 'Veda and Rami recap a week of groundbreaking engineering, covering orbital solar power, plastic-eating enzymes, bio-assisted exoskeletons, plasma geothermal drilling, and smart contact lenses.',
            duration: '09:34',
            durationSeconds: 574,
            audioUrl: 'audio/ep-weekend-sat-20261107.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap a week of groundbreaking engineering, covering orbital solar power, plastic-eating enzymes, bio-assisted exoskeletons, plasma geothermal drilling, and smart contact lenses.</p>
            `
        },
        {
            id: 'fhd-20261106',
            number: 'NOVEMBER 06, 2026',
            date: 'November 06, 2026',
            title: 'Smart Contact Lenses & Displays on Your Eyeball',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore the engineering behind smart contact lenses, detailing how researchers squeeze micro-LEDs, wireless power coils, and biochemical sensors onto soft ocular polymer lenses.',
            duration: '10:00',
            durationSeconds: 600,
            audioUrl: 'audio/future_human_20261106.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 06, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore the engineering behind smart contact lenses, detailing how researchers squeeze micro-LEDs, wireless power coils, and biochemical sensors onto soft ocular polymer lenses.</p>
            `
        },

        {
            id: 'fhd-20261105',
            number: 'NOVEMBER 05, 2026',
            date: 'November 05, 2026',
            title: 'Superhot Rock Geothermal & Drilling With Plasma',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how high-power millimeter-wave energy beams could drill twenty kilometers into Earth\'s crust to tap limitless superhot geothermal energy anywhere on the planet.',
            duration: '08:49',
            durationSeconds: 529,
            audioUrl: 'audio/future_human_20261105.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 05, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how high-power millimeter-wave energy beams could drill twenty kilometers into Earth\'s crust to tap limitless superhot geothermal energy anywhere on the planet.</p>
            `
        },

        {
            id: 'fhd-20261104',
            number: 'NOVEMBER 04, 2026',
            date: 'November 04, 2026',
            title: 'Powered Exoskeletons & Restoring Human Mobility',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how powered exoskeletons read biological signals to help stroke survivors walk again and protect industrial workers from severe physical strain.',
            duration: '08:41',
            durationSeconds: 521,
            audioUrl: 'audio/future_human_20261104.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 04, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how powered exoskeletons read biological signals to help stroke survivors walk again and protect industrial workers from severe physical strain.</p>
            `
        },

        {
            id: 'fhd-20261103',
            number: 'NOVEMBER 03, 2026',
            date: 'November 03, 2026',
            title: 'Plastic-Eating Enzymes & Infinite Recycling',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how engineered enzymes can disassemble PET plastic into raw chemical building blocks, opening the door to infinite recycling without quality loss.',
            duration: '09:55',
            durationSeconds: 595,
            audioUrl: 'audio/future_human_20261103.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 03, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how engineered enzymes can disassemble PET plastic into raw chemical building blocks, opening the door to infinite recycling without quality loss.</p>
            `
        },

        {
            id: 'fhd-20261102',
            number: 'NOVEMBER 02, 2026',
            date: 'November 02, 2026',
            title: 'Orbital Solar Stations & Microwave Beaming to Earth',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how collecting uninterrupted sunlight in geostationary orbit and beaming it to Earth via microwaves could provide 24/7 clean baseload power, driven by rapidly plummeting launch costs.',
            duration: '09:58',
            durationSeconds: 598,
            audioUrl: 'audio/future_human_20261102.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is November 02, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how collecting uninterrupted sunlight in geostationary orbit and beaming it to Earth via microwaves could provide 24/7 clean baseload power, driven by rapidly plummeting launch costs.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261101',
            number: 'WEEKEND RECAP',
            date: 'November 01, 2026',
            title: 'Sunday AI Catchup: On-Device AI & Small Language Models in Your Pocket',
            subtitle: 'Veda and Rami break down how quantization and distillation allow powerful language models to run locally on smartphones and laptops, offering total data privacy and zero-latency performance.',
            duration: '08:29',
            durationSeconds: 509,
            audioUrl: 'audio/ep-weekend-sun-20261101.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami break down how quantization and distillation allow powerful language models to run locally on smartphones and laptops, offering total data privacy and zero-latency performance.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261031',
            number: 'WEEKEND RECAP',
            date: 'October 31, 2026',
            title: 'Saturday Weekend Recap: Organ Xenotransplantation & Graphene Desalination',
            subtitle: 'Veda and Rami recap a powerful week on Future Human Daily, exploring breakthroughs in pig-to-human organ transplants, quantum error correction, graphene water desalination, precision fermentation dairy, and GLP-1 appetite rewiring.',
            duration: '08:15',
            durationSeconds: 495,
            audioUrl: 'audio/ep-weekend-sat-20261031.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap a powerful week on Future Human Daily, exploring breakthroughs in pig-to-human organ transplants, quantum error correction, graphene water desalination, precision fermentation dairy, and GLP-1 appetite rewiring.</p>
            `
        },
        {
            id: 'fhd-20261030',
            number: 'OCTOBER 30, 2026',
            date: 'October 30, 2026',
            title: 'GLP-1 Medicines & the Science of Appetite Rewiring',
            subtitle: 'We explore how the latest class of weight-loss drugs goes beyond the stomach to quiet the brain\'s food noise, and why scientists are optimistic about their impact on systemic health.',
            duration: '08:17',
            durationSeconds: 497,
            audioUrl: 'audio/future_human_20261030.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 30, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>We explore how the latest class of weight-loss drugs goes beyond the stomach to quiet the brain\'s food noise, and why scientists are optimistic about their impact on systemic health.</p>
            `
        },

        {
            id: 'fhd-20261029',
            number: 'OCTOBER 29, 2026',
            date: 'October 29, 2026',
            title: 'Precision Fermentation & Animal-Free Dairy',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how engineered microorganisms in steel fermenters are producing real milk proteins, egg whites, and human-identical collagen without animal farming.',
            duration: '09:44',
            durationSeconds: 584,
            audioUrl: 'audio/future_human_20261029.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 29, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how engineered microorganisms in steel fermenters are producing real milk proteins, egg whites, and human-identical collagen without animal farming.</p>
            `
        },

        {
            id: 'fhd-20261028',
            number: 'OCTOBER 28, 2026',
            date: 'October 28, 2026',
            title: 'Graphene Membranes & Low-Energy Desalination',
            subtitle: 'Alex and Dr. Elena Vance discuss how atom-thin graphene sieves could drastically reduce the energy cost of turning seawater into drinking water.',
            duration: '08:27',
            durationSeconds: 507,
            audioUrl: 'audio/future_human_20261028.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 28, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Dr. Elena Vance discuss how atom-thin graphene sieves could drastically reduce the energy cost of turning seawater into drinking water.</p>
            `
        },

        {
            id: 'fhd-20261027',
            number: 'OCTOBER 27, 2026',
            date: 'October 27, 2026',
            title: 'Quantum Error Correction & the Logical Qubit Milestone',
            subtitle: 'Alex and Dr. Elena Vance discuss why quantum computers are so fragile and how bundling noisy physical qubits into reliable logical qubits is the key to unlocking practical quantum computing.',
            duration: '08:37',
            durationSeconds: 517,
            audioUrl: 'audio/future_human_20261027.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 27, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Dr. Elena Vance discuss why quantum computers are so fragile and how bundling noisy physical qubits into reliable logical qubits is the key to unlocking practical quantum computing.</p>
            `
        },

        {
            id: 'fhd-20261026',
            number: 'OCTOBER 26, 2026',
            date: 'October 26, 2026',
            title: 'Pig-to-Human Xenotransplantation & Ending the Organ Waitlist',
            subtitle: 'Alex and Dr. Elena Vance explore the cutting edge of xenotransplantation in 2026, examining how complex gene editing is turning pig kidneys and hearts into life-saving, reject-proof human organs.',
            duration: '09:44',
            durationSeconds: 584,
            audioUrl: 'audio/future_human_20261026.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 26, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Dr. Elena Vance explore the cutting edge of xenotransplantation in 2026, examining how complex gene editing is turning pig kidneys and hearts into life-saving, reject-proof human organs.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261025',
            number: 'WEEKEND RECAP',
            date: 'October 25, 2026',
            title: 'Sunday AI Catchup: Autonomous Coding Agents & the Changing Job of a Software Engineer',
            subtitle: 'Veda and Rami unpack how autonomous coding agents are shifting software engineering from line-by-line syntax writing to high-level architecture and verification, exploring both the massive productivity gains and the subtle risks of automation complacency.',
            duration: '09:44',
            durationSeconds: 584,
            audioUrl: 'audio/ep-weekend-sun-20261025.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami unpack how autonomous coding agents are shifting software engineering from line-by-line syntax writing to high-level architecture and verification, exploring both the massive productivity gains and the subtle risks of automation complacency.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261024',
            number: 'WEEKEND RECAP',
            date: 'October 24, 2026',
            title: 'Saturday Weekend Recap: Compact Fusion and Tactile Robot Hands',
            subtitle: 'Veda and Rami recap a week of high-precision frontiers, from phage therapies and compact fusion reactors to cancer liquid biopsies, tactile robot hands, and turning carbon into stone.',
            duration: '09:22',
            durationSeconds: 562,
            audioUrl: 'audio/ep-weekend-sat-20261024.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap a week of high-precision frontiers, from phage therapies and compact fusion reactors to cancer liquid biopsies, tactile robot hands, and turning carbon into stone.</p>
            `
        },
        {
            id: 'fhd-20261023',
            number: 'OCTOBER 23, 2026',
            date: 'October 23, 2026',
            title: 'Direct Air Capture & Turning Carbon Dioxide Into Stone',
            subtitle: 'Alex and Elena explore the engineering behind Direct Air Capture technology and the process of mineralizing atmospheric carbon dioxide deep underground.',
            duration: '08:22',
            durationSeconds: 502,
            audioUrl: 'audio/future_human_20261023.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 23, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Elena explore the engineering behind Direct Air Capture technology and the process of mineralizing atmospheric carbon dioxide deep underground.</p>
            `
        },

        {
            id: 'fhd-20261022',
            number: 'OCTOBER 22, 2026',
            date: 'October 22, 2026',
            title: 'Dexterous Robot Hands & Tactile Sensing Skin',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore why picking up an egg remains harder for robots than mastering chess, and how high-density tactile sensing skins and neuromorphic reflexes are finally giving machines human-grade touch.',
            duration: '11:17',
            durationSeconds: 677,
            audioUrl: 'audio/future_human_20261022.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 22, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore why picking up an egg remains harder for robots than mastering chess, and how high-density tactile sensing skins and neuromorphic reflexes are finally giving machines human-grade touch.</p>
            `
        },

        {
            id: 'fhd-20261021',
            number: 'OCTOBER 21, 2026',
            date: 'October 21, 2026',
            title: 'Liquid Biopsies & Detecting Cancer From a Blood Draw',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore liquid biopsies, unpacking how sequencing fragments of circulating tumor DNA and epigenetic markers in the bloodstream could revolutionize early cancer detection.',
            duration: '09:53',
            durationSeconds: 593,
            audioUrl: 'audio/future_human_20261021.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 21, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore liquid biopsies, unpacking how sequencing fragments of circulating tumor DNA and epigenetic markers in the bloodstream could revolutionize early cancer detection.</p>
            `
        },

        {
            id: 'fhd-20261020',
            number: 'OCTOBER 20, 2026',
            date: 'October 20, 2026',
            title: 'Superconducting Magnets & the Race to Compact Fusion',
            subtitle: 'Alex and Elena explore how breakthrough high-temperature superconducting tape is shrinking fusion reactors from international megaprojects into modular, truck-transportable power plants.',
            duration: '09:54',
            durationSeconds: 594,
            audioUrl: 'audio/future_human_20261020.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 20, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Elena explore how breakthrough high-temperature superconducting tape is shrinking fusion reactors from international megaprojects into modular, truck-transportable power plants.</p>
            `
        },

        {
            id: 'fhd-20261019',
            number: 'OCTOBER 19, 2026',
            date: 'October 19, 2026',
            title: 'Phage Therapy & Viruses That Hunt Superbugs',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore phage therapy, uncovering how Earth\'s most abundant natural predators are being engineered to defeat antibiotic-resistant superbugs with surgical precision.',
            duration: '11:08',
            durationSeconds: 668,
            audioUrl: 'audio/future_human_20261019.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 19, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore phage therapy, uncovering how Earth\'s most abundant natural predators are being engineered to defeat antibiotic-resistant superbugs with surgical precision.</p>
            `
        },

        {
            id: 'ep-weekend-sun-20261018',
            number: 'WEEKEND RECAP',
            date: 'October 18, 2026',
            title: 'Sunday AI Catchup: AI Weather Forecasting & Predicting Storms in Seconds',
            subtitle: 'Veda and Rami unpack how neural weather models are beating billion-dollar supercomputers on single chips, revolutionizing storm warnings while confronting the challenge of unprecedented climate extremes.',
            duration: '07:48',
            durationSeconds: 468,
            audioUrl: 'audio/ep-weekend-sun-20261018.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami unpack how neural weather models are beating billion-dollar supercomputers on single chips, revolutionizing storm warnings while confronting the challenge of unprecedented climate extremes.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261017',
            number: 'WEEKEND RECAP',
            date: 'October 17, 2026',
            title: 'Saturday Weekend Recap: Solid-State Batteries and Prime Editing',
            subtitle: 'Veda and Rami recap a blockbuster week covering GPS-free quantum navigation, ambient wireless energy, ten-minute solid-state EV charging, CRISPR's precision base and prime editing, and perovskite tandem solar power.',
            duration: '09:38',
            durationSeconds: 578,
            audioUrl: 'audio/ep-weekend-sat-20261017.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda and Rami recap a blockbuster week covering GPS-free quantum navigation, ambient wireless energy, ten-minute solid-state EV charging, CRISPR's precision base and prime editing, and perovskite tandem solar power.</p>
            `
        },
        {
            id: 'fhd-20261016',
            number: 'OCTOBER 16, 2026',
            date: 'October 16, 2026',
            title: 'Perovskite Tandem Solar Cells & Paint-On Power',
            subtitle: 'Alex and Dr. Elena Vance explore how stacking perovskite crystals on silicon is breaking the efficiency ceiling of solar energy and the engineering hurdles remaining for commercial adoption.',
            duration: '09:12',
            durationSeconds: 552,
            audioUrl: 'audio/future_human_20261016.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 16, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Dr. Elena Vance explore how stacking perovskite crystals on silicon is breaking the efficiency ceiling of solar energy and the engineering hurdles remaining for commercial adoption.</p>
            `
        },

        {
            id: 'fhd-20261015',
            number: 'OCTOBER 15, 2026',
            date: 'October 15, 2026',
            title: 'Base Editing & Prime Editing: CRISPR\'s Precision Pencil',
            subtitle: 'Alex Mercer and Dr. Elena Vance explore how base and prime editing move beyond traditional CRISPR scissors to chemically rewrite single DNA letters, paving the way for one-shot cures for sickle cell disease and inherited high cholesterol.',
            duration: '10:49',
            durationSeconds: 649,
            audioUrl: 'audio/future_human_20261015.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 15, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex Mercer and Dr. Elena Vance explore how base and prime editing move beyond traditional CRISPR scissors to chemically rewrite single DNA letters, paving the way for one-shot cures for sickle cell disease and inherited high cholesterol.</p>
            `
        },

        {
            id: 'fhd-20261014',
            number: 'OCTOBER 14, 2026',
            date: 'October 14, 2026',
            title: 'Solid-State Batteries & the Ten-Minute EV Charge',
            subtitle: 'Alex and Dr. Vance explore how replacing flammable liquid electrolytes with solid ceramics and sulfides could eliminate battery fires, double range, and make charging an EV as fast as grabbing a morning cup of coffee.',
            duration: '10:28',
            durationSeconds: 628,
            audioUrl: 'audio/future_human_20261014.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 14, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Alex and Dr. Vance explore how replacing flammable liquid electrolytes with solid ceramics and sulfides could eliminate battery fires, double range, and make charging an EV as fast as grabbing a morning cup of coffee.</p>
            `
        },

        {
            id: 'fhd-20261013',
            number: 'OCTOBER 13, 2026',
            date: 'October 13, 2026',
            title: 'Biomimetic Energy & Wireless Resonant Power',
            subtitle: 'Powering future smart electronics through ambient RF harvesting and resonant magnetic coupling with Dr. Elena Vance & Alex Mercer.',
            duration: '08:28',
            durationSeconds: 508,
            audioUrl: 'audio/future_human_20261013.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 13, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Powering future smart electronics through ambient RF harvesting and resonant magnetic coupling with Dr. Elena Vance & Alex Mercer.</p>
            `
        },

        {
            id: 'fhd-20261012',
            number: 'OCTOBER 12, 2026',
            date: 'October 12, 2026',
            title: 'Quantum Gravimeters & GPS-Free Navigation',
            subtitle: 'Using cold atom interferometry and Earth\'s subtle gravitational variations to navigate anywhere on the planet without satellite signals with Dr. Elena Vance & Alex Mercer.',
            duration: '10:11',
            durationSeconds: 611,
            audioUrl: 'audio/future_human_20261012.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 12, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Using cold atom interferometry and Earth\'s subtle gravitational variations to navigate anywhere on the planet without satellite signals with Dr. Elena Vance & Alex Mercer.</p>
            `
        },


        {
            id: 'ep-weekend-sun-20261011',
            number: 'WEEKEND RECAP',
            date: 'October 11, 2026',
            title: 'Sunday AI Catchup: Neural Dust & Sub-Vocal Telepathy',
            subtitle: 'Veda & Rami wrap up the weekend with a relaxed catchup on ultrasound-powered neural dust, zero glial scarring, and sub-vocal speech decoding interfaces.',
            duration: '05:39',
            durationSeconds: 339,
            audioUrl: 'audio/ep-weekend-sun-20261011.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Sunday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Sunday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda & Rami wrap up the weekend with a relaxed catchup on ultrasound-powered neural dust, zero glial scarring, and sub-vocal speech decoding interfaces.</p>
            `
        },
        {
            id: 'ep-weekend-sat-20261010',
            number: 'WEEKEND RECAP',
            date: 'October 10, 2026',
            title: 'Saturday Weekend Recap: Photonic Chips & Whisper-Quiet Drones',
            subtitle: 'Veda & Rami kick back with Saturday morning coffee to break down light-speed photonic computing, split-second robotics reflexes, and toroidal delivery drones.',
            duration: '06:59',
            durationSeconds: 419,
            audioUrl: 'audio/ep-weekend-sat-20261010.mp3',
            tags: ['Weekend Recap', 'Veda & Rami', 'Saturday Recap'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'Happy Saturday! Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Veda & Rami kick back with Saturday morning coffee to break down light-speed photonic computing, split-second robotics reflexes, and toroidal delivery drones.</p>
            `
        },
        {
            id: 'fhd-20261009',
            number: 'OCTOBER 09, 2026',
            date: 'October 09, 2026',
            title: 'Synthetic Telepathy & High-Bandwidth Neural Interfaces',
            subtitle: 'Sub-vocal speech decoding, high-bandwidth cortical arrays, and mind-to-mind emotional intimacy without typing on glowing glass rectangles with Dr. Elena Vance & Alex Mercer.',
            duration: '03:06',
            durationSeconds: 186,
            audioUrl: 'audio/future_human_20261009.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 09, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Sub-vocal speech decoding, high-bandwidth cortical arrays, and mind-to-mind emotional intimacy without typing on glowing glass rectangles with Dr. Elena Vance & Alex Mercer.</p>
            `
        },

        {
            id: 'fhd-20261008',
            number: 'OCTOBER 08, 2026',
            date: 'October 08, 2026',
            title: 'Organoid Intelligence & DNA Biocomputing',
            subtitle: 'Living human neuron clusters wired to silicon microchips, and dense DNA data storage that stores all the world\'s knowledge in a single teaspoon with Dr. Elena Vance & Alex Mercer.',
            duration: '09:37',
            durationSeconds: 577,
            audioUrl: 'audio/future_human_20261008.mp3',
            tags: ['Future Human Daily', 'Alex & Elena', 'Bio-Computing', 'Emerging Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 08, 2026, and you\'re listening to Future Human Daily.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Living human neuron clusters wired to silicon microchips, and dense DNA data storage that stores all the world\'s knowledge in a single teaspoon with Dr. Elena Vance & Alex Mercer.</p>
            `
        },

        {
            id: 'ep-010',
            number: 'EPISODE 010',
            date: 'October 6, 2026',
            title: 'Neural Dust & Ultrasound-Powered Micro BCI Transceivers',
            subtitle: 'Wireless ultrasound neural sensors smaller than sand grains! Alex Mercer & Dr. Elena Vance break down battery-free BCI motes, zero glial scar formation, and electro-ceutical therapies.',
            duration: '04:33',
            durationSeconds: 273,
            audioUrl: 'audio/ep-010.mp3',
            tags: ['Neural Dust', 'BCI', 'Ultrasound', 'Bio-Electronics'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is October 6th, and you're listening to Future Human Daily. Today we are talking about Neural Dust.' },
                { time: '1:00', label: '[Rubber Ball Metaphor]', text: 'Acoustic ultrasound bouncing vs tissue attenuation.' },
                { time: '2:30', label: '[No Glial Scarring]', text: 'Microscopic sensors invisible to immune rejection.' },
                { time: '4:15', label: '[Electro-Ceutical Therapy]', text: 'Targeted nerve stimulation replacing daily pills.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Wireless ultrasound neural sensors smaller than sand grains! Alex Mercer & Dr. Elena Vance break down battery-free BCI motes, zero glial scar formation, and electro-ceutical therapies.</p>
            `
        },

                { time: '1:00', label: '[Rubber Ball Metaphor]', text: 'Acoustic ultrasound bouncing vs tissue attenuation.' },
                { time: '2:30', label: '[No Glial Scarring]', text: 'Microscopic sensors invisible to immune rejection.' },
                { time: '4:15', label: '[Electro-Ceutical Therapy]', text: 'Targeted nerve stimulation replacing daily pills.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Wireless ultrasound neural sensors smaller than sand grains! Alex Mercer & Dr. Elena Vance break down battery-free BCI motes, zero glial scar formation, and electro-ceutical therapies.</p>
            `
        },

                { time: '1:00', label: '[Rubber Ball Metaphor]', text: 'Acoustic ultrasound bouncing vs tissue attenuation.' },
                { time: '2:30', label: '[No Glial Scarring]', text: 'Microscopic sensors invisible to immune rejection.' },
                { time: '4:15', label: '[Electro-Ceutical Therapy]', text: 'Targeted nerve stimulation replacing daily pills.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Wireless ultrasound neural sensors smaller than sand grains! Alex Mercer & Dr. Elena Vance break down battery-free BCI motes, zero glial scar formation, and electro-ceutical therapies.</p>
            `
        },

        {
            id: 'unwritten-code-ep-002',
            number: 'THE UNWRITTEN CODE: EP 002',
            date: 'October 6, 2026',
            title: 'EP 002: Who Pays on Date Three? (And The Ghosting Slow-Fade)',
            subtitle: 'Maya Lin & Julian Cross unpack modern dating etiquette: who pays on date three, the subtle art of the polite wallet reach, and why the slow-fade text is emotional cowardice.',
            duration: '10:33',
            durationSeconds: 633,
            audioUrl: 'audio/unwritten_code_ep002_20261006.mp3',
            tags: ['The Unwritten Code', 'Maya & Julian', 'Modern Dating', 'Etiquette'],
            script: [
                { time: '0:00', label: '[Maya]', text: '[cheerful] Welcome back to The Unwritten Code, everyone! I am Maya Lin alongside Julian Cross, and today is Tuesday, October sixth.' },
                { time: '0:45', label: '[Julian]', text: '[warmly] Today\'s dilemma comes from Ryan in Chicago: on date three, who is actually responsible for picking up the bill?' },
                { time: '2:30', label: '[Maya]', text: '[playfully] The performative wallet reach—pulling out your card while praying the other person insists on paying!' },
                { time: '5:15', label: '[Julian]', text: '[chuckles] The slow-fade text message: psychological torture disguised as politeness.' },
                { time: '8:45', label: '[The Code]', text: 'Handing down The New Dating Code: normalize the date three split, banish the slow-fade, and keep voice notes under 90 seconds.' }
            ],
            notes: `
                <h4>The Unwritten Code — Episode 002</h4>
                <p><strong>Hosts:</strong> Maya Lin & Julian Cross</p>
                <p>Maya & Julian unpack modern dating etiquette: who pays on date three, the subtle art of the polite wallet reach, and why the slow-fade text message is emotional cowardice compared to honest closure.</p>
                <br>
                <h4>The New Dating Code:</h4>
                <ul>
                    <li><strong>Rule 1:</strong> The Date Three Split or Take-Turns Law.</li>
                    <li><strong>Rule 2:</strong> The Sincere Wallet Rule—if you pull out your card, be prepared to swipe.</li>
                    <li><strong>Rule 3:</strong> The 48-Hour Closure Mandate—banish the slow-fade forever.</li>
                    <li><strong>Rule 4:</strong> The Audio Memo Cap—keep early voice notes under 90 seconds.</li>
                </ul>
            `
        },

        {
            id: 'unwritten-code-ep-001',
            number: 'THE UNWRITTEN CODE: EP 001',
            date: 'October 5, 2026',
            title: 'EP 001: The Slack Thumbs-Up vs. The Reply-All Disaster',
            subtitle: 'Maya Lin & Julian Cross launch The Unwritten Code: workplace Slack anxiety, the cold thumbs-up emoji, the "No-Hello" typing bubble, and reply-all disasters.',
            duration: '10:44',
            durationSeconds: 644,
            audioUrl: 'audio/unwritten_code_ep001_20261005.mp3',
            tags: ['The Unwritten Code', 'Maya & Julian', 'Workplace Etiquette', 'Slack Culture'],
            script: [
                { time: '0:00', label: '[Maya]', text: '[cheerful] Welcome to the premiere of The Unwritten Code! I am Maya Lin alongside Julian Cross.' },
                { time: '1:00', label: '[Julian]', text: '[warmly] Deciphering micro-messages and modern workplace communication.' },
                { time: '3:00', label: '[Maya]', text: '[playfully] The existential terror of receiving a naked yellow thumbs-up emoji from your boss on Slack.' },
                { time: '5:30', label: '[Julian]', text: '[chuckles] The Reply-All disaster and company email meltdowns.' },
                { time: '8:45', label: '[The Code]', text: 'The New Workplace Code: upgrade your emoji, never send a standalone "Hey", and respect inbox sanity.' }
            ],
            notes: `
                <h4>The Unwritten Code — Episode 001</h4>
                <p><strong>Hosts:</strong> Maya Lin & Julian Cross</p>
                <p>Maya & Julian launch The Unwritten Code by unpacking modern workplace messaging anxiety: why does a thumbs-up emoji on Slack feel passive-aggressive, the agony of the 'No-Hello' typing bubble, and who is still hitting reply-all to company emails?</p>
            `
        },
                { time: '2:15', label: '[Claude Opus 5.5]', text: 'Deep dive into Opus 5.5 reasoning, context window stability, and cross-domain synthesis.' },
                { time: '8:30', label: '[Autonomous Cyber Defense]', text: 'Ethical AI security agents discovering micro-vulnerabilities in real-time.' },
                { time: '14:00', label: '[Solid State Energy]', text: 'Hybrid quantum battery modeling and 5-minute EV fast charging.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Welcome to the Future Human Daily Sunday Weekend Recap hosted by Veda and Rami! In this 20-minute Sunday edition, Veda and Rami unpack Claude Opus 5.5, autonomous AI cyber defense agents, and ultra-fast solid state battery simulations.</p>
                <br>
                <h4>Key Highlights:</h4>
                <ul>
                    <li><strong>Claude Opus 5.5 Deep Dive:</strong> Hierarchical reasoning & 2M token context stability.</li>
                    <li><strong>Autonomous Cyber Defense:</strong> Real-time software patch synthesis and ethical AI auditing.</li>
                    <li><strong>Solid-State Battery Tech:</strong> Quantum simulation breakthrough for 5-minute EV charging.</li>
                </ul>
            `
        },
        {
            id: 'unwritten-code-trailer',
            number: 'OFFICIAL TRAILER',
            date: 'October 3, 2026',
            title: 'Welcome to The Unwritten Code! (Premieres Monday, Oct 5)',
            subtitle: 'Meet Maya Lin & Julian Cross as they introduce the survival guide to modern human behavior, etiquette, and everyday micro-dilemmas.',
            duration: '1:08',
            durationSeconds: 68,
            audioUrl: 'audio/unwritten_code_trailer.mp3',
            tags: ['Official Trailer', 'Maya & Julian', 'Premieres Oct 5', 'Society & Etiquette'],
            script: [
                { time: '0:00', label: '[Maya]', text: '[warmly] [playfully] Have you ever received a Venmo request from a friend for two dollars and forty-seven cents... and wondered if modern society is completely broken?' },
                { time: '0:10', label: '[Julian]', text: '[chuckles] Or sat trapped in a twelve-person group chat wishing there was an eject button that didn\'t start an entire family war?' },
                { time: '0:20', label: '[Maya]', text: '[laughs] Welcome to The Unwritten Code—the survival guide to modern human behavior, etiquette, and life\'s weirdest everyday dilemmas.' },
                { time: '0:30', label: '[Julian]', text: '[warmly] I am Julian Cross...' },
                { time: '0:35', label: '[Maya]', text: '...and I am Maya Lin. Every weekday morning, we unpack the unspoken rules nobody taught you in school—from office Slack anxiety and first-date politics, to who actually owns the middle seat armrests on an airplane.' },
                { time: '0:50', label: '[Julian]', text: '[chuckles] Plus, every Saturday on The Weekend Docket, we put your wildest real-life dilemmas on trial and hand down the definitive verdict.' },
                { time: '0:58', label: '[Maya]', text: '[excitedly] Our daily drops start this Monday, October 5th! Hit the follow button right now on Spotify and Apple Podcasts so you never miss an episode.' },
                { time: '1:06', label: '[Julian]', text: '[warmly] See you Monday morning. Don\'t break the code!' }
            ],
            notes: `
                <h4>The Unwritten Code: Official Launch Trailer</h4>
                <p><strong>Premiering:</strong> Monday, October 5th, 2026.</p>
                <p>Join co-hosts <strong>Maya Lin</strong> & <strong>Julian Cross</strong> every weekday morning for 6–8 minute deep dives into the hilarious, awkward, and unwritten rules of modern life—plus <strong>The Weekend Docket</strong> every Saturday resolving listener dilemmas!</p>
            `
        },
                { time: '1:15', label: '[Weekly Highlights]', text: 'Recapping neuromorphic bio-acoustics, ambient energy harvesting, and mRNA oncology.' },
                { time: '3:30', label: '[Deep Tech Discussion]', text: 'Unhurried story transitions and deep-dive technical insights.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>Welcome to the Future Human Daily Weekend Recap hosted by Veda and Rami! In this Saturday episode, Veda and Rami take a relaxed, unhurried stroll through the week's biggest tech breakthroughs.</p>
                <br>
                <h4>Key Highlights:</h4>
                <ul>
                    <li><strong>Relaxed Weekend Pacing:</strong> Co-hosted by Veda & Rami.</li>
                    <li><strong>Continuous Studio Room Tone:</strong> Invisible zero-burst transitions.</li>
                    <li><strong>Weekly Tech Catchup:</strong> Deep dive into bio-acoustics & ambient energy.</li>
                </ul>
            `
        },
        {
            id: 'ep-008',
            number: 'EPISODE 008',
            date: 'October 2, 2026',
            title: 'Neuromorphic Acoustic AI Sensors & Ultrasound Diagnostics',
            subtitle: "Using micro-acoustic MEMS chips to listen to your body's internal biological symphony continuously with Dr. Elena Vance & Alex Mercer.",
            duration: '6:29',
            durationSeconds: 389,
            audioUrl: 'audio/ep-008.mp3',
            tags: ['Acoustic AI', 'Bio-Sensors', 'Cardiovascular', 'Preventive Care'],
            script: [
                { time: '0:00', label: '[Intro]', text: "I am your host Alex Mercer with Dr. Elena Vance, and today is October 2nd, and you're listening to Future Human Daily. Today we are talking about Neuromorphic Acoustic Sensors." },
                { time: '0:45', label: '[Car Mechanic Metaphor]', text: 'Listening to internal engine purrs vs a 10-second annual stethoscope check.' },
                { time: '1:45', label: '[Arterial Micro-Turbulence]', text: 'Detecting swirling blood flow micro-ripples 4 years before physical symptoms.' },
                { time: '3:15', label: '[Spiking Neural Microchips]', text: 'Low-power acoustic pattern recognition running on micro-watts.' },
                { time: '4:45', label: '[Nocturnal Pediatric Asthma]', text: 'Monitoring sleeping children to catch lung sound friction before asthma attacks.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>In Episode 008, Alex Mercer and Dr. Elena Vance explore how MEMS ultrasonic sensors and brain-inspired spiking microchips listen to arterial turbulence, pediatric asthma airway constriction, and internal heart sound signatures 24/7.</p>
                <br>
                <h4>Key Takeaways:</h4>
                <ul>
                    <li><strong>Continuous Bio-Acoustics:</strong> Wearable MEMS patches monitoring arterial blood flow turbulence.</li>
                    <li><strong>Early Detection:</strong> Spotting cardiovascular narrowing 4 years before symptoms occur.</li>
                    <li><strong>Spiking Neural Chips:</strong> On-device AI processing consuming micro-watts.</li>
                    <li><strong>Pediatric Asthma Monitoring:</strong> Preventing nocturnal asthma attacks before wheezing begins.</li>
                </ul>
            `
        },
        {
            id: 'ep-007',
            number: 'EPISODE 007',
            date: 'October 1, 2026',
            title: 'Personalized mRNA Cancer Vaccines & Immune Training',
            subtitle: "Training your body's T-cells to hunt down tumor mutations with surgical precision with Dr. Elena Vance & Alex Mercer.",
            duration: '6:32',
            durationSeconds: 392,
            audioUrl: 'audio/ep-007.mp3',
            tags: ['mRNA Vaccines', 'Oncology', 'Immune Training', 'Biotech'],
            script: [
                { time: '0:00', label: '[Intro]', text: "I am your host Alex Mercer with Dr. Elena Vance, and today is October 1st, and you're listening to Future Human Daily. Today we are talking about Personalized mRNA Cancer Vaccines." },
                { time: '0:45', label: '[Therapeutic vs Preventative]', text: 'Why cancer vaccines act like wanted posters for white blood cells after a tumor develops.' },
                { time: '1:45', label: '[Cellular Camouflage]', text: 'How tumors disguise themselves behind normal self-proteins.' },
                { time: '3:00', label: '[Neoantigen Target Practice]', text: 'Custom mRNA sequences training killer T-cells to target unique mutant flags.' },
                { time: '4:45', label: '[18-Day Bioprinting Turnaround]', text: 'Bringing personalized oncology from biopsy to arm injection in regional hospitals.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>In Episode 007, Alex Mercer and Dr. Elena Vance explore how AI genomic sequencing identifies unique tumor neoantigen flags, teaching killer T-cells to attack cancer while leaving healthy tissue untouched.</p>
                <br>
                <h4>Key Takeaways:</h4>
                <ul>
                    <li><strong>Therapeutic Vaccines:</strong> Training T-cells to attack existing tumors.</li>
                    <li><strong>Cellular Camouflage:</strong> Unmasking cancer cells hiding behind normal self-proteins.</li>
                    <li><strong>Neoantigen Target Practice:</strong> Printing custom mRNA wanted posters for white blood cells.</li>
                    <li><strong>18-Day Turnaround:</strong> Accelerating personalized vaccine production from months to weeks.</li>
                </ul>
            `
        },
        {
            id: 'pilot-social',
            number: 'PILOT PREVIEW',
            date: 'September 30, 2026',
            title: 'The $2.40 Venmo Invoice & Friendship Etiquette',
            subtitle: 'Pilot Episode of "The Unwritten Code" featuring Maya & Julian unpacking petty micro-invoices and modern friend etiquette.',
            duration: '0:48',
            durationSeconds: 48,
            audioUrl: 'audio/sample_social_maya_julian.mp3',
            tags: ['Social Dilemmas', 'Maya & Julian', 'Venmo Etiquette', 'Friendship'],
            script: [
                { time: '0:00', label: '[Maya]', text: '[sighs] [playfully] Julian, I need your immediate ruling on something that happened yesterday, because I think modern society might be officially broken.' },
                { time: '0:10', label: '[Julian]', text: '[chuckles] Oh boy. Whenever you start an episode with that tone, somebody either committed a major social faux pas or ruined a group dinner. What happened?' },
                { time: '0:22', label: '[Maya]', text: '[laughs] Worse. I went on a coffee run with a friend. She bought a pastry, I grabbed an iced latte. Three hours later, my phone buzzes with a Venmo request for two dollars and forty-seven cents. With a little croissant emoji attached!' },
                { time: '0:35', label: '[Julian]', text: '[groans] [chuckles] Two dollars and forty-seven cents? See, this is why we have The Unwritten Code! Under five dollars, you do not invoice a friend—you just store it in the universal karma bank and let them buy the next round!' }
            ],
            notes: `
                <h4>Pilot Concept:</h4>
                <p><strong>The Unwritten Code:</strong> Co-hosted by Maya (empathetic, observational, witty) and Julian (practical, dry humor, opinionated).</p>
                <br>
                <h4>The Verdict:</h4>
                <p>The "Under $5 Rule": Never invoice a friend for under $5. Put it in the universal karma bank and let them cover the next coffee.</p>
            `
        },
        {
            id: 'ep-006',
            number: 'EPISODE 006',
            date: 'September 30, 2026',
            title: 'Ambient Energy Harvesting & Battery-Free Electronics',
            subtitle: 'Powering smartwatches, medical sensors, and gadgets forever without ever plugging them into a wall outlet with Dr. Elena Vance & Alex Mercer.',
            duration: '5:45',
            durationSeconds: 345,
            audioUrl: 'audio/ep-006.mp3',
            tags: ['Energy Harvesting', 'Piezoelectric', 'Battery-Free', 'Green Tech'],
            script: [
                { time: '0:00', label: '[Intro]', text: "I am your host Alex Mercer with Dr. Elena Vance, and today is September 30th, and you're listening to Future Human Daily. Today we are talking about Ambient Energy Harvesting." },
                { time: '0:45', label: '[Low-Battery Anxiety Hook]', text: 'The modern panic of dead smartwatch batteries and tangled charging cables.' },
                { time: '1:30', label: '[Micro-Watt Harvesting Analogies]', text: 'Self-winding mechanical watches scaled to micro-electronics.' },
                { time: '2:45', label: '[Piezoelectric & TENG Mechanics]', text: 'Piezoelectric shoe insoles, clothing friction, and ambient Wi-Fi wave capture.' },
                { time: '4:15', label: '[Battery-Free Medical Implants]', text: 'Pacemakers and health monitors running 30 years without surgical battery replacement.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>In Episode 006, Alex Mercer and Dr. Elena Vance explore piezoelectric shoe insoles, triboelectric clothing, ambient radio-frequency harvesting, and solid-state supercapacitors that never wear out.</p>
                <br>
                <h4>Key Takeaways:</h4>
                <ul>
                    <li><strong>Kinetic Piezoelectric Harvesting:</strong> Converting footstep pressure into electrical voltage.</li>
                    <li><strong>Triboelectric Nanogenerators (TENGs):</strong> Capturing friction static electricity from movement.</li>
                    <li><strong>Ambient RF Harvesting:</strong> Pulling power out of background Wi-Fi and 5G signals.</li>
                    <li><strong>Battery-Free Pacemakers:</strong> Medical devices operating 30 years without battery swap surgeries.</li>
                </ul>
            `
        },
        {
            id: 'ep-005',
            number: 'EPISODE 005',
            date: 'September 29, 2026',
            title: 'Neuromorphic Optical Chips & Photonic Brain Computing',
            subtitle: 'Replacing silicon electrons with laser micro-channels to process artificial intelligence at light speed with Dr. Elena Vance & Alex Mercer.',
            duration: '3:40',
            durationSeconds: 220,
            audioUrl: 'audio/ep-005.mp3',
            tags: ['Photonic Computing', 'Neuromorphic Chips', 'Laser AI', 'Zero-Heat Compute'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is September 29th, and you\'re listening to Future Human Daily. Today we are talking about Neuromorphic Optical Chips.' },
                { time: '0:45', label: '[Silicon Thermal Bottleneck]', text: 'Why traditional GPUs are hitting physical heat and power walls during matrix operations.' },
                { time: '1:30', label: '[Photonic Integrated Circuits]', text: 'Replacing copper interconnects with laser micro-channels to compute at the speed of light.' },
                { time: '2:30', label: '[Phase-Change Optical Synapses]', text: 'Storing neural weights and computing memory directly inside glass channels.' },
                { time: '3:20', label: '[Zero-Heat Edge Intelligence]', text: 'Running frontier AI models on lightweight devices without cooling fans or massive power grids.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>In Episode 005, Alex Mercer and Dr. Elena Vance explore how laser interference, optical waveguides, and phase-change materials enable zero-latency neural network processing without heat dissipation walls.</p>
                <br>
                <h4>Key Takeaways:</h4>
                <ul>
                    <li><strong>Photonic Integrated Circuits:</strong> Replacing copper interconnects with micro-laser channels.</li>
                    <li><strong>Passive Optical Matrix Multiplication:</strong> Computing AI calculations instantaneously as light passes through glass.</li>
                    <li><strong>Phase-Change Optical Synapses:</strong> Storing weights and memory directly inside optical channels.</li>
                    <li><strong>Zero-Heat Edge Intelligence:</strong> Running frontier AI models on lightweight devices without cooling fans.</li>
                </ul>
            `
        },
        {
            id: 'ep-004',
            number: 'EPISODE 004',
            date: 'September 28, 2026',
            title: 'Quantum Biomagnetism & Non-Invasive Brain Mapping',
            subtitle: 'Optically pumped quantum sensors, room-temperature MEG helmets, and real-time AI noise cancellation with Dr. Elena Vance & Alex Mercer.',
            duration: '3:42',
            durationSeconds: 222,
            audioUrl: 'audio/ep-004.mp3',
            tags: ['Neuroscience', 'Quantum Sensors', 'Biomagnetism', 'AI Noise Cancellation'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is September 28th, and you\'re listening to Future Human Daily. Today we are talking about Quantum Biomagnetism.' },
                { time: '0:45', label: '[Femtotesla Signal Challenge]', text: 'Measuring neural magnetic flux a billion times weaker than Earth\'s magnetic field.' },
                { time: '1:45', label: '[Optically Pumped Magnetometers]', text: 'Replacing liquid-helium cryogenic MEG rooms with laser-heated rubidium vapor microchips.' },
                { time: '2:45', label: '[AI Spatial Filtering]', text: 'Generative AI spatial models filtering out subway and elevator magnetic interference in real time.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>In Episode 004, Alex Mercer and Dr. Elena Vance explore Optically Pumped Magnetometers (OPMs), room-temperature MEG helmets, and non-invasive functional brain imaging.</p>
                <br>
                <h4>Key Takeaways:</h4>
                <ul>
                    <li><strong>Femtotesla Sensitivity:</strong> Reading neural magnetic activity down to single millisecond precision.</li>
                    <li><strong>Room-Temperature Microchips:</strong> Eliminating liquid helium cryogenics for wearable quantum helmets.</li>
                    <li><strong>AI Spatial Cancellation:</strong> Machine learning models isolating brain signals from urban ambient magnetic noise.</li>
                </ul>
            `
        },
        {
            id: 'ep-003',
            number: 'EPISODE 003',
            date: 'September 27, 2026',
            title: 'Cellular Reprogramming & Resetting Biological Age Clocks',
            subtitle: 'Yamanaka factors, partial epigenetic resets, and extending human healthspan with Dr. Elena Vance & Alex Mercer.',
            duration: '4:18',
            durationSeconds: 258,
            audioUrl: 'audio/ep-003.mp3',
            tags: ['Biotech', 'Longevity', 'Yamanaka Factors', 'Epigenetics'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is September 27th, and you\'re listening to Future Human Daily. Today we are talking about Cellular Reprogramming.' },
                { time: '0:45', label: '[Software Reset Analogy]', text: 'Imagine if you could wipe the temporary cache on your body\'s cells, restoring them back to factory settings.' },
                { time: '1:30', label: '[Yamanaka Factors]', text: 'The four transcription factors (Oct4, Sox2, Klf4, c-Myc) discovered by Shinya Yamanaka in 2006.' },
                { time: '2:30', label: '[Partial Reprogramming]', text: 'Pulse-dosing cells to reset biological age markers without losing specialized identity.' },
                { time: '3:30', label: '[Compression of Morbidity]', text: 'Extending healthspan so human beings stay biologically 35 until their nineties.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>In Episode 003, Alex Mercer and Dr. Elena Vance explore Yamanaka Factors, partial epigenetic resets, and reversing biological cellular age in living tissue.</p>
                <br>
                <h4>Key Takeaways:</h4>
                <ul>
                    <li><strong>Yamanaka Factors:</strong> Molecular transcription factors that erase cellular epigenetic marks.</li>
                    <li><strong>Partial Resetting:</strong> Restoring youthfulness without triggering pluripotency or cancer.</li>
                    <li><strong>Compression of Morbidity:</strong> Maximizing healthspan over pure numerical lifespan.</li>
                </ul>
            `
        },
        {
            id: 'ep-002',
            number: 'EPISODE 002',
            date: 'September 27, 2026',
            title: 'Targeted Dream Incubation & Neuro-Hacking',
            subtitle: 'Can AI guide or record what happens inside your sleeping mind? MIT neuroscience vs biological reality checks.',
            duration: '5:05',
            durationSeconds: 305,
            audioUrl: 'audio/ep-002.mp3',
            tags: ['Neuroscience', 'MIT Dormio', 'Sleep Science', 'Dream Hacking'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host Alex Mercer with Dr. Elena Vance, and today is September 27th, and you\'re listening to Future Human Daily. Today we are talking about Targeted Dream Incubation.' },
                { time: '0:45', label: '[Noodle Fingers & Taco Dreams]', text: 'Have you ever tried typing a text in a dream where your fingers turn to floppy wet noodles? Or flying on a giant taco over geometry class?' },
                { time: '1:45', label: '[MIT Dormio Device]', text: 'MIT Media Lab created Dormio to detect hypnagogia and inject acoustic cues directly into REM sleep.' },
                { time: '3:00', label: '[Sleep Side-Hustle Debate]', text: 'Alex wants to learn Japanese while sleeping, but Elena brings the biological reality check on glymphatic brain washing!' },
                { time: '4:30', label: '[Neuro-Marketing & Dream Ads]', text: 'Major soda brands testing audio cues during sleep—why our dreams are the last sanctuary of cognitive liberty.' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>In Episode 002, Alex Mercer and Dr. Elena Vance debate Targeted Dream Incubation (TDI) and MIT's Dormio project, exploring the boundary between artistic inspiration and corporate neuro-marketing.</p>
                <br>
                <h4>Key Takeaways:</h4>
                <ul>
                    <li><strong>Hypnagogia Hacking:</strong> Guiding dream topics during the micro-seconds between awake and sleep.</li>
                    <li><strong>Glymphatic Maintenance:</strong> Why the brain needs unscripted sleep to flush toxic metabolic proteins.</li>
                    <li><strong>Cognitive Autonomy:</strong> Guarding our subconscious from commercial dream-ad injections.</li>
                </ul>
            `
        },
        {
            id: 'ep-001',
            number: 'EPISODE 001',
            date: 'September 26, 2026',
            title: 'The Age of Synthetic Telepathy',
            subtitle: 'Alex Mercer & Dr. Elena Vance simplify Brain-Computer Interfaces, neural bandwidth, and mind-to-mind intimacy.',
            duration: '5:48',
            durationSeconds: 348,
            audioUrl: 'audio/ep-001.mp3',
            tags: ['BCI', 'Neuralink', 'Cybernetics', 'Communication'],
            script: [
                { time: '0:00', label: '[Intro]', text: 'I am your host, Alex Mercer, with Dr. Elena Vance, and today is September 26th, and you\'re listening to Future Human Daily. Today we are talking about Synthetic Telepathy.' },
                { time: '0:45', label: '[Morning Coffee Analogy]', text: 'Have you ever tried explaining a crazy, vivid dream to your partner over morning coffee? You wave your hands around... and all that comes out is: "There was a dog, and I think it was blue?"' },
                { time: '1:30', label: '[The Stuck Song]', text: 'Or when a song is completely stuck in your head and you try humming it to your friend, and they look at you like you\'ve lost your mind!' },
                { time: '2:15', label: '[Bandwidth Bottleneck]', text: 'That frustration is the fundamental bottleneck of being human. Billions of thoughts firing... squeezed down through 40 words a minute.' },
                { time: '3:15', label: '[Clumsy Tech & Typos]', text: 'We stare at glowing glass rectangles all day, tapping thumbs like cavemen with tiny stones, getting into fights over misplaced emojis or auto-correct typos!' },
                { time: '4:15', label: '[BCI Breakthroughs]', text: 'Neuralink, Synchron, and Paradromics decoded sub-vocal neural intent. Your brain doesn\'t even need to move your mouth; the neural pattern IS the signal.' },
                { time: '5:30', label: '[Empathy Without Translation]', text: 'Imagine sitting on the couch next to someone you love... no words, no screens. You let them feel the exact warmth of your heart in real time.' },
                { time: '6:30', label: '[Neural Privacy & Outro]', text: 'We will need cognitive security for our minds tomorrow. Thank you for spending September 26th with us on Future Human Daily. Stay curious about the future!' }
            ],
            notes: `
                <h4>Episode Summary:</h4>
                <p>In this inaugural episode, we explore how high-bandwidth Brain-Computer Interfaces (BCIs) are ushering in the era of Synthetic Telepathy.</p>
                <br>
                <h4>Key Takeaways:</h4>
                <ul>
                    <li><strong>The Bandwidth Bottleneck:</strong> Why spoken language captures only a fraction of mental complexity.</li>
                    <li><strong>Two-Way Neural Loops:</strong> Reading and writing to the cortex simultaneously.</li>
                    <li><strong>Cognitive Privacy:</strong> Who owns your neural logs in a connected world?</li>
                </ul>
            `
        }
    ];

    // --- State Variables ---
    let currentEpIndex = 0;
    let isPlaying = false;
    let currentTime = 0;
    let playbackSpeed = 1.0;
    let activePitch = 1.1; // Default enthusiastic pitch
    let timerInterval = null;
    let synth = window.speechSynthesis;
    let currentUtterance = null;
    let availableVoices = [];
    let customAudio = null;
    let isCustomAudioPlaying = false;

    // --- DOM Elements ---
    const epNumberEl = document.getElementById('ep-number');
    const epDateEl = document.getElementById('ep-date');
    const epTitleEl = document.getElementById('ep-title');
    const epSubtitleEl = document.getElementById('ep-subtitle');
    const currentTimeEl = document.getElementById('current-time');
    const totalTimeEl = document.getElementById('total-time');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.getElementById('progress-container');
    const playBtn = document.getElementById('btn-play');
    const speedBtn = document.getElementById('btn-speed');
    const rewindBtn = document.getElementById('btn-rewind');
    const forwardBtn = document.getElementById('btn-forward');
    const likeBtn = document.getElementById('btn-like');
    const transcriptContainer = document.getElementById('transcript-container');
    const notesContainer = document.getElementById('notes-container');
    const episodesGrid = document.getElementById('episodes-grid');
    const searchInput = document.getElementById('episode-search');
    
    const voiceSelect = document.getElementById('voice-select');
    const pitchSlider = document.getElementById('pitch-slider');
    const pitchVal = document.getElementById('pitch-val');
    const audioFileInput = document.getElementById('audio-file-input');

    // --- Populate Browser Voices ---
    function loadVoices() {
        if (!synth) return;
        availableVoices = synth.getVoices().filter(v => v.lang.startsWith('en'));
        
        if (availableVoices.length === 0) {
            availableVoices = synth.getVoices();
        }

        voiceSelect.innerHTML = '';
        availableVoices.forEach((voice, i) => {
            const opt = document.createElement('option');
            opt.value = i;
            // Highlight natural / high-quality neural voices
            const isNatural = voice.name.includes('Natural') || voice.name.includes('Google') || voice.name.includes('Neural') || voice.name.includes('Premium');
            opt.textContent = `${voice.name} (${voice.lang})${isNatural ? ' ✨' : ''}`;
            if (isNatural) opt.selected = true;
            voiceSelect.appendChild(opt);
        });
    }

    loadVoices();
    if (synth && synth.onvoiceschanged !== undefined) {
        synth.onvoiceschanged = loadVoices;
    }

    const btnRecordMic = document.getElementById('btn-record-mic');
    const recDot = document.getElementById('rec-dot');
    const recBtnText = document.getElementById('rec-btn-text');
    let mediaRecorder = null;
    let audioChunks = [];
    let isRecordingMic = false;

    if (btnRecordMic) {
        btnRecordMic.addEventListener('click', async () => {
            if (!isRecordingMic) {
                try {
                    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                    mediaRecorder = new MediaRecorder(stream);
                    audioChunks = [];

                    mediaRecorder.ondataavailable = (event) => {
                        if (event.data.size > 0) audioChunks.push(event.data);
                    };

                    mediaRecorder.onstop = () => {
                        const audioBlob = new Blob(audioChunks, { type: 'audio/mp3' });
                        const audioUrl = URL.createObjectURL(audioBlob);
                        stopPlayback();
                        
                        if (nativeAudioPlayer) {
                            nativeAudioPlayer.src = audioUrl;
                            nativeAudioPlayer.load();
                        }
                        customAudio = new Audio(audioUrl);
                        customAudio.onloadedmetadata = () => {
                            const durationMins = Math.floor(customAudio.duration / 60);
                            const durationSecs = Math.floor(customAudio.duration % 60);
                            totalTimeEl.textContent = `${durationMins}:${durationSecs < 10 ? '0' : ''}${durationSecs}`;
                        };
                        customAudio.ontimeupdate = () => {
                            currentTime = Math.floor(customAudio.currentTime);
                            updateProgressUI();
                            syncScriptHighlight();
                        };

                        alert("Recording finished! Click PLAY to listen to your voice recording with full visualization.");
                    };

                    mediaRecorder.start();
                    isRecordingMic = true;
                    recBtnText.textContent = "Stop Recording";
                    recDot.style.color = "#ef4444";
                    recDot.classList.add("pulse-dot");
                } catch (err) {
                    alert("Microphone access denied or unavailable: " + err.message);
                }
            } else {
                if (mediaRecorder && mediaRecorder.state !== "inactive") {
                    mediaRecorder.stop();
                    mediaRecorder.stream.getTracks().forEach(track => track.stop());
                }
                isRecordingMic = false;
                recBtnText.textContent = "Record My Voice";
                recDot.style.color = "";
                recDot.classList.remove("pulse-dot");
            }
        });
    }

    // Custom MP3 Audio Upload Listener
    audioFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            stopPlayback();
            const objectUrl = URL.createObjectURL(file);
            customAudio = new Audio(objectUrl);
            
            customAudio.onloadedmetadata = () => {
                const durationMins = Math.floor(customAudio.duration / 60);
                const durationSecs = Math.floor(customAudio.duration % 60);
                totalTimeEl.textContent = `${durationMins}:${durationSecs < 10 ? '0' : ''}${durationSecs}`;
            };

            customAudio.ontimeupdate = () => {
                currentTime = Math.floor(customAudio.currentTime);
                updateProgressUI();
                syncScriptHighlight();
            };

            customAudio.onended = () => {
                stopPlayback();
            };

            alert(`Loaded custom voiceover file: ${file.name}! Click Play to listen with full visualization.`);
        }
    });
     const nativeAudioPlayer = document.getElementById('html-audio-player');

    // Sync native audio events with custom UI
    if (nativeAudioPlayer) {
        nativeAudioPlayer.addEventListener('play', () => {
            isPlaying = true;
            playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            drawWaveform();
        });

        nativeAudioPlayer.addEventListener('pause', () => {
            isPlaying = false;
            playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        });

        nativeAudioPlayer.addEventListener('timeupdate', () => {
            currentTime = Math.floor(nativeAudioPlayer.currentTime);
            updateProgressUI();
            syncScriptHighlight();
        });

        nativeAudioPlayer.addEventListener('ended', () => {
            stopPlayback();
        });
    }

    // --- Audio Playback Logic ---
    function togglePlay() {
        if (isPlaying) {
            pausePlayback();
        } else {
            startPlayback();
        }
    }

    function startPlayback() {
        isPlaying = true;
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        drawWaveform();

        const currentEp = episodes[currentEpIndex];

        // 1. Try native audio player first
        if (nativeAudioPlayer && nativeAudioPlayer.src) {
            nativeAudioPlayer.playbackRate = playbackSpeed;
            const playPromise = nativeAudioPlayer.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.warn("Native audio play deferred/blocked:", error);
                });
            }
            return;
        }

        // 2. Custom MP3 File
        if (customAudio) {
            customAudio.playbackRate = playbackSpeed;
            customAudio.play().catch(e => console.warn(e));
            return;
        }

        // 3. Fallback to speech synth
        playSpeechSynthFallback(currentEp);
    }

    function playSpeechSynthFallback(currentEp) {
        if (synth && 'speechSynthesis' in window) {
            synth.cancel();
            const fullScriptText = currentEp.script.map(s => s.text).join(' ');
            currentUtterance = new SpeechSynthesisUtterance(fullScriptText);
            currentUtterance.rate = playbackSpeed * 1.05;
            currentUtterance.pitch = activePitch;

            const selectedVoiceIndex = voiceSelect.value;
            if (availableVoices[selectedVoiceIndex]) {
                currentUtterance.voice = availableVoices[selectedVoiceIndex];
            }

            currentUtterance.onend = () => {
                stopPlayback();
            };

            synth.speak(currentUtterance);
        }

        if (timerInterval) clearInterval(timerInterval);
        timerInterval = setInterval(() => {
            currentTime += 1;
            if (currentTime >= currentEp.durationSeconds) {
                stopPlayback();
            } else {
                updateProgressUI();
                syncScriptHighlight();
            }
        }, 1000 / playbackSpeed);
    }

    function pausePlayback() {
        isPlaying = false;
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        if (timerInterval) clearInterval(timerInterval);
        if (synth) synth.pause();
        if (customAudio) customAudio.pause();
    }

    function stopPlayback() {
        isPlaying = false;
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        if (timerInterval) clearInterval(timerInterval);
        if (synth) synth.cancel();
        if (customAudio) {
            customAudio.pause();
            customAudio.currentTime = 0;
        }
        currentTime = 0;
        updateProgressUI();
    }

    function updateProgressUI() {
        const ep = episodes[currentEpIndex];
        const progressPercent = (currentTime / ep.durationSeconds) * 100;
        progressBar.style.width = `${progressPercent}%`;

        // Format time string
        const mins = Math.floor(currentTime / 60);
        const secs = Math.floor(currentTime % 60);
        currentTimeEl.textContent = `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    // --- Render Episode Data ---
    function loadEpisode(index) {
        currentEpIndex = index;
        const ep = episodes[index];
        
        stopPlayback();

        epNumberEl.textContent = ep.number;
        epDateEl.textContent = ep.date;
        epTitleEl.textContent = ep.title;
        epSubtitleEl.textContent = ep.subtitle;
        totalTimeEl.textContent = ep.duration;
        currentTime = 0;
        updateProgressUI();

        // Setup HTML5 Audio if audioUrl exists
        if (ep.audioUrl) {
            if (nativeAudioPlayer) {
                nativeAudioPlayer.src = ep.audioUrl;
                nativeAudioPlayer.load();
            }
            customAudio = new Audio(ep.audioUrl);
            customAudio.onloadedmetadata = () => {
                const durationMins = Math.floor(customAudio.duration / 60);
                const durationSecs = Math.floor(customAudio.duration % 60);
                totalTimeEl.textContent = `${durationMins}:${durationSecs < 10 ? '0' : ''}${durationSecs}`;
            };
            customAudio.ontimeupdate = () => {
                currentTime = Math.floor(customAudio.currentTime);
                updateProgressUI();
                syncScriptHighlight();
            };
            customAudio.onended = () => {
                stopPlayback();
            };
        } else {
            customAudio = null;
            if (nativeAudioPlayer) nativeAudioPlayer.src = '';
        }

        // Render Transcript
        transcriptContainer.innerHTML = '';
        ep.script.forEach((seg, idx) => {
            const segDiv = document.createElement('div');
            segDiv.className = `script-segment ${idx === 0 ? 'active-segment' : ''}`;
            segDiv.dataset.index = idx;
            segDiv.innerHTML = `
                <span class="segment-time">${seg.time} — ${seg.label}</span>
                <p>${seg.text}</p>
            `;
            transcriptContainer.appendChild(segDiv);
        });

        // Render Notes
        notesContainer.innerHTML = ep.notes;
    }

    function syncScriptHighlight() {
        const ep = episodes[currentEpIndex];
        const totalSegs = ep.script.length;
        const timePerSeg = ep.durationSeconds / totalSegs;
        const currentSegIndex = Math.min(Math.floor(currentTime / timePerSeg), totalSegs - 1);

        const segments = transcriptContainer.querySelectorAll('.script-segment');
        segments.forEach((seg, i) => {
            if (i === currentSegIndex) {
                seg.classList.add('active-segment');
                seg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            } else {
                seg.classList.remove('active-segment');
            }
        });
    }

    // --- Controls Listeners ---
    playBtn.addEventListener('click', togglePlay);

    speedBtn.addEventListener('click', () => {
        const speeds = [1.0, 1.25, 1.5, 2.0];
        const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
        playbackSpeed = speeds[nextIdx];
        speedBtn.textContent = `${playbackSpeed}x`;

        if (isPlaying) {
            pausePlayback();
            startPlayback();
        }
    });

    rewindBtn.addEventListener('click', () => {
        currentTime = Math.max(0, currentTime - 10);
        if (customAudio) customAudio.currentTime = currentTime;
        updateProgressUI();
        syncScriptHighlight();
    });

    forwardBtn.addEventListener('click', () => {
        const ep = episodes[currentEpIndex];
        currentTime = Math.min(ep.durationSeconds, currentTime + 10);
        if (customAudio) customAudio.currentTime = currentTime;
        updateProgressUI();
        syncScriptHighlight();
    });

    progressContainer.addEventListener('click', (e) => {
        const rect = progressContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const ratio = clickX / rect.width;
        const ep = episodes[currentEpIndex];
        currentTime = Math.floor(ratio * ep.durationSeconds);
        if (customAudio) customAudio.currentTime = currentTime;
        updateProgressUI();
        syncScriptHighlight();
    });

    likeBtn.addEventListener('click', () => {
        const icon = likeBtn.querySelector('i');
        if (icon.classList.contains('fa-regular')) {
            icon.className = 'fa-solid fa-heart';
            likeBtn.style.color = '#e11d48';
        } else {
            icon.className = 'fa-regular fa-heart';
            likeBtn.style.color = '';
        }
    });

    // --- Tab Controls ---
    tabTranscriptBtn.addEventListener('click', () => {
        tabTranscriptBtn.classList.add('active');
        tabNotesBtn.classList.remove('active');
        tabTranscript.classList.remove('hidden');
        tabNotes.classList.add('hidden');
    });

    tabNotesBtn.addEventListener('click', () => {
        tabNotesBtn.classList.add('active');
        tabTranscriptBtn.classList.remove('active');
        tabNotes.classList.add('hidden');
        tabNotes.classList.remove('hidden');
    });

    // --- Search Input ---
    searchInput.addEventListener('input', (e) => {
        renderEpisodesGrid(e.target.value);
    });

    // --- RSS Feed XML Exporter ---
    function generateRssXml() {
        return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" 
    xmlns:itunes="http://www.itunes.com/dtds/podcast-1.0.dtd" 
    xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Future Human Daily</title>
    <link>https://futurehumandaily.com</link>
    <language>en-us</language>
    <itunes:author>Future Human Media</itunes:author>
    <itunes:summary>A daily narration podcast exploring the frontier of Brain-Computer Interfaces, AI, and human evolution.</itunes:summary>
    <itunes:category text="Technology"/>
    <itunes:image href="https://futurehumandaily.com/assets/cover.jpg"/>
    
    ${episodes.map(ep => `
    <item>
      <title>${ep.number}: ${ep.title}</title>
      <itunes:episode>${ep.id.split('-')[1]}</itunes:episode>
      <description>${ep.subtitle}</description>
      <pubDate>${ep.date} 06:00:00 EST</pubDate>
      <enclosure url="https://futurehumandaily.com/audio/${ep.id}.mp3" length="1245000" type="audio/mpeg"/>
      <itunes:duration>${ep.duration}</itunes:duration>
    </item>`).join('\n')}
  </channel>
</rss>`;
    }

    btnRss.addEventListener('click', () => {
        rssXmlContent.textContent = generateRssXml();
        modalRss.classList.remove('hidden');
    });

    btnCloseModal.addEventListener('click', () => {
        modalRss.classList.add('hidden');
    });

    btnCopyRss.addEventListener('click', () => {
        navigator.clipboard.writeText(generateRssXml()).then(() => {
            btnCopyRss.innerHTML = '<i class="fa-solid fa-check"></i> Copied to Clipboard!';
            setTimeout(() => {
                btnCopyRss.innerHTML = '<i class="fa-regular fa-copy"></i> Copy XML Feed';
            }, 2000);
        });
    });

    // Initialize App
    loadEpisode(0);
    renderEpisodesGrid();
});
