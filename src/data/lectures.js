// One object per lecture.
// kind: "junctions" opens the side-view study screen.
// Append the next lecture here as the class moves on.
// A new picture needs a matching screen; notes the student types stay in the app.

export const lectures = [
  {
    id: "cell-junctions",
    kind: "junctions",
    subject: "Cellular biology",
    title: "Cell junctions",
    summary: "Five junctions on one side-view. Type, place, and reason stay together.",
    mnemonic:
      "Down the wall: seal, stick, weld. Anchor on the floor. Channels anywhere along the wall.",
    junctions: [
      {
        id: "tight",
        name: "Tight junction",
        hook: "seal",
        legend: "Tight · seal",
        color: "#c4543c",
        blurb:
          "A tight junction is a seal at the top of the side wall. Rows of claudin and occludin pull the two membranes together, so most substances cannot slip between the cells.",
        miss: "That’s the tight junction, the seal at the top of the side wall.",
        need: "The sheet must not leak between cells.",
        does: "A zipper of claudin and occludin at the top of the side wall seals that gap.",
        where: "The most apical spot on the lateral membrane.",
        ifWeak:
          "The barrier fails. Fluid leaks between cells, or a toxin opens the seal.",
        seenIn: [
          {
            id: "gi",
            label: "GI tract",
            how: "The seal keeps the lumen on its own side of the lining. In the stomach it helps hold acid in the lumen. Along the intestine it stops gut contents from slipping between the cells into the blood, while the cells themselves carry nutrients across.",
          },
          {
            id: "pct",
            label: "Proximal convoluted tubule",
            how: "This seal is deliberately leaky. Claudin-2 forms a pore that lets sodium and water slip back between the cells, following salt the cell has already pumped out. That paracellular route reclaims a large share of the filtrate.",
          },
          {
            id: "distal",
            label: "Distal nephron",
            how: "Farther along the nephron the seal tightens. Claudins such as claudin-4 and claudin-8 limit what leaks between the cells, so the salt gradient is not short-circuited and the urine can stay dilute or become concentrated.",
          },
          {
            id: "airway",
            label: "Respiratory tract",
            how: "Airway cells use the seal to separate the air side from the tissue underneath. It holds the thin fluid layer on the surface in place and limits what an inhaled particle or microbe can pass between the lining cells.",
          },
          {
            id: "bladder",
            label: "Urinary bladder",
            how: "Umbrella cells line the bladder. Their seal is very tight, so urine stays in the lumen and does not seep back into the bladder wall.",
          },
          {
            id: "bbb",
            label: "Blood–brain barrier",
            how: "Brain capillary cells, rather than the epithelium in the picture, pack this same seal until almost nothing slips between them. A substance has to be carried through the cell, which is why many drugs never reach the brain.",
          },
          {
            id: "skin",
            label: "Epidermis",
            how: "In the granular layer, claudin-1 seals the spaces between keratinocytes. Water then cannot evaporate out between the cells, so the skin can hold onto it.",
          },
        ],
        parts: [
          {
            id: "claudin",
            name: "Claudin",
            color: "#c4543c",
            text: "Claudins are the zipper teeth of the seal. Each one crosses the membrane and meets the neighbor’s claudin in the gap, and the type of claudin decides whether that spot is watertight or lets certain ions through.",
          },
          {
            id: "occludin",
            name: "Occludin",
            color: "#b86a2a",
            text: "Occludin sits in the same strand, beside the claudins. The strand can form without it, but it helps control the junction, and it is often the first protein to leave when the barrier is hurt.",
          },
          {
            id: "zo",
            name: "Zonula occludens",
            color: "#3e6a88",
            text: "Zonula occludens proteins, mainly ZO-1, make the plaque on the inside of the membrane. They hold the tails of claudin and occludin and tie that strand to the actin belt.",
          },
          {
            id: "actin",
            name: "Actin",
            color: "#6d7a3a",
            text: "Actin filaments run as a belt just under the apical edge. The tight junction hangs from that belt, so when the actin collapses the plaque lets go and the seal opens.",
          },
        ],
        toxin: {
          title: "Toxins that open the seal",
          paragraphs: [
            "Helicobacter pylori injects CagA into a stomach lining cell. CagA pulls ZO-1 off the junction and gathers junction proteins under the bacterium, so the seal between neighbors no longer holds. Acid from the lumen can then reach the tissue under the lining, and that injury is one part of how a gastric ulcer forms.",
            "Clostridioides difficile, still often called Clostridium difficile, releases toxins A and B onto colon cells. The toxins inactivate Rho proteins, the actin belt collapses, and occludin and ZO-1 leave the strand. Fluid leaks between the colon cells, which is part of the watery diarrhea.",
          ],
        },
      },
      {
        id: "adherens",
        name: "Adherens junction",
        hook: "stick",
        legend: "Adherens · stick",
        color: "#7d8640",
        blurb:
          "An adherens junction is the belt just under that seal. Cadherin links the actin inside one cell to the actin inside its neighbor, so the sheet can hold together and pull as one piece.",
        miss: "That’s the adherens belt, the stick just under the seal.",
        need: "The sheet has to hold, and still pull as one piece.",
        does: "A cadherin belt, tied into actin, sticks each cell to the next.",
        where: "On the lateral membrane, just below the tight junction, as a belt around the cell.",
        ifWeak: "Cells lose that stick-and-pull belt and can leave the sheet.",
        seenIn: [
          {
            id: "sheets",
            label: "Epithelial sheets",
            how: "E-cadherin runs as a belt just under the tight junction and ties into actin. When one cell tugs, the neighbors feel it, and the sheet moves as one piece.",
          },
          {
            id: "gi",
            label: "GI tract",
            how: "Stomach and intestinal lining cells wear an E-cadherin belt just under the tight junction. It keeps each cell stuck to the next, so the sheet can absorb and secrete without coming apart.",
          },
          {
            id: "airway",
            label: "Respiratory tract",
            how: "Airway lining cells use the same E-cadherin belt. It holds the sheet as one piece over the air side while air moves past it.",
          },
          {
            id: "urinary",
            label: "Urinary tract",
            how: "In the bladder, and along the rest of the urothelium, the adherens belt sits in the umbrella-cell layer with the tight seal. E-cadherin keeps those cells stuck to their neighbors while the wall stretches and empties.",
          },
          {
            id: "vessel",
            label: "Blood vessel",
            how: "Endothelial cells stick with VE-cadherin, not E-cadherin. The junction holds one endothelial cell to the next so plasma stays inside the vessel. Unlike the epithelial belt, these contacts are mixed along the cell edge rather than stacked under a seal.",
          },
          {
            id: "heart-belt",
            label: "Heart intercalated disc",
            how: "At the intercalated disc the fascia adherens is this same cadherin-actin belt, here made with N-cadherin. It passes the pull of each contraction from one heart muscle cell to the next.",
          },
        ],
        breaks: {
          title: "When the stick fails",
          paragraphs: [
            "E-cadherin is the stick of this belt. Its outer part binds the E-cadherin of the next cell, and only when calcium is present. Its inner tail holds β-catenin, then α-catenin, and that chain ties the contact to the actin belt.",
            "In many carcinomas the gene for E-cadherin, CDH1, is mutated or switched off. That loss is typical of diffuse gastric cancer and of invasive lobular carcinoma of the breast, including the inherited syndrome in which one faulty copy is already in the family and the tumor cell loses the second. Without E-cadherin the belt cannot form, so the cells no longer stick and slip out of the sheet one by one. Leaving the sheet is one step of metastasis: a cell that has let go can invade and later seed a distant site. Under the microscope these tumors look loosely held, often as single files of cells, and in the stomach the loss also muddles which way a dividing cell points, so a daughter cell can leave the plane of the lining.",
            "The same kind of junction fails elsewhere for a different reason. Endothelium uses VE-cadherin, not E-cadherin. In sepsis, lung endothelium can lose VE-cadherin, gaps open between the cells, and plasma leaks into the tissue, which is one part of edema. In inflamed gut vessels, the same break lets fluid leave the blood.",
          ],
        },
      },
      {
        id: "desmosome",
        name: "Desmosome",
        hook: "weld",
        legend: "Desmosome · weld",
        color: "#c4963a",
        blurb:
          "A desmosome is a spot weld on the side wall. Desmoglein ties the keratin of one cell to the keratin of the next, so the tissue can be pulled without the cells ripping apart.",
        miss: "That’s a desmosome, a weld between neighboring cells.",
        need: "Tissue that gets rubbed or pulled must not rip cell from cell.",
        does: "Spot welds. Desmoglein ties the keratin of one cell to the keratin of the next.",
        where: "Spots on the lateral membrane, below the adherens belt.",
        ifWeak: "Neighboring cells pull apart. In skin, the blister is between cells.",
        seenIn: [
          {
            id: "skin-weld",
            label: "Skin",
            how: "Desmoglein welds the keratin of one keratinocyte to the keratin of its neighbor. In pemphigus, antibodies hit those welds and the cells rip apart inside the epidermis.",
          },
          {
            id: "heart-weld",
            label: "Heart intercalated disc",
            how: "Heart muscle uses the same spot welds in the intercalated disc, tied to desmin. They keep the cells from tearing apart at the peak of each beat.",
          },
        ],
        breaks: {
          title: "When the weld fails",
          paragraphs: [
            "When the weld fails, neighboring cells rip apart, rather than the whole sheet lifting off its floor. In pemphigus, antibodies against desmoglein split the epidermis between cells, so the blister is inside the skin.",
            "Heart muscle uses the same welds in the intercalated disc. Arrhythmogenic cardiomyopathy is mostly a failure of those desmosomal proteins: the muscle is replaced by fat and scar, and the electrical beat becomes unstable.",
          ],
        },
      },
      {
        id: "gap",
        name: "Gap junction",
        hook: "channel",
        legend: "Gap · channel",
        color: "#6d5cae",
        blurb:
          "A gap junction is a channel through the side wall. Connexins of two cells dock end to end, and ions and small signals pass straight from one cytosol into the other.",
        miss: "That’s a gap junction, a channel along the side wall.",
        need: "Neighbors must share ions and small signals right now.",
        does: "Six connexins form one half-channel, and two halves dock to join the cytosol of neighboring cells. Ions cross, so an electrical signal can pass. Small molecules cross too, including IP3, cAMP, and small metabolites, so the neighbors share a signal and a little of their chemistry.",
        apoptosis:
          "An open channel can carry a death message from a dying cell into its neighbor. The messenger is IP3, inositol trisphosphate, which crosses far more easily than calcium. In the next cell, IP3 opens a channel on the endoplasmic reticulum, calcium leaves that store, and mitochondria can take up so much that apoptosis starts. The neighbor usually needs a second stress as well, so IP3 by itself is not always enough. This spread is bystander death. A closed channel stops the message.",
        where:
          "Anywhere along the side wall. Channels, not a fourth band under the desmosome.",
        ifWeak:
          "The shared signal stops. In the heart, the beat jumps poorly from cell to cell.",
        seenIn: [
          {
            id: "heart-channel",
            label: "Heart intercalated disc",
            how: "Connexin 43 channels in the intercalated disc connect the cytosol of neighboring muscle cells. The electrical beat crosses through them, so the cells fire as one sheet.",
          },
          {
            id: "smooth",
            label: "Smooth muscle",
            how: "The same channels let ions pass between smooth muscle cells in the gut and the uterus. A signal that starts in one cell can spread through the group.",
          },
        ],
        breaks: {
          title: "When the channel fails",
          paragraphs: [
            "When the channel closes, ions and small signals stop passing from one cytosol into the next. In the heart, connexin 43 at the intercalated disc carries the electrical beat, so lost or closed channels make the beat cross poorly and the rhythm can break up.",
            "Gut and uterine smooth muscle use the same channels to spread a contraction, and a failed channel leaves that squeeze local. Mutations in other connexins also cause congenital deafness and some cataracts, because those tissues depend on this kind of channel.",
          ],
        },
      },
      {
        id: "hemi",
        name: "Hemidesmosome",
        hook: "anchor",
        legend: "Hemi · anchor",
        color: "#2f7d55",
        blurb:
          "A hemidesmosome is the anchor on the basal surface. Integrin pins the cell’s keratin to the basal lamina, so the sheet stays attached to the layer it sits on.",
        miss: "That’s a hemidesmosome, the anchor into the basement membrane.",
        need: "The sheet must stay anchored to the layer it sits on.",
        does: "Integrin pins the cell’s keratin down into the basement membrane.",
        where: "The basal surface, against the basement membrane.",
        ifWeak: "The epidermis lifts off the tissue underneath.",
        seenIn: [
          {
            id: "skin-anchor",
            label: "Skin",
            how: "Integrin and collagen XVII pin the keratin of the basal cell down into the basement membrane. In bullous pemphigoid, antibodies hit that anchor and the epidermis lifts off in a sheet.",
          },
          {
            id: "basal",
            label: "Epithelia on a basal lamina",
            how: "Any epithelium that sits on a basal lamina uses this same anchor to stay attached to the layer underneath it.",
          },
        ],
        breaks: {
          title: "When the anchor fails",
          paragraphs: [
            "When the anchor fails, the sheet lifts off the layer it sits on, instead of the cells ripping from each other. In bullous pemphigoid, antibodies against hemidesmosome proteins split the epidermis from the basement membrane, so the blister runs along the floor.",
            "Junctional epidermolysis bullosa is the inherited form of that same split, when the integrin of the hemidesmosome, or the laminin it grips, is faulty. Little friction is enough to lift the skin.",
          ],
        },
      },
    ],
    layers: [
      {
        id: "basal",
        name: "Basal lamina",
        blurb:
          "The basal lamina is the thin sheet the cells sit on, and the cells themselves lay it down. Laminin and type IV collagen form that mesh, and hemidesmosomes grip it so the epithelium stays attached.",
        breaks: {
          title: "When the basal lamina fails",
          paragraphs: [
            "The cells lay this sheet down, and the hemidesmosomes grip its laminin. If that laminin is missing or faulty, as in junctional epidermolysis bullosa, the epidermis has a weak floor and lifts off.",
          ],
        },
      },
      {
        id: "reticular",
        name: "Reticular lamina",
        blurb:
          "The reticular lamina is the fibrous layer under the basal lamina, made by the connective tissue beneath. Type III collagen forms the fibers, and type VII collagen anchors them up into the sheet above.",
        breaks: {
          title: "When the reticular lamina fails",
          paragraphs: [
            "Type VII collagen anchors this fibrous layer up into the basal lamina. If those anchoring fibrils fail, as in dystrophic epidermolysis bullosa, the split is just under the basal lamina and ordinary friction shears the skin off.",
          ],
        },
      },
    ],
    cues: [
      {
        id: "leak",
        junctionId: "tight",
        cue: "Water is slipping between the gut cells, instead of staying on the lumen side.",
        nudge: "Look for the seal at the very top of the side wall.",
        after:
          "Tight junction. The seal is the most apical spot on the side wall. When it loosens, fluid takes the path between cells. The same seal lets kidney tubules hold a gradient, and lets the blood–brain barrier shut the bloodstream out.",
      },
      {
        id: "leave-sheet",
        junctionId: "adherens",
        cue: "These cells used to pull as one sheet. They lost the belt that held them in line, and some have left.",
        nudge: "Look for the belt just under the seal, the one tied into actin.",
        after:
          "Adherens junction. Cadherin sticks neighbor to neighbor and ties into the actin belt just under the tight junction. Losing E-cadherin is one way a carcinoma cell lets go of the sheet.",
      },
      {
        id: "blister-apart",
        junctionId: "desmosome",
        cue: "Skin blisters because neighboring cells pull apart.",
        nudge: "Look for the spot weld between the two cells, on the side wall.",
        after:
          "Desmosome. Spot welds tie the keratin of one cell to the keratin of the next. In pemphigus, antibodies hit those welds, and the split is between neighboring cells.",
      },
      {
        id: "heartbeat",
        junctionId: "gap",
        cue: "The heartbeat is stalling between muscle cells instead of passing straight through.",
        nudge: "Look for the channels along the side wall, not a band in the stack.",
        after:
          "Gap junction. Connexin channels connect one cytosol to the next anywhere along the side wall. In heart muscle they gather at the intercalated disc and carry the electrical beat.",
      },
      {
        id: "lifts-off",
        junctionId: "hemi",
        cue: "The skin lifts off in one sheet, separating from the layer underneath.",
        nudge: "Look at the floor, where the cells meet the basement membrane.",
        after:
          "Hemidesmosome. This anchor pins the cell down to the basement membrane. In bullous pemphigoid, antibodies hit that anchor, and the blister forms along the bottom.",
      },
    ],
  },
];

export function getLecture(id) {
  return lectures.find((lecture) => lecture.id === id) ?? null;
}
