const BIRDS = [
    [
        "Philippine Eagle",
        "Pithecophaga jefferyi",
        "Accipitridae",
        "CR",
        "Critically Endangered (IUCN; DENR DAO 2019-09)",
        "Luzon, Samar, Leyte, and Mindanao",
        "A massive forest raptor distinguished by a shaggy crest of lanceolate brown-and-cream feathers, pale blue-gray eyes, and a deep, laterally compressed bluish-gray bill adapted for hunting arboreal mammals within primary dipterocarp forests.",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "philippine-eagle.jpg",
        "Photo by Aimee Valencia, CC BY 4.0 (Wikimedia Commons)",
        [
            [
                "Haribon",
                "Tagalog"
            ],
            [
                "Banog",
                "Tagalog"
            ]
        ]
    ],
    [
        "Philippine Cockatoo",
        "Cacatua haematuropygia",
        "Cacatuidae",
        "CR",
        "Critically Endangered (IUCN; DENR DAO 2019-09)",
        "Palawan and Sulu Archipelago",
        "A medium-sized white parrot recognized by bright red-orange undertail coverts, pale yellow underwing washes, and a short crest raised during social displays in coastal mangroves and lowland forest edges.",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "red-vented-cockatoo.jpg",
        "Photo by PCSD (Palawan Council for Sustainable Development), Public domain (Wikimedia Commons)",
        [
            [
                "Katala",
                "Palawan \/ Tagalog"
            ],
            [
                "Abukay",
                "Tagalog"
            ]
        ]
    ],
    [
        "Palawan Peacock-Pheasant",
        "Polyplectron napoleonis",
        "Phasianidae",
        "VU",
        "Vulnerable (IUCN); Endangered (DENR DAO 2019-09)",
        "Palawan",
        "A ground-dwelling forest pheasant in which adult males display iridescent metallic blue-green upperparts, a pointed emerald-violet crest, crisp white cheek stripes, and broad tail feathers marked with twin blue-green eyespots.",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "palawan-peacock-pheasant.jpg",
        "Photo by Dante Alighieri, CC BY-SA 3.0 (Wikimedia Commons)",
        [
            [
                "Tandikan",
                "Palawan"
            ]
        ]
    ],
    [
        "Luzon Bleeding-heart",
        "Gallicolumba luzonica",
        "Columbidae",
        "NT",
        "Near Threatened (IUCN)",
        "Luzon and Polillo",
        "A terrestrial forest dove with slate-gray upperparts, an iridescent green-purple mantle sheen, and a vivid red-orange central breast patch that resembles a fresh wound against clean white chest plumage.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "luzon-bleeding-heart.jpg",
        "Photo by Kao-Tai, Public domain (Wikimedia Commons)",
        [
            [
                "Puñalada",
                "Tagalog"
            ]
        ]
    ],
    [
        "Mindanao Bleeding-heart",
        "Gallicolumba crinigera",
        "Columbidae",
        "VU",
        "Vulnerable (IUCN)",
        "Mindanao, Samar, Leyte, Bohol, Dinagat, and Basilan",
        "A plump forest-floor pigeon bearing a dark glossy green head and mantle, rufous-brown wings accented with pale bars, and a broad, diffused crimson-orange patch spanning the lower breast.",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "mindanao-bleeding-heart.jpg",
        "Photo by Angel Chan, CC BY 4.0 (Wikimedia Commons)",
        [
            [
                "Puñalada",
                "Tagalog"
            ]
        ]
    ],
    [
        "Rufous Hornbill",
        "Buceros hydrocorax",
        "Bucerotidae",
        "VU",
        "Vulnerable (IUCN)",
        "Luzon, Marinduque, Samar, Leyte, Bohol, Mindanao, and Basilan",
        "A large canopy frugivore featuring rich chestnut-brown plumage, a creamy-white tail, and a heavy red bill topped by a flat-topped casque (or a red-and-yellow bicolored bill in southern island populations).",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "rufous-hornbill.jpg",
        "Photo by Ranieljosecastaneda, CC BY-SA 4.0 (Wikimedia Commons)",
        [
            [
                "Kalaw",
                "Tagalog"
            ]
        ]
    ],
    [
        "Visayan Hornbill",
        "Penelopides panini",
        "Bucerotidae",
        "EN",
        "Endangered (IUCN; DENR DAO 2019-09)",
        "Panay, Negros, Masbate, and Guimaras",
        "A medium-sized hornbill with strongly ridged mandibles; males show a creamy-white head and breast paired with a rufous-buff tail band, whereas females exhibit entirely black head and body plumage.",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "visayan-hornbill.jpg",
        "Photo by Raymond Miñoso, CC BY-SA 4.0 (Wikimedia Commons)",
        [
            [
                "Tariktik",
                "Hiligaynon"
            ]
        ]
    ],
    [
        "Palawan Hornbill",
        "Anthracoceros marchei",
        "Bucerotidae",
        "VU",
        "Vulnerable (IUCN)",
        "Palawan, Busuanga, Culion, Coron, and Balabac",
        "A glossy black forest hornbill sharply contrasted by a pure white tail, pale blue bare orbital skin around the eyes, and a bulky ivory-yellow bill and casque.",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "palawan-hornbill.jpg",
        "Photo by Llimchiu, CC BY-SA 3.0 (Wikimedia Commons)",
        [
            [
                "Talusi",
                "Palawan"
            ]
        ]
    ],
    [
        "Luzon Hornbill",
        "Penelopides manillae",
        "Bucerotidae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Polillo, Marinduque, and Catanduanes",
        "A compact forest-edge hornbill whose males sport a pale buffy-white head and neck with a dark ear-covert patch and narrow pale tail bar, while females are dark brown-black overall.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "luzon-hornbill.jpg",
        "Photo by Len Worthington, CC BY-SA 2.0 (Wikimedia Commons)",
        [
            [
                "Tariktik",
                "Tagalog"
            ]
        ]
    ],
    [
        "Philippine Trogon",
        "Harpactes ardens",
        "Trogonidae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Samar, Leyte, Bohol, Mindanao, and Basilan",
        "A mid-story forest bird that perches motionless for long stretches; males combine a black head, cobalt-blue facial skin, yellow-green bill, warm brown back, and vibrant scarlet belly.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "philippine-trogon.jpg",
        "Photo by Charles J. Sharp, CC BY-SA 4.0 (Wikimedia Commons)",
        []
    ],
    [
        "Scale-feathered Malkoha",
        "Dasylophus cumingi",
        "Cuculidae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Marinduque, and Catanduanes",
        "A large, long-tailed cuckoo notable for a central crest of stiff, glossy black scale-like feathers running from forehead to throat, bright red bare eye-skin, and a white-tipped graduated tail.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "scale-feathered-malkoha.jpg",
        "Photo by Micluna, CC BY-SA 4.0 (Wikimedia Commons)",
        []
    ],
    [
        "Philippine Duck",
        "Anas luzonica",
        "Anatidae",
        "VU",
        "Vulnerable (IUCN)",
        "Luzon, Mindoro, Visayas, and Mindanao",
        "A freshwater marsh and estuary dabbling duck identifiable by its rich cinnamon-rufous head and neck, dark brown crown and eye-stripe, slate-gray body, and glossy green wing speculum.",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "philippine-duck.jpg",
        "Photo by Ken Billington, CC BY-SA 3.0 (Wikimedia Commons)",
        [
            [
                "Papan",
                "Tagalog"
            ]
        ]
    ],
    [
        "Azure-breasted Pitta",
        "Pitta steerii",
        "Pittidae",
        "VU",
        "Vulnerable (IUCN)",
        "Mindanao, Samar, Leyte, and Bohol",
        "A plump, short-tailed forest-floor passerine with a jet-black head, crisp white throat, moss-green back, silvery-blue shoulder patch, and striking azure-blue underparts above a scarlet vent.",
        "WBCP Checklist of Birds of the Philippines (2025); iNaturalist",
        "azure-breasted-pitta.jpg",
        "Photo by Olympus Gene Tibubos, CC BY 4.0 (Wikimedia Commons)",
        []
    ],
    [
        "Philippine Falconet",
        "Microhierax erythrogenys",
        "Falconidae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Mindoro, Samar, Leyte, Bohol, and Mindanao",
        "One of the world's smallest raptors, measuring roughly sparrow-sized, with glossy blue-black upperparts, clean white cheeks and underparts, black flanks, and a hooked bill used to catch large insects.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "philippine-falconet.jpg",
        "Photo by Marilyn Gates, CC BY 4.0 (Wikimedia Commons)",
        []
    ],
    [
        "Philippine Hanging-Parrot",
        "Loriculus philippensis",
        "Psittaculidae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Mindoro, Visayas, and Mindanao",
        "A small, short-tailed green parrot with a bright red rump, coral-red bill, and regional crown or throat markings in red, orange, or blue; known locally as colasisi for its habit of roosting upside down.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "philippine-hanging-parrot.png",
        "Photo by Vinz Pascua, CC BY-SA 4.0 (Wikimedia Commons)",
        [
            [
                "Colasisi",
                "Tagalog"
            ]
        ]
    ],
    [
        "Blue-crowned Racquet-tail",
        "Prioniturus discurus",
        "Psittaculidae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Catanduanes, Samar, Leyte, Bohol, Mindanao, Basilan, and Sulu",
        "A bright green forest parrot distinguished by a turquoise-blue crown, a pale horn-colored bill, and two elongated central tail shafts terminating in dark spatula-shaped racquets.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "blue-crowned-racket-tail.jpg",
        "Photo by Enrico Legaspi, CC BY-SA 4.0 (Wikimedia Commons)",
        []
    ],
    [
        "Philippine Serpent-Eagle",
        "Spilornis holospilus",
        "Accipitridae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Mindoro, Visayas, and Mindanao",
        "A medium-sized raptor frequently observed soaring above forest edges, displaying a dark brown bushy crest, bright yellow bare lores and eyes, and rufous-brown underparts speckled with white ocelli.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "philippine-serpent-eagle.jpg",
        "Photo by Charles J. Sharp, CC BY-SA 4.0 (Wikimedia Commons)",
        []
    ],
    [
        "Philippine Eagle-Owl",
        "Bubo philippensis",
        "Strigidae",
        "VU",
        "Vulnerable (IUCN)",
        "Luzon, Catanduanes, Samar, Leyte, Bohol, and Mindanao",
        "The largest owl in the Philippines, characterized by prominent ear tufts, golden-yellow eyes, warm rufous-ochre upperparts, and pale buff underparts marked with bold dark vertical streaks.",
        "WBCP Checklist of Birds of the Philippines (2025); IUCN Red List",
        "philippine-eagle-owl.jpg",
        "Photo by Aimee Valencia, CC BY-SA 4.0 (Wikimedia Commons)",
        [
            [
                "Kuwago",
                "Tagalog"
            ]
        ]
    ],
    [
        "Philippine Bulbul",
        "Hypsipetes philippinus",
        "Pycnonotidae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Mindoro, Visayas, and Mindanao",
        "An active, vocal songbird of forest edges and secondary growth featuring olive-brown wings and back, a gray-brown crown, and a rufous-chestnut throat and breast streaked with fine white shaft lines.",
        "WBCP Checklist of Birds of the Philippines (2025); eBird",
        "philippine-bulbul.jpg",
        "Photo by Charles J. Sharp, CC BY-SA 4.0 (Wikimedia Commons)",
        []
    ],
    [
        "Philippine Green-Pigeon",
        "Treron axillaris",
        "Columbidae",
        "LC",
        "Least Concern (IUCN)",
        "Luzon, Mindoro, Visayas, and Mindanao",
        "A stocky arboreal fruit-pigeon with yellow-green plumage, a gray crown, a pale blue-based bill with a greenish tip, and distinctive maroon shoulder patches in adult males.",
        "WBCP Checklist of Birds of the Philippines (2025); iNaturalist",
        "philippine-green-pigeon.jpg",
        "Photo by Albert Abadicio, CC BY 4.0 (Wikimedia Commons)",
        [
            [
                "Punay",
                "Tagalog"
            ]
        ]
    ]
];