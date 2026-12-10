const masterUnits = [
  { id: "guilliman", name: "Roboute Guilliman", role: "HQ", points: 415, isEpicHero: true },
  { id: "calgar", name: "Marneus Calgar", role: "HQ", points: 180, isEpicHero: true },
  { id: "captain_titus", name: "Captain Titus", role: "HQ", points: 115, isEpicHero: true },
  { id: "uriel_ventris", name: "Uriel Ventris", role: "HQ", points: 95, isEpicHero: true, chapter: "ultramarines" },
  { id: "wardens_ultramar", name: "Wardens of Ultramar", role: "Infantry", points: 115, chapter: "ultramarines" },
  { id: "cap", name: "Captain", role: "HQ", points: 90 },
  { id: "cap_gravis", name: "Captain in Gravis Armour", role: "HQ", points: 90 },
  { id: "cap_phobos", name: "Captain in Phobos Armour", role: "HQ", points: 75 },
  { id: "cap_term", name: "Captain in Terminator Armour", role: "HQ", points: 90 },
  { id: "cap_jp", name: "Captain with Jump Pack", role: "HQ", points: 90 },
  { id: "cap_bike", name: "Captain on Bike", role: "HQ", points: 110 },
  { id: "chaplain", name: "Chaplain", role: "HQ", points: 60 },
  { id: "chap_term", name: "Chaplain in Terminator Armour", role: "HQ", points: 75 },
  { id: "chap_bike", name: "Chaplain on Bike", role: "HQ", points: 75 },
  { id: "chap_jp", name: "Chaplain with Jump Pack", role: "HQ", points: 75 },
  { id: "librarian", name: "Librarian", role: "HQ", points: 75 },
  { id: "libr_ph", name: "Librarian in Phobos Armour", role: "HQ", points: 75 },
  { id: "libr_term", name: "Librarian in Terminator Armour", role: "HQ", points: 80 },
  { id: "lieutenant", name: "Lieutenant", role: "HQ", points: 50 },
  { id: "lieut_ph", name: "Lieutenant in Phobos Armour", role: "HQ", points: 40 },
  { id: "lieut_cb", name: "Lieutenant with Combi-weapon", role: "HQ", points: 85 },
  { id: "apoth", name: "Apothecary", role: "HQ", points: 45 },
  { id: "apoth_bi", name: "Apothecary Biologis", role: "HQ", points: 60 },
  { id: "ancient_term", name: "Ancient in Terminator Armour", role: "HQ", points: 75 },
  { id: "ancient", name: "Ancient", role: "HQ", points: 40 },
  { id: "bladeguard_ancient", name: "Bladeguard Ancient", role: "HQ", points: 70 },
  { id: "techmarine", name: "Techmarine", role: "HQ", points: 55 },
  { id: "judiciar", name: "Judiciar", role: "HQ", points: 50 },
  { id: "iron_father_feirros", name: "Iron Father Feirros", role: "HQ", points: 85, isEpicHero: true },
  { id: "tigris", name: "Chief Librarian Tigurius", role: "HQ", points: 115, isEpicHero: true },
  { id: "lysander", name: "Darnath Lysander", role: "HQ", points: 160, isEpicHero: true },
  { id: "tor_garadon", name: "Tor Garadon", role: "HQ", points: 90, isEpicHero: true },
  { id: "caanok_var", name: "Caanok Var", role: "HQ", points: 100, isEpicHero: true },
  { id: "adrax_agatone", name: "Adrax Agatone", role: "HQ", points: 90, isEpicHero: true },
  { id: "vulkan_hestan", name: "Vulkan He'stan", role: "HQ", points: 105, isEpicHero: true, chapter: "salamanders" },
  { id: "aethon_shaan", name: "Aethon Shaan", role: "HQ", points: 105, isEpicHero: true },
  { id: "kayvaan_shrike", name: "Kayvaan Shrike", role: "HQ", points: 95, isEpicHero: true },
  { id: "cato_sicarius", name: "Cato Sicarius", role: "HQ", points: 115, isEpicHero: true },
  { id: "kaius_konorius", name: "Kaius Konorius", role: "HQ", points: 100, isEpicHero: true, chapter: "ultramarines" },
  { id: "suboden_khan", name: "Suboden Khan", role: "HQ", points: 105, isEpicHero: true },
  { id: "victrix_guard", name: "Victrix Honour Guard", role: "Infantry", points: 120, modelCounts: [3, 6], defaultModelCount: 3, modelCountPoints: { 3: 120, 6: 250 } },
  { id: "int_sq", name: "Intercessor Squad", role: "Battleline", points: 85, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "ass_int", name: "Assault Intercessor Squad", role: "Battleline", points: 85, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "hv_int", name: "Heavy Intercessor Squad", role: "Battleline", points: 115, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "scout_sq", name: "Scout Squad", role: "Infantry", points: 65, modelCounts: [5, 10], defaultModelCount: 5, modelCountPoints: { 5: 65, 10: 120 } },
  { id: "aggressors", name: "Aggressor Squad", role: "Infantry", points: 90, modelCounts: [3, 6], defaultModelCount: 3 },
  { id: "ass_jp", name: "Assault Intercessors with Jump Packs", role: "Infantry", points: 95, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "bg_vet", name: "Bladeguard Veteran Squad", role: "Infantry", points: 90, modelCounts: [3, 6], defaultModelCount: 3 },
  { id: "company_heroes", name: "Company Heroes", role: "Infantry", points: 125 },
  { id: "desolation", name: "Desolation Squad", role: "Infantry", points: 140 },
  { id: "eliminators", name: "Eliminator Squad", role: "Infantry", points: 85 },
  { id: "eradicators", name: "Eradicator Squad", role: "Infantry", points: 100, modelCounts: [3, 6], defaultModelCount: 3, modelCountPoints: { 3: 100, 6: 215 } },
  { id: "hellblasters", name: "Hellblaster Squad", role: "Infantry", points: 115, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "infernus", name: "Infernus Squad", role: "Infantry", points: 95, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "infil_sq", name: "Infiltrator Squad", role: "Infantry", points: 85, modelCounts: [5, 10], defaultModelCount: 5, modelCountPoints: { 5: 85, 10: 150 } },
  { id: "incursors", name: "Incursors Squad", role: "Infantry", points: 90, modelCounts: [5, 10], defaultModelCount: 5, modelCountPoints: { 5: 90, 10: 170 } },
  { id: "incept_sq", name: "Inceptor Squad", role: "Infantry", points: 130, modelCounts: [3, 6], defaultModelCount: 3 },
  { id: "reivers", name: "Reiver Squad", role: "Infantry", points: 85, modelCounts: [5, 10], defaultModelCount: 5, modelCountPoints: { 5: 85, 10: 165 } },
  { id: "ster_vet", name: "Sternguard Veteran Squad", role: "Infantry", points: 105, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "term_sq", name: "Terminator Squad", role: "Infantry", points: 190, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "term_assault", name: "Terminator Assault Squad", role: "Infantry", points: 170, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "vanguard_jp", name: "Vanguard Veteran Squad with Jump Packs", role: "Infantry", points: 110, modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "out_riders", name: "Outrider Squad", role: "Infantry", points: 80, modelCounts: [3, 6], defaultModelCount: 3 },
  { id: "ball_dr", name: "Ballistus Dreadnought", role: "Vehicle", points: 150 },
  { id: "red_dr", name: "Redemptor Dreadnought", role: "Vehicle", points: 170 },
  { id: "brutalis", name: "Brutalis Dreadnought", role: "Vehicle", points: 160 },
  { id: "invictor", name: "Invictor Tactical Warsuit", role: "Vehicle", points: 135 },
  { id: "firestrike", name: "Firestrike Servo-turrets", role: "Vehicle", points: 80 },
  { id: "glad_lancer", name: "Gladiator Lancer", role: "Vehicle", points: 160 },
  { id: "glad_reaper", name: "Gladiator Reaper", role: "Vehicle", points: 165 },
  { id: "glad_valiant", name: "Gladiator Valiant", role: "Vehicle", points: 165 },
  { id: "invader_atv", name: "Invader ATV", role: "Vehicle", points: 65 },
  { id: "repulsor", name: "Repulsor", role: "Vehicle", points: 190 },
  { id: "impulsor", name: "Impulsor", role: "Vehicle", points: 70 },
  { id: "rep_ex", name: "Repulsor Executioner", role: "Vehicle", points: 260 },
  { id: "rhino", name: "Rhino", role: "Vehicle", points: 70 },
  { id: "land_raider", name: "Land Raider", role: "Vehicle", points: 245 },
  { id: "land_raider_crusader", name: "Land Raider Crusader", role: "Vehicle", points: 230 },
  { id: "land_raider_redeemer", name: "Land Raider Redeemer", role: "Vehicle", points: 245 },
  { id: "land_speeder", name: "Land Speeder", role: "Vehicle", points: 105 },
  { id: "storm_hail", name: "Storm Speeder Hailstrike", role: "Vehicle", points: 110 },
  { id: "storm_hammer", name: "Storm Speeder Hammerstrike", role: "Vehicle", points: 140 },
  { id: "storm_thunder", name: "Storm Speeder Thunderstrike", role: "Vehicle", points: 140 },
  { id: "astraeus", name: "Astraeus", role: "Vehicle", points: 550 },
  { id: "thunderhawk", name: "Thunderhawk Gunship", role: "Vehicle", points: 850 },
  { id: "drop_pod", name: "Drop Pod", role: "Vehicle", points: 60 },
  { id: "watch_master", name: "Watch Master", role: "HQ", points: 105, isEpicHero: false, chapter: "deathwatch" },
  { id: "watch_captain_artemis", name: "Watch Captain Artemis", role: "HQ", points: 75, isEpicHero: true, chapter: "deathwatch" },
  { id: "deathwatch_terminators", name: "Deathwatch Terminator Squad", role: "Infantry", points: 190, chapter: "deathwatch" },
  { id: "deathwatch_veterans", name: "Deathwatch Veterans", role: "Infantry", points: 115, chapter: "deathwatch" },
  { id: "decimus_kill_team", name: "Decimus Kill Team", role: "Infantry", points: 110, chapter: "deathwatch" },
  { id: "fortis_kill_team", name: "Fortis Kill Team", role: "Infantry", points: 210, chapter: "deathwatch" },
  { id: "indomitor_kill_team", name: "Indomitor Kill Team", role: "Infantry", points: 280, chapter: "deathwatch" },
  { id: "spectrus_kill_team", name: "Spectrus Kill Team", role: "Infantry", points: 185, chapter: "deathwatch" },
  { id: "talonstrike_kill_team", name: "Talonstrike Kill Team", role: "Infantry", points: 280, chapter: "deathwatch" },
  { id: "astorath", name: "Astorath", role: "HQ", points: 90, isEpicHero: true, chapter: "blood_angels" },
  { id: "baal_predator", name: "Baal Predator", role: "Vehicle", points: 135, chapter: "blood_angels" },
  { id: "mephiston", name: "Chief Librarian Mephiston", role: "HQ", points: 175, isEpicHero: true, chapter: "blood_angels" },
  { id: "commander_dante", name: "Commander Dante", role: "HQ", points: 140, isEpicHero: true, chapter: "blood_angels" },
  { id: "death_company_captain", name: "Death Company Captain", role: "HQ", points: 80, chapter: "blood_angels" },
  { id: "death_company_captain_jp", name: "Death Company Captain with Jump Pack", role: "HQ", points: 85, chapter: "blood_angels" },
  { id: "death_company_dreadnought", name: "Death Company Dreadnought", role: "Vehicle", points: 165, chapter: "blood_angels" },
  { id: "death_company_marines", name: "Death Company Marines", role: "Infantry", points: 90, chapter: "blood_angels", modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "death_company_jump", name: "Death Company Marines with Jump Packs", role: "Infantry", points: 130, chapter: "blood_angels", modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "lemartes", name: "Lemartes", role: "HQ", points: 110, isEpicHero: true, chapter: "blood_angels" },
  { id: "sanguinary_guard", name: "Sanguinary Guard", role: "Infantry", points: 135, chapter: "blood_angels", modelCounts: [3, 6], defaultModelCount: 3 },
  { id: "sanguinary_priest", name: "Sanguinary Priest", role: "HQ", points: 60, chapter: "blood_angels" },
  { id: "sanguinor", name: "The Sanguinor", role: "HQ", points: 120, isEpicHero: true, chapter: "blood_angels" },
  { id: "asmodai", name: "Asmodai", role: "HQ", points: 80, isEpicHero: true, chapter: "dark_angels" },
  { id: "azrael", name: "Azrael", role: "HQ", points: 150, isEpicHero: true, chapter: "dark_angels" },
  { id: "belial", name: "Belial", role: "HQ", points: 100, isEpicHero: true, chapter: "dark_angels" },
  { id: "deathwing_knights", name: "Deathwing Knights", role: "Infantry", points: 255, chapter: "dark_angels" },
  { id: "deathwing_terminators", name: "Deathwing Terminator Squad", role: "Infantry", points: 190, chapter: "dark_angels" },
  { id: "inner_circle_companions", name: "Inner Circle Companions", role: "Infantry", points: 90, chapter: "dark_angels", modelCounts: [3, 6], defaultModelCount: 3 },
  { id: "land_speeder_vengeance", name: "Land Speeder Vengeance", role: "Vehicle", points: 150, chapter: "dark_angels" },
  { id: "lazarus", name: "Lazarus", role: "HQ", points: 80, isEpicHero: true, chapter: "dark_angels" },
  { id: "lion_eljonson", name: "Lion El'Jonson", role: "HQ", points: 415, isEpicHero: true, chapter: "dark_angels" },
  { id: "nephilim_jetfighter", name: "Nephilim Jetfighter", role: "Vehicle", points: 200, chapter: "dark_angels" },
  { id: "ravenwing_black_knights", name: "Ravenwing Black Knights", role: "Infantry", points: 85, chapter: "dark_angels", modelCounts: [3, 6], defaultModelCount: 3 },
  { id: "ravenwing_command", name: "Ravenwing Command Squad", role: "Infantry", points: 115, chapter: "dark_angels" },
  { id: "ravenwing_darkshroud", name: "Ravenwing Darkshroud", role: "Vehicle", points: 80, chapter: "dark_angels" },
  { id: "ravenwing_dark_talon", name: "Ravenwing Dark Talon", role: "Vehicle", points: 190, chapter: "dark_angels" },
  { id: "sammael", name: "Sammael", role: "HQ", points: 120, isEpicHero: true, chapter: "dark_angels" },
  { id: "crusade_ancient", name: "Crusade Ancient", role: "HQ", points: 45, chapter: "black_templars" },
  { id: "chaplain_grimaldus", name: "Chaplain Grimaldus", role: "HQ", points: 120, isEpicHero: true, chapter: "black_templars" },
  { id: "crusader_squad", name: "Crusader Squad", role: "Battleline", points: 160, chapter: "black_templars", modelCounts: [10, 20], defaultModelCount: 10 },
  { id: "emperors_champion", name: "Emperor's Champion", role: "HQ", points: 100, isEpicHero: true, chapter: "black_templars" },
  { id: "execrator", name: "Execrator", role: "HQ", points: 65, chapter: "black_templars" },
  { id: "helbrecht", name: "High Marshal Helbrecht", role: "HQ", points: 125, isEpicHero: true, chapter: "black_templars" },
  { id: "marshal", name: "Marshal", role: "HQ", points: 80, chapter: "black_templars" },
  { id: "sword_brethren", name: "Primaris Sword Brethren", role: "Infantry", points: 115, chapter: "black_templars", modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "arjac_rockfist", name: "Arjac Rockfist", role: "HQ", points: 105, isEpicHero: true, chapter: "space_wolves" },
  { id: "bjorn_fellhanded", name: "Bjorn the Fell-Handed", role: "Vehicle", points: 160, isEpicHero: true, canBeWarlord: true, chapter: "space_wolves" },
  { id: "blood_claws", name: "Blood Claws", role: "Battleline", points: 150, chapter: "space_wolves", modelCounts: [10, 15], defaultModelCount: 10 },
  { id: "fenrisian_wolves", name: "Fenrisian Wolves", role: "Infantry", points: 45, chapter: "space_wolves", modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "grey_hunters", name: "Grey Hunters", role: "Battleline", points: 180, chapter: "space_wolves", modelCounts: [5, 10], defaultModelCount: 10 },
  { id: "iron_priest", name: "Iron Priest", role: "HQ", points: 60, chapter: "space_wolves" },
  { id: "logan_grimnar", name: "Logan Grimnar", role: "HQ", points: 150, isEpicHero: true, chapter: "space_wolves" },
  { id: "murderfang", name: "Murderfang", role: "Vehicle", points: 150, isEpicHero: true, chapter: "space_wolves" },
  { id: "njal_stormcaller", name: "Njal Stormcaller", role: "HQ", points: 100, isEpicHero: true, chapter: "space_wolves" },
  { id: "ragnar_blackmane", name: "Ragnar Blackmane", role: "HQ", points: 100, isEpicHero: true, chapter: "space_wolves" },
  { id: "thunderwolf_cavalry", name: "Thunderwolf Cavalry", role: "Cavalry", points: 115, chapter: "space_wolves", modelCounts: [3, 6], defaultModelCount: 3 },
  { id: "ulrik_slayer", name: "Ulrik the Slayer", role: "HQ", points: 90, isEpicHero: true, chapter: "space_wolves" },
  { id: "venerable_dreadnought_sw", name: "Venerable Dreadnought", role: "Vehicle", points: 130, chapter: "space_wolves" },
  { id: "wolf_guard_battle_leader", name: "Wolf Guard Battle Leader", role: "HQ", points: 80, chapter: "space_wolves" },
  { id: "wolf_guard_headtakers", name: "Wolf Guard Headtakers", role: "Infantry", points: 85, chapter: "space_wolves" },
  { id: "wolf_guard_terminators", name: "Wolf Guard Terminators with Storm Shields", role: "Infantry", points: 180, chapter: "space_wolves", modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "wolf_priest", name: "Wolf Priest", role: "HQ", points: 75, chapter: "space_wolves" },
  { id: "wolf_scouts", name: "Wolf Scouts", role: "Infantry", points: 95, chapter: "space_wolves" },
  { id: "wulfen", name: "Wulfen", role: "Infantry", points: 90, chapter: "space_wolves", modelCounts: [5, 10], defaultModelCount: 5 },
  { id: "wulfen_dreadnought", name: "Wulfen Dreadnought", role: "Vehicle", points: 140, chapter: "space_wolves" },
  { id: "wulfen_storm_shields", name: "Wulfen with Storm Shields", role: "Infantry", points: 125, chapter: "space_wolves" }
];

// Eligibility was matched against this community-maintained 10th-edition index, not fully verified against primary datasheets:
// https://wahapedia.ru/wh40k10ed/factions/space-marines/.
// Verify current datasheets and errata here before use: https://www.warhammer-community.com/en-gb/downloads/warhammer-40000/.
const leaderEligibility = {
  adrax_agatone: { bodyguardUnitIds: ["ass_int", "bg_vet", "company_heroes", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren", "victrix_guard"] },
  ancient: { bodyguardUnitIds: ["ass_int", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "desolation", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"], canJoinWith: ["captain", "chapterMaster", "lieutenant"] },
  ancient_term: { bodyguardUnitIds: ["deathwatch_terminators", "deathwing_knights", "deathwing_terminators", "term_assault", "term_sq"], canJoinWith: ["captain", "chapterMaster", "lieutenant"] },
  apoth: { bodyguardUnitIds: ["ass_int", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "desolation", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"], canJoinWith: ["captain", "chapterMaster", "lieutenant"] },
  apoth_bi: { bodyguardUnitIds: ["aggressors", "eradicators", "hv_int", "indomitor_kill_team"], canJoinWith: ["captain", "chapterMaster"] },
  asmodai: { bodyguardUnitIds: ["ass_int", "bg_vet", "crusader_squad", "death_company_marines", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  astorath: { bodyguardUnitIds: ["death_company_jump"] },
  azrael: { bodyguardUnitIds: ["ass_int", "bg_vet", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  belial: { bodyguardUnitIds: ["deathwatch_terminators", "deathwing_knights", "deathwing_terminators", "term_assault", "term_sq"] },
  caanok_var: { bodyguardUnitIds: ["deathwatch_terminators", "deathwing_knights", "deathwing_terminators", "term_assault", "term_sq"] },
  calgar: { bodyguardUnitIds: ["aggressors", "ass_int", "bg_vet", "company_heroes", "crusader_squad", "deathwatch_terminators", "deathwatch_veterans", "deathwing_knights", "deathwing_terminators", "decimus_kill_team", "eradicators", "fortis_kill_team", "hv_int", "indomitor_kill_team", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren", "term_assault", "term_sq", "victrix_guard"] },
  cap: { bodyguardUnitIds: ["ass_int", "company_heroes", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren", "victrix_guard"] },
  cap_bike: { bodyguardUnitIds: ["out_riders", "ravenwing_black_knights"] },
  cap_gravis: { bodyguardUnitIds: ["aggressors", "eradicators", "hv_int", "indomitor_kill_team"] },
  cap_jp: { bodyguardUnitIds: ["ass_jp", "sanguinary_guard", "talonstrike_kill_team", "vanguard_jp"] },
  cap_phobos: { bodyguardUnitIds: ["eliminators", "infil_sq", "reivers", "scout_sq", "spectrus_kill_team"] },
  cap_term: { bodyguardUnitIds: ["deathwatch_terminators", "deathwing_knights", "deathwing_terminators", "term_assault", "term_sq"] },
  captain_titus: { bodyguardUnitIds: ["ass_int", "bg_vet", "company_heroes", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren", "victrix_guard"] },
  chap_bike: { bodyguardUnitIds: ["out_riders", "ravenwing_black_knights"] },
  chap_jp: { bodyguardUnitIds: ["ass_jp", "death_company_jump", "talonstrike_kill_team", "vanguard_jp"] },
  chap_term: { bodyguardUnitIds: ["deathwatch_terminators", "deathwing_knights", "deathwing_terminators", "term_assault", "term_sq"] },
  chaplain: { bodyguardUnitIds: ["ass_int", "bg_vet", "crusader_squad", "death_company_marines", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  chaplain_grimaldus: { bodyguardUnitIds: ["ass_int", "crusader_squad", "decimus_kill_team", "fortis_kill_team", "infernus", "int_sq", "sword_brethren"] },
  commander_dante: { bodyguardUnitIds: ["ass_jp", "sanguinary_guard", "talonstrike_kill_team", "vanguard_jp"] },
  crusade_ancient: { bodyguardUnitIds: ["crusader_squad", "sword_brethren"], canJoinWith: ["captain", "chapterMaster", "execrator", "lieutenant"] },
  death_company_captain: { bodyguardUnitIds: ["death_company_marines"] },
  emperors_champion: { bodyguardUnitIds: ["ass_int", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  execrator: { bodyguardUnitIds: ["crusader_squad", "sword_brethren"] },
  helbrecht: { bodyguardUnitIds: ["ass_int", "crusader_squad", "decimus_kill_team", "fortis_kill_team", "int_sq", "sword_brethren"] },
  iron_father_feirros: { bodyguardUnitIds: ["aggressors", "eradicators", "hv_int", "indomitor_kill_team"] },
  iron_priest: { bodyguardUnitIds: ["blood_claws", "grey_hunters", "wolf_guard_headtakers"] },
  judiciar: { bodyguardUnitIds: ["ass_int", "bg_vet", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  kayvaan_shrike: { bodyguardUnitIds: ["ass_jp", "talonstrike_kill_team", "vanguard_jp"] },
  lazarus: { bodyguardUnitIds: ["ass_int", "bg_vet", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  lemartes: { bodyguardUnitIds: ["death_company_jump"] },
  libr_ph: { bodyguardUnitIds: ["eliminators", "infil_sq", "reivers", "spectrus_kill_team"] },
  libr_term: { bodyguardUnitIds: ["deathwatch_terminators", "deathwing_knights", "deathwing_terminators", "term_assault", "term_sq"] },
  librarian: { bodyguardUnitIds: ["ass_int", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "desolation", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  lieut_ph: { bodyguardUnitIds: ["infil_sq", "reivers", "spectrus_kill_team"], canJoinWith: ["captain", "chapterMaster"] },
  lieutenant: { bodyguardUnitIds: ["ass_int", "bg_vet", "company_heroes", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"], canJoinWith: ["captain", "chapterMaster"] },
  lysander: { bodyguardUnitIds: ["deathwatch_terminators", "deathwing_knights", "deathwing_terminators", "term_assault", "term_sq"] },
  marshal: { bodyguardUnitIds: ["ass_int", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "fortis_kill_team", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  njal_stormcaller: { bodyguardUnitIds: ["blood_claws", "grey_hunters", "wolf_guard_headtakers"] },
  ragnar_blackmane: { bodyguardUnitIds: ["blood_claws", "wolf_guard_headtakers"] },
  sammael: { bodyguardUnitIds: ["out_riders", "ravenwing_black_knights"] },
  sanguinary_priest: { bodyguardUnitIds: ["ass_int", "bg_vet", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "desolation", "fortis_kill_team", "hellblasters", "infernus", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"], canJoinWith: ["captain", "chapterMaster", "lieutenant"] },
  suboden_khan: { bodyguardUnitIds: ["out_riders", "ravenwing_black_knights"] },
  techmarine: { bodyguardUnitIds: ["ass_int", "crusader_squad", "decimus_kill_team", "desolation", "fortis_kill_team", "int_sq", "sword_brethren"] },
  tigris: { bodyguardUnitIds: ["ass_int", "bg_vet", "crusader_squad", "deathwatch_veterans", "decimus_kill_team", "desolation", "fortis_kill_team", "inner_circle_companions", "int_sq", "ster_vet", "sword_brethren"] },
  tor_garadon: { bodyguardUnitIds: ["aggressors", "eradicators", "hv_int", "indomitor_kill_team"] },
  uriel_ventris: { bodyguardUnitIds: ["ass_int", "bg_vet", "company_heroes", "int_sq", "ster_vet"] },
  ulrik_slayer: { bodyguardUnitIds: ["blood_claws", "grey_hunters", "wolf_guard_headtakers"] },
  vulkan_hestan: { bodyguardUnitIds: ["ass_int", "company_heroes", "infernus", "victrix_guard"] },
  watch_captain_artemis: { bodyguardUnitIds: ["deathwatch_veterans", "fortis_kill_team"] },
  watch_master: { bodyguardUnitIds: ["deathwatch_veterans", "fortis_kill_team"] },
  wolf_guard_battle_leader: { bodyguardUnitIds: ["blood_claws", "grey_hunters", "wolf_guard_headtakers"] },
  wolf_priest: { bodyguardUnitIds: ["blood_claws", "grey_hunters", "wolf_guard_headtakers"] }
};

const leaderKeywordTypes = {
  captain: [
    "adrax_agatone", "belial", "caanok_var", "cap", "cap_bike", "cap_gravis", "cap_jp",
    "cap_phobos", "cap_term", "captain_titus", "death_company_captain", "lazarus",
    "lysander", "marshal", "ragnar_blackmane", "sammael", "suboden_khan", "tor_garadon",
    "vulkan_hestan", "watch_captain_artemis", "watch_master"
  ],
  chapterMaster: ["azrael", "calgar", "commander_dante", "helbrecht", "kayvaan_shrike"],
  lieutenant: ["lieutenant", "lieut_ph"],
  execrator: ["execrator"]
};

const detachments = {
  assault_brethren: {
    name: "Assault Brethren",
    enhancements: [
      { name: "Furious Assault (Upgrade)", points: 10 },
      { name: "Imperium's Sword", points: 20 }
    ]
  },
  angelic_inheritors: {
    name: "Angelic Inheritors",
    chapter: "blood_angels",
    enhancements: [
      { name: "Blazing Icon", points: 20 },
      { name: "Ordained Sacrifice", points: 25 },
      { name: "Prescient Flash", points: 25 },
      { name: "Unto Death", points: 15 }
    ]
  },
  encarmine_speartip: {
    name: "Encarmine Speartip",
    chapter: "blood_angels",
    enhancements: [
      { name: "Angelic Executioner", points: 20 },
      { name: "Shadow of Abomination", points: 15 }
    ]
  },
  blade_of_ultramar: {
    name: "Blade of Ultramar",
    chapter: "ultramarines",
    enhancements: [
      { name: "Armour of Antoninus", points: 15 },
      { name: "Oath of Macragge", points: 20 },
      { name: "Student of the Codex", points: 20 },
      { name: "Veteran of Behemoth", points: 20 }
    ]
  },
  ceramite_sentinels: {
    name: "Ceramite Sentinels",
    chapter: "ultramarines",
    enhancements: [
      { name: "Castellum Omnivox", points: 10 },
      { name: "Defensive Mastery", points: 10 },
      { name: "Honour Indefatigable", points: 10 },
      { name: "Spy-skull Data Link", points: 10 }
    ]
  },
  champions_of_fenris: {
    name: "Champions of Fenris",
    chapter: "space_wolves",
    enhancements: [
      { name: "A Giant Amongst Giants", points: 15 },
      { name: "Preyslayer", points: 15 }
    ]
  },
  deathwatch_support: {
    name: "Deathwatch Support",
    enhancements: [{ name: "Beacon Angelis", points: 25 }]
  },
  darkflight_pursuit: {
    name: "Darkflight Pursuit",
    chapter: "dark_angels",
    enhancements: [
      { name: "Nightforged Battery (Upgrade)", points: 10 },
      { name: "Thundercowl Turbines (Upgrade)", points: 15 }
    ]
  },
  devastator_brethren: {
    name: "Devastator Brethren",
    enhancements: [
      { name: "Honour of Vigilance", points: 20 },
      { name: "Master-forged Firearms", points: 15 }
    ]
  },
  forgefathers_seekers: {
    name: "Forgefathers' Seekers",
    chapter: "salamanders",
    enhancements: [
      { name: "Adamantine Mantle", points: 20 },
      { name: "Forged in Battle", points: 25 },
      { name: "Immolator", points: 20 },
      { name: "War-tempered Artifice", points: 25 }
    ]
  },
  gauntlet_task_force: {
    name: "Gauntlet Task Force",
    enhancements: [
      { name: "Damocles-class Uplink", points: 15 },
      { name: "Linebreaker Onslaught", points: 20 }
    ]
  },
  gladius_task_force: {
    name: "Gladius Task Force",
    enhancements: [
      { name: "Adept of the Codex", points: 20 },
      { name: "Artificer Armour", points: 15 },
      { name: "Fire Discipline", points: 30 },
      { name: "Laurels of Triumph", points: 20 },
      { name: "Standard of the Emperor Ascendant", points: 25 }
    ]
  },
  gravis_linebreaker_force: {
    name: "Gravis Linebreaker Force",
    enhancements: [
      { name: "Indefatigable Fortitude", points: 20 },
      { name: "Relentless Advance", points: 20 }
    ]
  },
  gravis_siege_force: {
    name: "Gravis Siege Force",
    enhancements: [
      { name: "Immovable Conquerors (Upgrade)", points: 15 },
      { name: "Narthecis Gauntlet", points: 20 }
    ]
  },
  ironclad_champions: {
    name: "Ironclad Champions",
    enhancements: [
      { name: "Artificer Sarcophagus (Upgrade)", points: 40 },
      { name: "Venerable Champion (Aura) (Upgrade)", points: 30 }
    ]
  },
  ironstorm_spearhead: {
    name: "Ironstorm Spearhead",
    chapter: "iron_hands",
    enhancements: [
      { name: "Gunnery Honours (Upgrade)", points: 15 },
      { name: "Redoubtable Machine Spirit (Upgrade)", points: 25 }
    ]
  },
  inner_circle_task_force: {
    name: "Inner Circle Task Force",
    chapter: "dark_angels",
    enhancements: [
      { name: "Champion of the Deathwing", points: 20 },
      { name: "Singular Will", points: 20 }
    ]
  },
  medusas_wrath: {
    name: "Medusa's Wrath",
    chapter: "iron_hands",
    enhancements: [
      { name: "Adept of the Omnissiah", points: 25 },
      { name: "Master of the Machine War", points: 25 },
      { name: "Target Augury Web", points: 30 },
      { name: "The Flesh is Weak", points: 15 }
    ]
  },
  fist_of_the_god_emperor: {
    name: "Fist of the God-Emperor",
    chapter: "black_templars",
    enhancements: [
      { name: "Oathbound Exemplar", points: 10 },
      { name: "Righteous Fervour (Upgrade)", points: 15 }
    ]
  },
  marshals_household: {
    name: "Marshal's Household",
    chapter: "black_templars",
    enhancements: [
      { name: "Fervent Exemplars (Upgrade)", points: 10 },
      { name: "Inheritors of Sigismund (Upgrade)", points: 15 }
    ]
  },
  phobos_shadow_force: {
    name: "Phobos Shadow Force",
    enhancements: [
      { name: "Execute and Redeploy", points: 25 },
      { name: "Venator Omni-auspex", points: 15 }
    ]
  },
  phobos_shock_force: {
    name: "Phobos Shock Force",
    enhancements: [
      { name: "Seal of Shrouding", points: 15 },
      { name: "Venator Omni-auspex", points: 15 }
    ]
  },
  shadowmark_talon: {
    name: "Shadowmark Talon",
    chapter: "raven_guard",
    enhancements: [
      { name: "Blackwing Shroud", points: 25 },
      { name: "Coronal Susurrant", points: 30 },
      { name: "Hunter's Instincts", points: 25 },
      { name: "Umbral Raptor", points: 15 }
    ]
  },
  spearpoint_task_force: {
    name: "Spearpoint Task Force",
    chapter: "white_scars",
    enhancements: [
      { name: "Chogorian Huntmaster (Upgrade)", points: 20 },
      { name: "Hunter's Eye", points: 25 },
      { name: "Spearpoint Paragon", points: 25 },
      { name: "Stormseers' Wisdom", points: 15 }
    ]
  },
  stormlance_task_force: {
    name: "Stormlance Task Force",
    enhancements: [
      { name: "Auspex Triangulation Shrines (Upgrade)", points: 10 },
      { name: "Supercharged Engines (Upgrade)", points: 10 }
    ]
  },
  tactical_brethren: {
    name: "Tactical Brethren",
    enhancements: [
      { name: "Laurels of Vigilance", points: 10 },
      { name: "Tactical Insight", points: 15 }
    ]
  },
  tacticus_attack_force: {
    name: "Tacticus Attack Force",
    enhancements: [
      { name: "Martial Paragon", points: 10 },
      { name: "Spearpoint War Leader", points: 15 }
    ]
  },
  tacticus_firestorm_force: {
    name: "Tacticus Firestorm Force",
    enhancements: [
      { name: "Cyber-familiar", points: 15 },
      { name: "Tempered in Battle (Aura)", points: 10 }
    ]
  },
  terminator_storm_force: {
    name: "Terminator Storm Force",
    enhancements: [
      { name: "Champion of the First Company", points: 20 },
      { name: "Corporeum Reliquary", points: 25 }
    ]
  },
  vow_sworn_crusaders: {
    name: "Vow-sworn Crusaders",
    chapter: "black_templars",
    enhancements: [
      { name: "Augury Servo-host", points: 20 },
      { name: "Consecrating Aura", points: 20 },
      { name: "Incendiary Animus", points: 25 },
      { name: "Zealous Vanguard", points: 25 }
    ]
  },
  wrath_of_the_rock: {
    name: "Wrath of the Rock",
    chapter: "dark_angels",
    enhancements: [
      { name: "Ancient Weapons", points: 20 },
      { name: "Deathwing Assault", points: 15 },
      { name: "Lord of the Ravenwing", points: 15 },
      { name: "Tempered in Battle (Aura)", points: 10 }
    ]
  }
};

const forceDispositions = {
  take_and_hold: "Take and Hold",
  purge_the_foe: "Purge the Foe",
  disruption: "Disruption",
  reconnaissance: "Reconnaissance",
  priority_assets: "Priority Assets"
};

// Published costs are applied where the detachment appears in the faction-pack article;
// unmatched entries remain placeholders.
const detachmentPointCosts = {
  assault_brethren: 1,
  angelic_inheritors: 3,
  encarmine_speartip: 1,
  blade_of_ultramar: 3,
  ceramite_sentinels: 3,
  champions_of_fenris: 1,
  deathwatch_support: 1,
  darkflight_pursuit: 1,
  devastator_brethren: 1,
  forgefathers_seekers: 2,
  gauntlet_task_force: 1,
  gladius_task_force: 3,
  gravis_linebreaker_force: 1,
  gravis_siege_force: 1,
  ironclad_champions: 1,
  ironstorm_spearhead: 2,
  inner_circle_task_force: 2,
  medusas_wrath: 1,
  fist_of_the_god_emperor: 1,
  marshals_household: 1,
  phobos_shadow_force: 1,
  phobos_shock_force: 1,
  shadowmark_talon: 2,
  spearpoint_task_force: 2,
  stormlance_task_force: 3,
  tactical_brethren: 1,
  tacticus_attack_force: 1,
  tacticus_firestorm_force: 1,
  terminator_storm_force: 1,
  vow_sworn_crusaders: 1,
  wrath_of_the_rock: 3
};

const detachmentDescriptions = {
  assault_brethren: "An aggressive close-combat force built to seize objectives through assault units and battlefield momentum.",
  angelic_inheritors: "A Blood Angels force focused on elite warriors, heroic characters, and decisive assaults.",
  encarmine_speartip: "A rapid Blood Angels strike force themed around Sanguinary Guard and concentrated jump-pack attacks.",
  blade_of_ultramar: "An adaptable Ultramarines force that rewards coordinated units and flexible tactical responses.",
  ceramite_sentinels: "An Ultramarines defensive force focused on holding ground and protecting key positions.",
  champions_of_fenris: "A Space Wolves force centered on mighty champions and the elite warriors of the Wolf Guard.",
  deathwatch_support: "A Deathwatch-themed force that brings specialist xenos-hunting support to the wider Space Marine army.",
  darkflight_pursuit: "A Dark Angels fast-strike force built around the Ravenwing's speed, pursuit, and mobile firepower.",
  devastator_brethren: "A ranged fire-support force focused on heavy weapons and methodical destruction of priority targets.",
  forgefathers_seekers: "A Salamanders force themed around resilient warriors, flame weapons, and close-range firepower.",
  gauntlet_task_force: "A forward-operating force suited to reconnaissance, screening, and taking control of exposed objectives.",
  gladius_task_force: "A balanced all-round force with tactical flexibility for changing battlefield situations.",
  gravis_linebreaker_force: "A durable Gravis-armoured force designed to advance steadily and break through enemy lines.",
  gravis_siege_force: "A Gravis-heavy force focused on close-range firepower and grinding attacks against fortified positions.",
  ironclad_champions: "A force built around venerable champions and heavily armoured war engines.",
  ironstorm_spearhead: "An Iron Hands-style mechanised force focused on vehicles, durable fire support, and machine-led assaults.",
  inner_circle_task_force: "A Dark Angels force centered on the Inner Circle and elite Deathwing warriors.",
  medusas_wrath: "An Iron Hands force emphasizing relentless mechanised warfare and the strength of armoured units.",
  fist_of_the_god_emperor: "A Black Templars force that brings zealous close-combat pressure and objective-taking assaults.",
  marshals_household: "A Black Templars force led by its senior warriors, emphasizing disciplined crusader formations.",
  phobos_shadow_force: "A stealth-oriented force using Phobos units for infiltration, disruption, and precision strikes.",
  phobos_shock_force: "A Phobos force that turns forward deployment into sudden, close-range attacks.",
  shadowmark_talon: "A Raven Guard force built around stealth, misdirection, and strikes from unexpected angles.",
  spearpoint_task_force: "A White Scars force focused on speed, mounted warriors, and rapid attacks across the battlefield.",
  stormlance_task_force: "A fast-moving force that rewards mobile units and aggressive assaults.",
  tactical_brethren: "A flexible battleline force built around coordinated infantry and adaptable battlefield roles.",
  tacticus_attack_force: "A Tacticus-armoured force geared toward direct assaults and mobile mid-board fighting.",
  tacticus_firestorm_force: "A Tacticus force centered on close-range volleys and aggressive flame-heavy attacks.",
  terminator_storm_force: "An elite Terminator force built to deploy into the heart of the battle and dominate key positions.",
  vow_sworn_crusaders: "A Black Templars crusade force focused on unwavering vows, dedicated melee units, and relentless pressure.",
  wrath_of_the_rock: "A Dark Angels force combining the chapter's elite traditions, especially its Terminator-armoured warriors."
};
