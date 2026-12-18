const studies = {
  badrinath: ["singhdwar", "mountains", "The sketch focuses on the brightly painted Singhdwar, or entrance gate. Its arches and bands of colour stand out against the pale Himalayan ridges."],
  dwarkadhish: ["dwarka", "coast", "A long flag flies above the tall shikhara of Jagat Mandir. The lines below the plinth suggest the meeting of the Gomti and the Arabian Sea."],
  "jagannath-puri": ["deul", "plain", "The curved sanctuary tower rises beside a stepped hall. The wheel at its summit represents the Nila Chakra, a distinctive feature of the Jagannath Temple."],
  somnath: ["spire", "coast", "The tall shikhara rises above a lower assembly hall. The horizontal lines at the edge recall the Arabian Sea beside Somnath."],
  mallikarjuna: ["gateway", "hills", "The stepped silhouette focuses on a gopuram, the tall gateway that marks the approach to the Srisailam temple complex."],
  mahakaleshwar: ["spire", "plain", "A cluster of smaller towers frames the main spire. The sketch is an exterior study; the Jyotirlinga itself is enshrined below ground level."],
  omkareshwar: ["spire", "river", "The tower is shown above stepped banks on the Narmada. The water is part of the setting: Omkareshwar stands on Mandhata Island."],
  kedarnath: ["stone", "mountains", "The sketch pairs the stone entrance hall and square tower with a Himalayan ridge. The flag and dark doorway give the low facade a sense of scale."],
  bhimashankar: ["spire", "woods", "A compact stone tower sits against a wooded ridge, emphasizing the shrine's setting in the Sahyadri hills."],
  "kashi-vishwanath": ["spire", "plain", "The warm wash draws attention to the gilded spire at Kashi Vishwanath. The study isolates the tower rather than trying to show the full temple corridor."],
  trimbakeshwar: ["cluster", "hills", "Dark hatching suggests the temple's stonework. The layered silhouette is set against Brahmagiri near the source of the Godavari."],
  vaidyanath: ["spire", "plain", "This study depicts the Deoghar tradition, with a pale, tapering tower above a compact hall. It does not depict alternate Vaidyanath sites."],
  nageshwar: ["statue", "coast", "The shrine near Dwarka is paired with the site's large seated Shiva statue. This is the Gujarat identification, not the Aundha Nagnath shrine."],
  ramanathaswamy: ["corridor", "plain", "Repeated rows of pillars converge toward a distant doorway, a sketch of the long pillared corridors for which the Rameswaram temple is known."],
  grishneshwar: ["cluster", "hills", "The warm wash suggests the red stone of Grishneshwar. Repeated ledges pick out the rising tiers of the temple tower."],
  hingula: ["cave", "hills", "The sketch places a small shrine under a rocky overhang in the Hingol landscape. Hinglaj is a cave sanctuary rather than a free-standing tower."],
  jwalamukhi: ["dome", "hills", "A small domed roof marks the exterior. The flame motif at the entrance refers to the form in which the Goddess is worshipped here."],
  vaidyanatha: ["spire", "plain", "The pale tower is an exterior study of the Baidyanath complex at Deoghar, where the Peetha is identified in this list. It does not depict the inner sanctum."],
  tripura: ["dome", "hills", "The rounded roof over a compact square base evokes the Tripura Sundari shrine at Matabari. The steps suggest its raised setting."],
  kamagiri: ["dome", "woods", "The ribbed, beehive-like dome is the focus of this sketch of Kamakhya. The tree line recalls its setting on Nilachal Hill."],
  kalipitha: ["curved", "plain", "Curving rooflines suggest the Bengali temple form at Kalighat. This depicts Kolkata's Kali shrine, not the separately listed Juranpur tradition."],
  bahula: ["hall", "plain", "The low entrance front, steps and central doorway evoke the modest facade of the Bahula shrine at Ketugram."],
  chattala: ["spire", "hills", "The tower and hillside suggest the Chandranath sanctuary above Sitakunda. This is a simplified study of the hilltop setting."],
  yugadya: ["hall", "river", "Water is the focus of this sketch of the Kshirgram shrine. The sacred tank, Kshirdighi, is central to the local Jogadya ritual tradition."],
  kirita: ["spire", "plain", "The sketch centers on the shrine at Kiritkona. The temple is placed on a raised platform to distinguish the sanctuary from its open forecourt."],
  varanasi: ["hall", "river", "A compact shrine is framed by walls, evoking the enclosed approach to Vishalakshi in Varanasi. The distant water is a reference to the Ganga, not a view from the entrance."],
  kurukshetra: ["spire", "plain", "A stepped approach leads to a simplified profile of the Bhadrakali shrine in Thanesar. The drawing focuses on the entrance rather than the wider complex."],
  karatoyatata: ["hall", "woods", "The low shrine and tree line evoke the Bhabanipur sanctuary in Bogura. The drawing shows the outer approach, not the inner sanctum."],
  vibhasha: ["spire", "plain", "A raised stone platform and tapering tower evoke the Bargabhima shrine in Tamluk. The sketch leaves out the surrounding buildings."],
  nalahati: ["hall", "hills", "The steps and rising ground recall Nalateswari's hill setting in Nalhati. The building is drawn as a simplified entrance study."],
  vakreshvara: ["cluster", "plain", "The grouping of towers represents the temple compound at Bakreshwar, rather than an exact record of each building."],
  yashora: ["hall", "river", "The low entrance is an exterior study inspired by Jeshoreshwari at Ishwaripur. The water lines evoke the river landscape of Satkhira."],
  nandipura: ["hall", "woods", "The tree line frames a small sanctuary, recalling the association of the Nandikeshwari shrine at Sainthia with a sacred tree."]
};

const settings = {
  chattala: "hills", karatoyatata: "river", yashora: "river", manasa: "mountains",
  narmada: "river", godavaritira: "river", shriparvata: "mountains", kanyashrama: "coast",
  prabhasa: "coast", lanka: "coast", varanasi: "river", sugandha: "river", gandaki: "river",
  nepala: "mountains", kashmira: "mountains", trisrota: "river", vrindavana: "river"
};

const scenery = {
  plain: "M20 276q95-35 186 0t194-5 225-1",
  hills: "m0 274 82-73 38 16 73-64 61 47 70-35 72 50 61-30 123 71m-580 14 93-46 93 23 90-36 91 45 110-26 103 34",
  mountains: "m0 250 95-88 42 21 70-79 54 43 82-93 68 67 40-22 129 123m-451-95 54-22 24-23 23 41 22-4m39-17 42-46 20 57 21-14 40 22",
  coast: "M0 278q166 15 320 0t300 5M1 294q161 13 323-1t296 0M23 317h106m318-7h144m-87 33h95",
  river: "M0 258q108 24 207 8t161 9 252-10M0 289q118 36 246 10t136 4 238 8M0 321q142 26 232 6t167 7 221 3",
  woods: "m0 269 115-49 57 12 55-32 84 42 95-34 124 44 90-29M60 284l19-43 19 43Zm40 0 16-32 16 32Zm381 4 18-44 18 44Zm45 1 24-51 24 51Z"
};

const path = (d, fill = "none", extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
const arch = (x, y, w, h) => `M${x} ${y}v-${h - w / 2}q${w / 2} -${w} ${w} 0v${h - w / 2}z`;
const flag = path("M310 102V69m0 0q20 13 45 4-25 16-45 8", "#a85738");
const shell = (roof, details = "", towers = "") =>
  `${towers}${path("M115 313h390l-19 9H133zM132 305h355l18 8H115z", "#d0ab79")}
   ${path("M206 305v-75h208v75z", "#ebd1a2")}${roof}
   ${path("M208 246h204m-204 15h204m-204 16h204m-204 14h204", "none", 'opacity=".40"')}
   ${path("M271 244h78v61h-78z", "#d7b283")}${path(arch(288, 305, 44, 49), "#704f3c")}
   ${path(arch(230, 279, 19, 28) + arch(371, 279, 19, 28), "#aa7b51")}${details}`;
const spireBody = path("M241 230q32-34 48-110h42q16 76 48 110z", "#dfb37e") +
  path("M253 221h114m-105-12h96m-91-12h85m-79-12h74m-68-12h62m-58-12h54m-51-12h48m-45-12h42m-35-18h28m-22-9h16M308 104h4m-52 120q35-40 44-103m55 103q-35-40-44-103", "none");
const spire = spireBody + flag;
const wings = path("M147 305v-61h61v61zm265 0v-61h61v61zM145 244l32-45 30 45m205 0 30-45 32 45", "#d1a274");
const forms = {
  singhdwar: path("M145 320h330l-18-14H163zm19-14h292l-13-14H177z", "#c4ab90") +
    path("M178 292V199h56v-26h151v26h57v93z", "#bf6555") +
    path("M234 173l18-26h116l17 26zm33-26v-23h86v23zm-6-23 49-37 49 37z", "#d9ab70") +
    path("M179 210h262m-262 16h262m-262 50h262m-210-90h158m-135-28h110", "none", 'stroke="#f3d9ac" stroke-width="4"') +
    path(arch(251, 292, 118, 101), "#537d83") +
    path(arch(268, 292, 84, 83), "#e8bc78") +
    path(arch(286, 292, 48, 65), "#5b4637") +
    path(arch(197, 264, 21, 29) + arch(402, 264, 21, 29) + arch(295, 154, 30, 25), "#ecd7b2"),
  dwarka: shell(
    `<g transform="translate(-36 -19) scale(1.12 1.08)">${spireBody}</g>` +
    path("M311 98V57m0 0q42 20 83 11-45 23-83 5z", "#ac5938"),
    path("M213 248h51m93 0h48m-164 18v13m141-13v13"), wings
  ),
  deul: `<g transform="translate(78 -15) scale(1 1.08)">${spireBody}
    <circle cx="310" cy="93" r="10" fill="#b4855d"/>
    ${path("M300 93h20m-10-10v20m-7-17 14 14m-14 0 14-14M310 83V67q19 10 34 3-16 13-34 8", "#a85738")}
    </g>` + shell(path("M186 230l16-15h114l16 15zm16-15 13-15h88l13 15zm13-15 13-14h62l13 14zm13-14 13-13h36l13 13z", "#c79862")),
  hall: shell(path("M178 233l20-29h224l20 29zm14-5h236m-228-25 30-19h161l29 19", "#c78a71"), path("M218 254h38m-38 7h38m107-7h38m-38 7h38")),
  spire: shell(spire, "", wings),
  cluster: shell(spire, path("M221 303v-66m176 0v66m-117-61v62m60-62v62"), wings + path("M185 238l31-75 31 75zm188 0 31-75 31 75zM195 218h42m146 0h42m-222-18h25m162 0h25", "#b9815c")),
  stone: shell(path("M262 230v-90h96v90zM251 141l59-42 59 42z", "#b0a196") + flag, path("m183 236 23-38h208l23 38zm10-5h233M272 151h75m-75 13h75m-75 13h75m-75 13h75", "#c5b7a3")),
  gateway: shell(path("M225 230l12-28h146l12 28zm12-28 11-27h124l11 27zm11-27 10-25h104l10 25zm10-25 8-24h88l8 24zm8-24 13-17h62l13 17z", "#e4bd8b") +
    path("M245 218h130m-119-26h108m-99-27h90m-80-25h70M274 207v20m24-20v20m24-20v20m24-20v20m-62-43v13m26-13v13m26-13v13m-48-36v12m44-12v12"), "", wings),
  dome: shell(path("M234 230v-10h152v10zM243 219c-2-41 34-66 59-85l8-21 8 21c25 19 61 44 59 85z", "#d5a171") +
    path("M259 219q8-46 51-85m51 85q-8-46-51-85m-29 85q2-36 29-85m29 85q-2-36-29-85m-38 66h76m-66-16h56M305 113h10"), "", wings),
  curved: shell(path("M174 233q64-7 100-65l36-29 39 29q40 58 97 65zm32-9q58-18 83-47m125 47q-58-18-83-47", "#c9866a"), "", wings),
  cave: path("M47 309 88 224l61-37 47-70 112-28 102 23 97 62 68 89-11 45H47Z", "#d4ac7d") +
    path("m95 290 68-75 38-20 23-38 82-23 65 15 54 46 64 96Z", "#9d704e") +
    path("M234 300v-49l35-27h83l33 27v49zm-10 0h172v12H224z", "#dfba87") + path(arch(286, 300, 49, 56), "#6f4a36"),
  corridor: path("M44 76h532v243H44z", "#e5c494") + path("M251 157h118v105H251zm29 105v-80h60v80z", "#b68760") +
    path("M45 77l237 106m293-106L338 183M45 318l237-56m293 56-237-56M117 319l173-57m216 57-173-57") +
    [0, 1, 2, 3].map((i) => {
      const x = 56 + i * 58;
      const y = 89 + i * 23;
      const w = 38 - i * 6;
      const h = 213 - i * 39;
      return path(`M${x} ${y}h${w}v${h}h-${w}zM${620 - x - w} ${y}h${w}v${h}h-${w}z`, "#efd6b0");
    }).join(""),
  statue: `<g transform="translate(-67 69) scale(.8)">${shell(spire)}</g>` +
    path("M386 300h157v13H386zM419 264q-24 5-24 19t68 8q63 7 69-8t-30-19-20-33l-4-43h-30l-9 43q-1 20-20 33z", "#c7a576") +
    `<circle cx="463" cy="170" r="20" fill="#dabb87"/>` + path("M453 149q-4-20 10-20t10 20m-47 83 21 20m54-20-23 21m65-66v96m-10-99q-5 25 10 25t11-25m-11-3v26"),
  symbolic: path("M183 302h254m-225-10h196m-165-13h134m-109-13h84", "none", 'opacity=".50"') +
    path("M254 262h112v-14H254zm11-14q-35-50 45-88 80 38 45 88z", "#deb383") +
    path("M310 233c-24-16-21-32-3-50-1 14 20 24 12 39q19-7 14-22c18 20 6 36-23 33Z", "#aa5636")
};

function sketch(place) {
  const study = studies[place.id];
  const [form, setting, note] = study ?? [
    "symbolic", settings[place.id] ?? (place.map ? "woods" : "plain"),
    `The lamp represents worship of ${place.goddess} in the Pithanirnaya tradition. This is a symbolic illustration, not a reconstruction of a specific temple.`
  ];
  const accent = { cluster: "#ac704a", stone: "#7b7166", symbolic: "#a66740" }[form] ?? "#a0784e";
  const seed = [...place.id].reduce((value, char) => (value * 31 + char.charCodeAt(0)) >>> 0, 0);
  const strokes = Array.from({ length: 44 }, (_, i) => {
    const x = (i * 97 + seed) % 593 + 12;
    const y = 307 + (i * 37 + seed) % 54;
    return `M${x} ${y}l${6 + i % 13} -${2 + i % 4}`;
  }).join("");
  return {
    label: study ? "About the sketch" : "About the symbolic sketch",
    note,
    alt: study ? `Stylized line study of ${place.name}` : `Symbolic sketch of a devotional lamp for ${place.name}`,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 390" width="620" height="390">
  <defs>
    <radialGradient id="wash"><stop stop-color="#fcf1d8"/><stop offset="1" stop-color="#efe0c4"/></radialGradient>
    <pattern id="paper" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 1h1m1 3h1" stroke="#986c4c" stroke-opacity=".16" stroke-width=".5"/></pattern>
  </defs>
  <rect width="620" height="390" fill="url(#wash)"/>
  <rect width="620" height="390" fill="url(#paper)"/>
  <circle cx="413" cy="139" r="66" fill="none" stroke="${accent}" stroke-opacity=".31"/>
  <g fill="none" stroke="${accent}" stroke-width="1.25" opacity=".55">${path(scenery[setting])}</g>
  <g stroke="#614d39" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${forms[form]}</g>
  <path d="${strokes}" fill="none" stroke="${accent}" stroke-width=".9" opacity=".48"/>
  <rect x="14" y="14" width="592" height="362" rx="2" fill="none" stroke="#956b48" stroke-opacity=".4"/>
</svg>`
  };
}

module.exports = sketch;
