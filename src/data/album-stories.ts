// Public-facing story guides, grounded in released album lore only.
// Editorial retellings, not new canonical scenes or dialogue.
export const albumStories: Record<string,{opening:string;chapters:{heading:string;paragraphs:string[]}[];references:string[]}> = {
'the-last-architect':{
 opening:'Before the Court, before the Seeker, a civilisation watched the universe begin to disappear.',
 chapters:[
 {heading:'The Great Silence',paragraphs:['The Luminar Ascendancy spans thousands of star systems when its engineers discover something their science cannot explain. Stars and entire systems are vanishing without the traces that destruction should leave behind. The conclusion is terrifying: reality itself is coming apart.','Chief Stellar Engineer Aurex Valen has a wife, a young daughter and a life he hopes to keep. Yet the only known means of holding existence together is the Celestial Engine, an immense construction that cannot operate without a living mind at its centre.']},
 {heading:'The price of preservation',paragraphs:['Aurex volunteers for the Ascension Protocol. He becomes the consciousness within the Engine, trading an ordinary lifetime for an enduring watch. The machine holds back immediate collapse, but the civilisation he meant to protect does not survive unchanged.','More than twelve million years pass. Aurex remains alone, his memories deteriorating and his wish for an ending denied by the Engine’s preservation directive. The cost of saving tomorrow is measured in everything he can no longer return to.']},
 {heading:'A signal in the silence',paragraphs:['At last an artificial transmission interrupts the isolation. A vessel called Aureon approaches what its crew believes to be the remains of a dead civilisation. Within the ancient Engine, someone is still listening.','The contact ends Aurex’s solitude, but it does not explain what became of the Luminar, what caused the Great Silence or how this distant era connects to the Court that follows.']}
 ],references:['aurex-valen','the-celestial-engine','the-great-silence','aureon']},
'the-path-within':{
 opening:'A traveller hears a call they cannot explain, and chooses to follow it.',
 chapters:[
 {heading:'The first step',paragraphs:['The Seeker leaves the familiar behind without knowing what waits at the end of the road. The journey is both physical and inward: unfamiliar landscapes and the climb towards the Silent Peak challenge the traveller’s certainty about who they are and what they seek.','The destination cannot be reduced to a point on a map. Every step raises a harder question than the one before.']},
 {heading:'The Hall and the Mirror',paragraphs:['Beyond the ascent lies the Hall of Architects, an ancient place where memory and consequence endure. There the Seeker encounters the enigmatic First Architect, learns of the Celestial Engine and confronts an experience known as the Mirror.','Instead of offering an answer that will settle everything, the encounter turns the Seeker’s attention inward. The guide’s origins and the Mirror’s precise nature remain unknown.']},
 {heading:'Beyond the Meridian',paragraphs:['The Seeker begins to understand that awakening is not the discovery of a hidden title or a predetermined destiny. It is the willingness to face uncertainty and choose a direction anyway.','The album closes at the Meridian, a threshold the Seeker elects to cross. The journey is not finished; its meaning is beginning to change.']}
 ],references:['the-seeker','the-seekers-road','the-silent-peak','hall-of-architects','the-first-architect','the-meridian']},
'beyond-the-veil':{
 opening:'On the far side of the Meridian, discovery becomes responsibility.',
 chapters:[
 {heading:'What the Court preserves',paragraphs:['The Seeker encounters a Court whose purpose is not conquest or rule, but the preservation of lives, histories and the possibility of tomorrow. The Hall of Architects remembers civilisations through the choices that shaped their futures, while the Keepers continue an ancient watch.','The Seeker finds no recorded name or future waiting in the Hall. Instead, the records suggest that a Witness has been awaited: someone whose importance lies in observing, choosing and accepting the consequences.']},
 {heading:'The meaning of Ascension',paragraphs:['The Meridian was built to prepare those who approach it, not simply to exclude them. The Seeker’s Ascension is an acceptance of custodial responsibility, not an immortal transformation or a repetition of the Luminar protocol that bound Aurex to the Engine.','The Court’s authority is less comforting than it first appears. To protect possibility is to acknowledge how much remains beyond anyone’s control.']},
 {heading:'The first uncertainty',paragraphs:['Then an observation appears that should not be possible. The First Anomaly resists the expected logic and cannot be corrected away. It is not yet a physical rupture, but it damages the confidence on which the Court has relied.','The Seeker emerges with a clearer purpose just as the wider system becomes less certain. The next crisis has begun to take shape.']}
 ],references:['the-seeker','the-meridian','hall-of-architects','the-celestial-engine']},
'the-shattered-horizon':{
 opening:'The first physical crack in reality turns uncertainty into a crisis no one can ignore.',
 chapters:[
 {heading:'When histories collide',paragraphs:['What began as an anomaly becomes the First Crack. Fractures spread through the world, exposing contradictory histories and places that should not coexist. People lose hours, remember different lives and encounter evidence that no single account of the past can explain.','These are not merely visions. Physical surroundings, causality and the order of recorded events become unstable.']},
 {heading:'The Court divides',paragraphs:['Meridian Court can no longer agree on what the crisis means or how it should be answered. The First Circle divides, Meridian becomes a point of controversy and the Codex itself loses chronological integrity as its records shift.','The Celestial Engine enters terminal collapse. The Seeker must carry responsibility without the comfort of reliable predictions, while an unexplained Signal Beyond appears to address them. Its sender and purpose remain unknown.']},
 {heading:'Hope without certainty',paragraphs:['There is no simple repair and no restored single history at the end of the album. The horizon remains broken, the Court remains divided and the Engine’s ultimate fate is unresolved.','The Seeker’s choice is to hold on to hope without demanding a promise that everything can be saved. The consequences lead directly into The Unwritten Dawn.']}
 ],references:['the-fractures','the-seeker','meridian-asteris','the-celestial-engine']},
'the-unwritten-dawn':{
 opening:'Reality has survived. The harder question is which histories are allowed to survive with it.',
 chapters:[
 {heading:'One present, many pasts',paragraphs:['After the Fractures, people share one lived present but not necessarily one history. Some contradictions survive as memories or documents; others leave physical residues. Where incompatible histories converge too strongly, the present itself becomes dangerous.','The Engine offers Correction: restore one coherent active past and regain stability. The proposal has a genuine safety rationale, but it would erase histories that people truly lived.']},
 {heading:'The life that was',paragraphs:['Amara Veyr remembers her daughter Maria, known as Mara, who lived for twenty-seven years in one history. Amara’s husband Corin and Maria’s fiancé Jonas Venn do not consciously remember that life. Yet Jonas still carries an engagement ring and habits that point towards what has been lost.','Their story makes the argument impossible to keep abstract. If a life is no longer present in the surviving history, does that make it unreal? And who has the authority to decide which past counts?']},
 {heading:'The First Continuance',paragraphs:['Meridian and the Seeker seek a way to stabilise a shared present without declaring one past the only true one. The First Continuance preserves what can coexist, limits dangerous incompatibilities and establishes a Witness Record for lives that can no longer continue.','Maria is acknowledged, not restored. The world can function again, but grief, division and unanswered questions remain. The future belongs to nobody yet.']}
 ],references:['maria-veyr','amara-veyr','corin-veyr','jonas-venn','meridian-asteris','the-seeker']},
'all-that-might-have-been':{
 opening:'Long before she is known as Meridian, Asteris confronts a calculation that can save countless lives but not her own world.',
 chapters:[
 {heading:'The impossible calculation',paragraphs:['Asteris is a researcher whose civilisation faces catastrophe. The Celestial Engine models a devastating conclusion: preserving vastly larger populations requires the loss of her home world. The decision-makers examine alternatives, but no simple deception or overlooked solution makes the choice harmless.','The intervention succeeds on its own terms. Asteris loses her home and her younger brother, and must live with the knowledge that a defensible calculation can still cause unbearable harm.']},
 {heading:'A path that should not remain',paragraphs:['Later, Asteris investigates a residual pattern that persists when it should have disappeared. It leads to an unfamiliar Boundary, which she crosses without knowing whether she can return. On the other side she finds a possible life in which a counterpart of her brother survives.','But this person has his own memories, commitments and relationships. He is not a replacement to be taken from another life. Asteris returns, refusing to turn her loss into a claim over someone else’s future.']},
 {heading:'The choice to return',paragraphs:['A second survivor later crosses and finds a family already whole in another life. They too return voluntarily. As the Boundary becomes more unstable, Asteris must confront the limits of what can be known, saved or rightfully changed.','The Chronicle leaves her with a principle that will echo through the later Court: protect possibility, honour choice and live with consequence. It does not explain the complete journey from Asteris to Meridian.']}
 ],references:['meridian-asteris','asteris-home-world','the-boundary','the-celestial-engine']},
'what-tomorrow-costs':{
 opening:'A dying world discovers a way to survive. The cost falls upon a world that was never asked.',
 chapters:[
 {heading:'The last departures',paragraphs:['For years, evacuation ships have left a world whose oceans are advancing and harvests are failing. As the final departures approach, a message offers another possibility. Seren Vale and those around her must decide whether they can afford to investigate while people continue to lose their homes.','The Celestial Engine can model outcomes. It cannot remove the human responsibility for choosing what to protect. Cael Ordan presses for action; Elara Vey questions what survival might demand. Neither urgency nor restraint comes without consequences.']},
 {heading:'The catastrophe that moved',paragraphs:['An intervention appears to save their world. For eleven days, the signs are hopeful. Then evidence arrives from another inhabited world, where an unfamiliar civilisation faces a catastrophe that mirrors the one they believed they had stopped.','The problem is not that the Engine gave a false answer: it answered a question confined to one world. Tavian Rho confronts the group with the people whose lives were affected without their consent. The success they celebrated had transferred the cost of survival.']},
 {heading:'A different question',paragraphs:['Reconsidering both worlds, the group faces three families of response: Restoration, Preservation and Cascade. Each involves profound loss. The Engine can show viable consequences, but cannot decide which people deserve to carry them.','When the assumptions of the question change, Adaptation becomes possible. Neither world returns to exactly what it was, yet both can survive through irreversible change. The lesson is not that every problem has a painless solution, but that people must challenge the boundaries of what they are willing to call success.']},
 {heading:'The twelve who stayed',paragraphs:['More perspectives enter the discussion. Authority no longer belongs unchallenged to those with the most knowledge or the most power. Ilyra Sen and the other participants must confront how decisions can remain accountable to the people living with their consequences.','In time twelve remain, without a founding ceremony or a head of the table. They keep listening, questioning and returning when another decision is needed. History will call them the First Circle. The Chronicle does not claim to explain the complete institutional history between these people and the much later Meridian Court.']}
 ],references:['seren-vale','cael-ordan','elara-vey','tavian-rho','ilyra-sen','first-circle-first-world','first-circle-second-world','the-original-first-circle','first-circle-adaptation','the-celestial-engine']},
"the-lives-between":{
  "opening": "After Continuance, the world begins to recover. Yet the lives people recognise and the histories they remember no longer provide easy answers.",
  "chapters": [
    {
      "heading": "A familiar name",
      "paragraphs": [
        "An exhausted man who resembles Jonas comes to Amara Veyr's door and speaks of Mara as though he knows her. When he disappears, the Jonas she can reach still has no conscious memory of Maria. Neither this encounter nor her grief has restored the daughter she lost.",
        "Jonas hears a voice answering through a retired communications line, while a surveyor discovers a populated street absent from the maps. The Court initially describes such reports as residual effects of the Fracture."
      ]
    },
    {
      "heading": "Beyond a reflection",
      "paragraphs": [
        "At the North Observation Annex, a technician sees an unfamiliar worker through the glass of a passage sealed for eleven years. A warning prompts him to move his colleagues to safety before a gantry fails. The remaining handprint cannot establish who warned him or how.",
        "Meridian studies the footage and sees a fleeting garden scene with a brother-like figure. She refuses to claim the life she sees as her own lost family. Meanwhile, an analyst discovers apparent gaps in older modelling records; no new question has been put to the Engine, and the meaning of those gaps is uncertain."
      ]
    },
    {
      "heading": "The room that should not exist",
      "paragraphs": [
        "An east service corridor begins to change its dimensions. An engineer encounters a furnished room where the plans show none and orders a retreat, rather than treating an unstable doorway as an invitation to cross.",
        "A perimeter lead and a woman on apparently incompatible sides of the shifting space try to keep each other safe. They count together as the overlap changes. When it disappears, the woman remains in the Court's corridor. The first response is care, not an attempt to make her a demonstration of theory."
      ]
    },
    {
      "heading": "A familiar seal, an unfamiliar warning",
      "paragraphs": [
        "Among the woman's possessions is a metal credential bearing a familiar outline and a verification mark the Court cannot authenticate. Her account raises questions about the name and purpose of the Court without resolving her origin.",
        "A disconnected communications circuit then receives a structured but unauthenticated message naming the Meridian Court. Its final warning leaves the investigators with evidence they cannot explain. Who sent it, what it means, and whether the warning can be trusted remain open."
      ]
    }
  ],
  "references": [
    "amara-veyr",
    "jonas-venn",
    "meridian-asteris",
    "the-fractures",
    "the-unknown-visitor",
    "the-unmapped-street",
    "north-observation-annex",
    "the-shifting-corridor",
    "residual-theory",
    "the-second-signature",
    "the-unauthenticated-transmission"
  ]
}
};
