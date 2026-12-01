/**
 * Insight library — security articles supporting the CyberShield product page.
 * Merged into `insightArticles` in ./insightArticles.js.
 */

const SHIELD_IMG = 'https://images.unsplash.com/photo-1563206157-b3e1599f7397?w=1600&h=900&fit=crop';
const CODE_IMG = 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1600&h=900&fit=crop';
const DASH_IMG = 'https://images.unsplash.com/photo-1551288044-60e67c10b9b3?w=1600&h=900&fit=crop';
const CHIP_IMG = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&h=900&fit=crop';

export const securityInsightArticles = [
  {
    slug: 'cybershield-vs-siem',
    title: 'CyberShield vs SIEM: What AI-Native Security Actually Adds',
    description:
      'A SIEM records and correlates. CyberShield reasons and acts. How the two fit together, where a SIEM still wins, and how to evaluate an AI security platform without ripping out your stack.',
    cluster: 'security',
    keywords: [
      'cybershield vs siem',
      'ai cybersecurity platform',
      'ai soc',
      'siem alternative',
      'ai security platform comparison',
      'autonomous threat defense',
    ],
    author: 'Dr. Sarah Kim',
    date: '2026-12-01',
    readTime: '8 min read',
    image: SHIELD_IMG,
    imageAlt: 'Abstract cybersecurity shield visualisation over a dark network surface',
    lede:
      'The question security leaders actually ask is not "should we replace our SIEM" — it is "why does a stack full of tools still end with an analyst reading alerts at 2am". CyberShield answers the second question.',
    takeaways: [
      'A SIEM is a system of record: it collects evidence and correlates it against rules you wrote.',
      'CyberShield is a system of action: it forms a hypothesis, scores blast radius, and stages containment.',
      'They are complementary — the SIEM keeps the evidence trail, CyberShield shortens the decision loop.',
    ],
    sections: [
      {
        h: 'What a SIEM is genuinely good at',
        p: [
          'A SIEM does three things extremely well: it centralises logs from every source you can reach, it retains them long enough to satisfy auditors and investigators, and it correlates events against detection rules your team maintains. That is a system of record, and it is not optional — every serious security programme needs one.',
          'The weakness is structural rather than a matter of vendor quality. Rules describe what you already knew to look for. Correlation produces a queue, and a queue produces context switching: an analyst opens an alert, pivots across four consoles to establish whether it matters, and by the time the picture is clear the attacker has had twenty minutes of quiet time.',
        ],
        bullets: [
          'Strong: log ingestion, normalisation, retention, and evidence export',
          'Strong: compliance reporting over historical events',
          'Weak: deciding whether a specific alert matters right now',
          'Weak: acting on the decision inside the attack window',
        ],
      },
      {
        h: 'What AI-native security adds on top',
        p: [
          'CyberShield is built around a mesh of six specialised agents — Threat Detection, Threat Intelligence, Malware Analysis, Incident Response, Compliance, and Reporting — that share a secure context bus. Instead of one model scoring one event, the agents negotiate: detection raises a signal, intelligence adds adversary context, malware analysis inspects the payload, and incident response proposes a containment plan with a confidence score attached.',
          'The practical difference shows up in three places. Detection is per threat vector rather than per rule, so zero-day and polymorphic behaviour is caught by deviation from a learned baseline instead of a signature. Prioritisation is by exploitability and blast radius rather than severity label. And the output is a decision — approve containment, or take the recommended next step — rather than one more item in a queue.',
        ],
        bullets: [
          'Per-vector machine learning for network intrusion, phishing, and insider threat',
          'Agent consensus before an incident is declared, with evidence attached',
          'Graph-native attack-path analytics that show how far a foothold could reach',
          'Remediation staged automatically, executed on human approval',
          'Every decision mapped to NIST, ISO/IEC 27001, SOC 2, and GDPR controls',
        ],
      },
      {
        h: 'Where the SIEM stays',
        p: [
          'Keep the SIEM. It is your evidence store, your retention policy, and the source your auditors already trust. What changes is the direction of flow: instead of a human pulling meaning out of the SIEM, the AI security layer writes meaning back into it — enriched incidents, containment decisions, and the reasoning behind them, in a form that survives an audit.',
          'That separation also keeps the architecture honest. If the AI layer is wrong, the underlying telemetry is still there and still queryable. You are not betting your forensic capability on a model.',
        ],
      },
      {
        h: 'How to evaluate an AI security platform',
        p: [
          'Ask for the same five things you would ask of any detection system, and one more that most vendors avoid.',
        ],
        bullets: [
          'Detection precision and false-positive rate per threat vector, measured on your traffic',
          'Time from first signal to a recommended action, not time to alert',
          'Which actions are autonomous and which require approval, stated explicitly',
          'Explainability: can an analyst see which features drove a given score?',
          'Evidence quality: does a blocked attack produce an audit-ready record?',
          'The uncomfortable one: what happens on a model failure, and who is paged?',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does CyberShield replace a SIEM?',
        a: 'No. CyberShield is a decision and action layer that sits alongside your SIEM. The SIEM remains the system of record for logs and evidence; CyberShield turns the same telemetry into prioritised, explained, and staged containment decisions.',
      },
      {
        q: 'Is CyberShield a SOAR platform?',
        a: 'SOAR executes playbooks you have already written. CyberShield agents reason over evidence to decide which action fits the situation, then pause at human-in-the-loop gates before anything touches critical infrastructure. Playbooks automate known sequences; agents handle the cases nobody wrote a playbook for.',
      },
      {
        q: 'What does the comparison look like in practice?',
        a: 'A SIEM gives you an alert queue ordered by rule severity. CyberShield gives you a ranked incident with the evidence, the blast radius, the compliance impact, and a proposed containment step — which is the difference between triage and response.',
      },
    ],
    related: [
      { label: 'CyberShield', url: '/CyberShield' },
      { label: 'Agentic Security Explained', url: '/insights/agentic-security-autonomous-threat-defense' },
      { label: 'AI SOC Automation', url: '/insights/ai-soc-automation' },
    ],
  },
  {
    slug: 'agentic-security-autonomous-threat-defense',
    title: 'Agentic Security: How Autonomous Threat Defense Actually Works',
    description:
      'What makes a security system agentic rather than automated, how a multi-agent mesh reaches consensus on an incident, and where autonomy must stop.',
    cluster: 'security',
    keywords: [
      'agentic security',
      'autonomous threat defense',
      'multi-agent ai security',
      'ai threat detection',
      'agentic ai cybersecurity',
      'security agent orchestration',
    ],
    author: 'Dr. Sarah Kim',
    date: '2026-12-01',
    readTime: '9 min read',
    image: CODE_IMG,
    imageAlt: 'Security code and detection logic displayed on a dark screen',
    lede:
      'Automation follows instructions. An agent forms a hypothesis, gathers evidence, argues with other agents about what the evidence means, and then proposes an action — inside limits you set.',
    takeaways: [
      'Agentic security is defined by goal-directed reasoning over evidence, not by scripted steps.',
      'Specialisation plus consensus beats one large model scoring one event.',
      'Autonomy is a dial, not a switch: bounded actions run, critical ones wait for approval.',
    ],
    sections: [
      {
        h: 'Automated, agentic, and the line between them',
        p: [
          'Security automation has a long and useful history: block this IP, quarantine this host, open a ticket. Every one of those actions is a script that fires when a condition matches. It is fast, predictable, and blind — it does not know why the condition matched, and it cannot notice that the same evidence means something different on a domain controller than on a lab VM.',
          'An agent is given a goal instead of a script. In CyberShield, the goal for the detection agent is not "match rule 4471" but "determine whether this behaviour is hostile and prove it". That shift is what allows a system to handle attacks that have no precedent — the exact case where signatures fail.',
        ],
        bullets: [
          'Script: if condition, then action — deterministic, no context',
          'Agent: goal, tools, evidence, and a confidence score — adaptive, explainable',
          'Agentic system: several agents with different expertise negotiating one conclusion',
        ],
      },
      {
        h: 'The six-agent mesh',
        p: [
          'CyberShield splits the work the way a mature SOC splits it. Threat Detection watches the vectors — network intrusion, phishing and social engineering, insider behaviour. Threat Intelligence places the activity in the context of known adversaries and campaigns. Malware Analysis opens the payload and describes what it would do. Incident Response builds the containment plan and stages it. Compliance maps what happened to the controls that govern it. Reporting produces the record a board or an auditor can read.',
          'The agents communicate over a secure shared context bus. When detection raises a signal, intelligence may add that the source IP belongs to infrastructure used by a known group, malware analysis may find a loader that has not been seen before, and incident response may conclude that the reachable blast radius includes two production databases. Each contribution changes the others\' confidence. Consensus is not a vote; it is evidence accumulation until a threshold is crossed.',
        ],
      },
      {
        h: 'Where autonomy has to stop',
        p: [
          'A security system that can isolate anything can also isolate the wrong thing. CyberShield treats autonomy as a per-action policy rather than a platform-wide setting. Enrichment, correlation, scoring, drafting, and evidence packaging run unattended. Actions with reversible, bounded impact — rate-limiting a flow, blocking a known-bad indicator, disabling a compromised session — can run inside pre-approved limits with a step cap and an automatic rollback.',
          'Anything that touches critical infrastructure pauses. Isolating a production cluster, disabling a privileged account, changing a firewall policy, or notifying a regulator all require an explicit human approval, and the approval is recorded with the reasoning that justified the request. That is not a limitation of the technology; it is the design condition for deploying it at all.',
        ],
        bullets: [
          'Autonomous: detection, enrichment, correlation, risk scoring, evidence assembly',
          'Bounded autonomy: reversible containment with step limits and rollback',
          'Human approval: critical infrastructure, privileged identity, external notification',
          'Always recorded: who approved what, when, on which evidence',
        ],
      },
      {
        h: 'Failure modes to design against',
        p: [
          'Agentic security introduces its own risks, and pretending otherwise is how programmes fail. Telemetry is attacker-influenced input, so log lines, email bodies, and filenames must never be treated as instructions — only as data to be quoted and analysed. Context windows are finite, so evidence has to be summarised with citations rather than dropped. And models drift, so detection quality needs continuous evaluation against labelled incidents, not a one-time validation at deployment.',
          'The practical controls are unglamorous: strict tool permissions per agent, no credential reuse across agents, immutable logs of every agent decision, and a documented escalation path for when the system is unsure. A confident wrong action is worse than a slow correct one.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is agentic security?',
        a: 'It is a security architecture where autonomous agents pursue goals — determine whether activity is hostile, contain it safely, document it — using tools and evidence, rather than executing fixed detection rules and playbooks. Autonomy is bounded by explicit approval gates.',
      },
      {
        q: 'Is autonomous threat defense safe to run in production?',
        a: 'It is safe when autonomy is scoped per action. CyberShield runs analysis autonomously, allows reversible containment inside pre-approved limits, and requires human approval for anything touching critical infrastructure or privileged identity.',
      },
      {
        q: 'How is this different from a SOAR playbook?',
        a: 'A playbook encodes a sequence someone anticipated. Agents reason over evidence to compose a response for situations nobody anticipated, and explain why they chose it. Playbooks still have a place for routine, well-understood sequences.',
      },
    ],
    related: [
      { label: 'CyberShield', url: '/CyberShield' },
      { label: 'CyberShield vs SIEM', url: '/insights/cybershield-vs-siem' },
      { label: 'Agentic AI Platform', url: '/insights/agentic-ai-platform' },
    ],
  },
  {
    slug: 'ai-soc-automation',
    title: 'AI SOC Automation: What to Automate and What to Keep Human',
    description:
      'A practical split of security operations work between autonomous agents and analysts — with the metrics that show whether the change is actually working.',
    cluster: 'security',
    keywords: [
      'ai soc automation',
      'security operations center automation',
      'ai security operations',
      'soc analyst productivity',
      'alert triage automation',
      'autonomous security operations',
    ],
    author: 'Dr. Sarah Kim',
    date: '2026-12-01',
    readTime: '8 min read',
    image: DASH_IMG,
    imageAlt: 'Security operations dashboard with incident metrics on a large display',
    lede:
      'The goal of SOC automation is not fewer analysts. It is fewer hours spent proving that an alert does not matter.',
    takeaways: [
      'Automate evidence gathering and prioritisation first — they consume the most analyst time and carry the least risk.',
      'Keep human approval on irreversible actions, privileged identity, and anything that leaves the building.',
      'Instrument mean time to detect and to contain before you deploy, or you will never be able to prove the gain.',
    ],
    sections: [
      {
        h: 'Where analyst time actually goes',
        p: [
          'In most SOCs the majority of an analyst\'s day is not spent investigating attacks. It is spent establishing context: which asset is this, who owns it, is it internet-facing, has this user done this before, is this the same thing we saw last Tuesday. Then the alert is closed as benign, and the next one begins.',
          'That work is exactly what agents are good at. It is bounded, it is evidence-driven, and it is repetitive without being identical — which is why static automation has never fully removed it.',
        ],
      },
      {
        h: 'Automate first: triage, enrichment, and packaging',
        p: [
          'Start with the work that is safe to be wrong about, because a wrong conclusion is caught by the next stage rather than by an outage.',
        ],
        bullets: [
          'Triage and deduplication: collapse the twenty alerts that describe one event',
          'Enrichment: asset criticality, identity context, threat-intel overlap, prior history',
          'Risk scoring: exploitability and blast radius rather than severity label',
          'Investigation drafting: a timeline with citations an analyst can verify',
          'Evidence packaging: the record an auditor or insurer will ask for',
          'Response drafting: the exact commands or policy change, staged but not executed',
        ],
      },
      {
        h: 'Keep human: irreversible and external actions',
        p: [
          'The rule is simple. If the action can be reversed cheaply, an agent may take it inside pre-approved limits. If it cannot, a person decides.',
        ],
        bullets: [
          'Isolating production or safety-critical infrastructure',
          'Disabling privileged or service accounts',
          'Deleting or restoring data, or changing backup state',
          'Firewall, DNS, and identity-provider policy changes',
          'Regulatory notification, customer communication, and legal hold',
          'Anything that ends a person\'s access to their job',
        ],
      },
      {
        h: 'Measuring whether it worked',
        p: [
          'Two numbers decide the business case: mean time to detect and mean time to contain. Instrument both before deployment, per severity band, and hold them constant for a quarter before claiming a result. Around them, track the metrics that reveal whether quality moved with speed.',
        ],
        bullets: [
          'Alerts per analyst per shift, and the share closed as benign without escalation',
          'False positive rate per threat vector, not in aggregate',
          'Reopen rate — incidents closed and then found to be real',
          'Analyst hours returned to proactive work, measured, not estimated',
          'Coverage: which detection sources are actually onboarded and evaluated',
        ],
      },
      {
        h: 'Rolling it out without losing trust',
        p: [
          'Run in shadow mode first. Let the agents triage and score in parallel with the human team for four to six weeks, and compare conclusions. Where they disagree, you learn something either about the model or about a gap in your own process — and analysts get to see the reasoning before they are asked to depend on it.',
          'Then widen autonomy one action class at a time, with rollback proven in a game day before it is trusted in an incident. Teams that skip this step get one bad automated action and lose a year of organisational trust.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Will AI SOC automation replace analysts?',
        a: 'It removes the context-gathering and documentation work that consumes most analyst time. Judgement, approval of irreversible actions, threat hunting, and engineering remain human responsibilities — and become a larger share of the role.',
      },
      {
        q: 'What should a SOC automate first?',
        a: 'Triage, enrichment, deduplication, and evidence packaging. They consume the most hours, they are safe to get wrong, and their output makes every later decision faster.',
      },
      {
        q: 'How long before results show?',
        a: 'Shadow-mode comparisons produce useful signal in about a month. Detection and containment times typically move within a quarter, provided baselines were captured before deployment.',
      },
    ],
    related: [
      { label: 'CyberShield', url: '/CyberShield' },
      { label: 'Agentic Security Explained', url: '/insights/agentic-security-autonomous-threat-defense' },
      { label: 'Explainable AI in Security', url: '/insights/explainable-ai-security' },
    ],
  },
  {
    slug: 'explainable-ai-security',
    title: 'Explainable AI in Security: Turning Detections into Audit Evidence',
    description:
      'How SHAP and LIME interpretability, decision records, and framework mapping make an AI security platform defensible to auditors, regulators, and your own board.',
    cluster: 'security',
    keywords: [
      'explainable ai security',
      'ai security audit trail',
      'compliance automation',
      'nist iso 27001 soc 2 gdpr mapping',
      'ai model risk management security',
      'security decision audit evidence',
    ],
    author: 'Dr. Sarah Kim',
    date: '2026-12-01',
    readTime: '7 min read',
    image: CHIP_IMG,
    imageAlt: 'Processor die detail representing explainable model computation',
    lede:
      'A detection nobody can explain is not evidence. It is an opinion with a timestamp.',
    takeaways: [
      'Explainability has two audiences: the analyst deciding now, and the auditor asking a year later.',
      'SHAP gives global model behaviour; LIME gives the reason for one specific alert.',
      'Mapping each decision to a control turns security logs into continuous compliance evidence.',
    ],
    sections: [
      {
        h: 'Why explainability is a security requirement',
        p: [
          'Security decisions have consequences outside the SOC: a contained host is lost revenue, a suspended account is a person who cannot work, a reported breach is a legal event. Every one of those decisions will eventually be examined by someone who was not in the room — an auditor, a regulator, an insurer, a customer\'s security team, or a court.',
          'If the answer to "why did the system act" is "the model scored it 0.91", the decision cannot be defended. Explainability is what converts a model output into a record with reasoning attached.',
        ],
      },
      {
        h: 'Global and local explanations',
        p: [
          'SHAP values describe how the model behaves overall: which features move risk up or down across the whole population of events, and by how much. That is the view a model risk committee needs — it shows whether detection is leaning on signals that make sense, or on an artefact of how the training data was collected.',
          'LIME explains a single instance: given this alert, which specific words, headers, or code hooks pushed the score over the line. That is the view an analyst needs at 3am, and the view that belongs in the incident record. CyberShield surfaces both in the interface, so the reasoning is visible where the decision is made rather than in a separate analytics tool.',
        ],
        bullets: [
          'Global (SHAP): which parameters drive security posture across the estate',
          'Local (LIME): the exact features that triggered one alert',
          'Both retained with the incident, not recomputed later against a changed model',
        ],
      },
      {
        h: 'From explanation to control mapping',
        p: [
          'An explanation answers "why". A control mapping answers "so what" for the framework you are audited against. Every vulnerability found and every attack blocked in CyberShield is cross-referenced against NIST, ISO/IEC 27001, SOC 2, and GDPR controls, so an incident produces both a response record and a compliance artefact.',
          'The compounding effect matters more than any single record. Continuous mapping means audit readiness stops being a quarterly project: the evidence is produced as a by-product of operating, with a cryptographic trail that shows nothing was edited afterwards.',
        ],
        bullets: [
          'Each incident mapped to the controls it evidences or violates',
          'Immutable decision log: agent, evidence, score, approval, timestamp',
          'Framework coverage reported continuously rather than assembled at year end',
        ],
      },
      {
        h: 'What auditors and regulators actually ask',
        p: [
          'In practice the questions are consistent across frameworks: what did the system detect, what did it decide, who approved the action, what was the effect, and can you prove the record was not altered. An AI security platform should be able to answer all five for any incident, on request, without a data reconstruction project.',
          'The sixth question is newer and worth preparing for: how is the model itself governed. Version, training data lineage, evaluation results, drift monitoring, and the change-approval process for model updates. Regulators are moving toward requiring it, and buyers increasingly ask before signing.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is explainable AI in security?',
        a: 'It is the ability to state, for any detection or automated action, which evidence and which features drove the decision — at the level of the whole model and of the individual event — and to retain that explanation as part of the incident record.',
      },
      {
        q: 'How does CyberShield support audits?',
        a: 'Every detection and containment is mapped to NIST, ISO/IEC 27001, SOC 2, and GDPR controls, with a cryptographic audit trail recording the evidence, the score, the approving human, and the outcome.',
      },
      {
        q: 'Does explainability slow detection down?',
        a: 'Not when it is computed as part of scoring rather than reconstructed afterwards. The cost is in engineering discipline — retaining the explanation alongside the decision — not in response time.',
      },
    ],
    related: [
      { label: 'CyberShield', url: '/CyberShield' },
      { label: 'AI SOC Automation', url: '/insights/ai-soc-automation' },
      { label: 'CyberShield vs SIEM', url: '/insights/cybershield-vs-siem' },
    ],
  },
  {
    slug: 'zero-trust-agentic-ai',
    title: 'Zero Trust and Agentic AI: Continuous Verification for Autonomous Security',
    description:
      'Zero trust was written for people and services. Autonomous agents break two of its assumptions — here is how to keep continuous verification working when the actor is software that reasons.',
    cluster: 'security',
    keywords: [
      'zero trust ai',
      'agentic zero trust',
      'continuous verification',
      'identity centric security',
      'ai agent permissions',
      'least privilege automation',
    ],
    author: 'Dr. Sarah Kim',
    date: '2026-12-01',
    readTime: '7 min read',
    image: SHIELD_IMG,
    imageAlt: 'Layered security perimeter visualisation on a dark background',
    lede:
      'Zero trust says never trust, always verify. Agents make that harder, because the actor asking for access is software that can compose its own request.',
    takeaways: [
      'Agents need their own identity and short-lived credentials — never a shared service account.',
      'Verification has to happen per action, not per session, because one session can span many intents.',
      'Agent-to-agent calls are east-west traffic and deserve the same policy as user access.',
    ],
    sections: [
      {
        h: 'Two assumptions agents break',
        p: [
          'Classic zero trust was designed around a stable actor: a person with an identity, or a service with a fixed role. Policy was evaluated at the edge, and the session that followed was treated as a unit. Both assumptions weaken when the actor is an autonomous agent.',
          'First, the agent\'s intent changes mid-session. A single task may read telemetry, call a ticketing API, and then attempt a containment action. A session-scoped grant issued for reading is now covering a write. Second, agents call other agents, so the interesting traffic is no longer north-south — it is inside the mesh, where perimeter controls never looked.',
        ],
      },
      {
        h: 'Give the agent an identity, not a password',
        p: [
          'The most common failure in early agent deployments is a shared service account with broad standing permissions, because it was the fastest way to make the integration work. It is also the exact pattern zero trust exists to eliminate: one leaked credential, and the blast radius is everything the account could reach.',
          'Each agent should have its own identity, credentials scoped to the tools it actually needs, short expiry, and a record of every action taken under that identity. In CyberShield, the six agents hold separate tool permissions and never reuse credentials across the mesh, so a compromised agent cannot borrow another\'s authority.',
        ],
        bullets: [
          'Per-agent identity with scoped tool permissions',
          'Short-lived credentials issued per task, not stored',
          'No shared service accounts, no credential reuse across agents',
          'Every action attributable to a specific agent and a specific approval',
        ],
      },
      {
        h: 'Verify per action, not per session',
        p: [
          'Policy evaluation belongs at the moment of the action: who is acting, on what resource, for what purpose, with which approval. That is more checks, but each one is cheap, and it is the only way to keep a reasoning agent inside a boundary it cannot argue its way out of.',
          'The practical test is simple. If you cannot answer "which agent did this, under whose approval, and was that action in scope" for any action in the last thirty days, the boundary is not real.',
        ],
        bullets: [
          'Action-level authorisation with resource and intent in the request',
          'Step limits and rate limits per agent per incident',
          'Automatic rollback for bounded containment actions',
          'Immutable decision log written before the action executes',
        ],
      },
      {
        h: 'Treat the mesh as east-west traffic',
        p: [
          'Agent-to-agent communication is where a compromised or misled agent does the most damage, because the receiving agent is inclined to trust a peer. Policy should apply anyway: which agent may message which, about what, with what authority to act on the result.',
          'That is also the control that contains prompt injection through telemetry. If an attacker can put text into a log line or an email body, the defence is not a better filter — it is an agent that cannot escalate beyond its own permissions no matter what the text says.',
        ],
      },
      {
        h: 'What to measure',
        p: [
          'Track standing permissions granted to agents (the number should fall), the share of agent actions that were action-level authorised, mean time to revoke a compromised agent identity, and the count of actions blocked by policy rather than by human review. The last one tells you whether the boundary is doing work or just being documented.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does zero trust apply to AI agents?',
        a: 'Yes, and more strictly. Agents act autonomously across tools, so each action needs its own identity, scoped permission, and approval record rather than a session-wide grant.',
      },
      {
        q: 'What is the biggest zero trust mistake with agents?',
        a: 'Giving every agent a shared service account with broad standing permissions. It removes the audit trail and turns one leaked credential into full access.',
      },
      {
        q: 'How does CyberShield apply zero trust internally?',
        a: 'Each of the six agents holds separate tool permissions on its own identity, credentials are short-lived, agent-to-agent messages are policy-scoped, and every action is logged with the approving human before it executes.',
      },
    ],
    related: [
      { label: 'CyberShield', url: '/CyberShield' },
      { label: 'Agentic Security Explained', url: '/insights/agentic-security-autonomous-threat-defense' },
      { label: 'AI SOC Automation', url: '/insights/ai-soc-automation' },
    ],
  },
  {
    slug: 'ai-security-monitoring-metrics',
    title: 'AI Security Monitoring Metrics: What to Measure and What to Report',
    description:
      'The handful of numbers that show whether AI security monitoring is working — and the vanity metrics that hide a failing programme.',
    cluster: 'security',
    keywords: [
      'ai security monitoring metrics',
      'security kpis',
      'mttd mttc',
      'security operations metrics',
      'ai security reporting board',
      'detection precision',
    ],
    author: 'Dr. Sarah Kim',
    date: '2026-12-01',
    readTime: '7 min read',
    image: DASH_IMG,
    imageAlt: 'Analytics dashboard showing security operations metrics and trends',
    lede:
      'Alert volume is not a metric. It is a symptom. The numbers worth reporting describe how fast you understand an attack and how little damage it does.',
    takeaways: [
      'Report detection precision per threat vector — aggregate precision hides the vector that is failing.',
      'Mean time to contain matters more than mean time to detect; both need baselines taken before deployment.',
      'Coverage is the honest denominator: an average over 40% of your estate is not a security posture.',
    ],
    sections: [
      {
        h: 'The four numbers that matter',
        p: [
          'Every AI security monitoring programme can be described with four measurements. Mean time to detect: how long from the first observable signal to a raised incident. Mean time to contain: from incident to the threat being unable to act. Detection precision: the share of raised incidents that were real. Coverage: the share of assets and telemetry sources actually being evaluated.',
          'Taken together they answer the only question a board asks in practice — is the organisation getting faster and more certain, or just busier.',
        ],
        bullets: [
          'MTTD, measured per severity band, in minutes',
          'MTTC, measured to containment rather than to ticket closure',
          'Precision per threat vector, not in aggregate',
          'Coverage by source class: endpoints, identity, network, cloud, OT',
        ],
      },
      {
        h: 'Why aggregate precision misleads',
        p: [
          'A platform reporting 96% precision across all vectors can still be failing on the one that matters to you. Phishing may be near-perfect while insider behaviour produces most of the noise, and the blended number conceals it. Report per vector, and review the weakest one on a schedule.',
          'The same applies to severity. If everything is labelled critical, the label has stopped carrying information, and analysts will start discounting it — which is how real criticals get closed as benign.',
        ],
      },
      {
        h: 'Metrics that look good and mean nothing',
        p: [
          'Alerts processed per day, events ingested per second, and dashboards built are activity metrics. They rise when the environment gets noisier, which is not the same as getting safer. Rules deployed is worse: it measures authoring effort, not detection quality.',
          'The one vanity metric worth watching is analyst hours saved, and only if it is measured rather than estimated — compare time-on-task before and after, on the same incident classes.',
        ],
        bullets: [
          'Avoid: alerts per day, events ingested, rules deployed, dashboards built',
          'Prefer: reopen rate, escalation rate, analyst hours measured on fixed incident classes',
          'Watch: policy-blocked actions and rollback count — evidence the boundary is real',
        ],
      },
      {
        h: 'What to report, and to whom',
        p: [
          'The SOC needs per-vector precision, coverage gaps, and the top recurring root causes. The CISO needs MTTC trend, coverage, and the incidents that required human approval of a critical action. The board needs three sentences: how fast we contain, how much of the estate is covered, and what changed this quarter.',
          'Compliance is a separate audience again. There, the metric is not speed but evidence completeness: what share of incidents produced an audit-ready record mapped to NIST, ISO/IEC 27001, SOC 2, or GDPR controls. That number should be 100%, and if it is not, it is a finding.',
        ],
      },
      {
        h: 'Instrument before you deploy',
        p: [
          'Capture MTTD, MTTC, and precision for a full quarter before any AI monitoring goes live. Without that baseline, every later improvement is an assertion. With it, the first quarterly review is a comparison rather than an argument.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a good mean time to contain?',
        a: 'It depends on the environment, so the useful measure is your own trend. For reference, CyberShield targets under 60 seconds from detection to staged containment for the threat classes it covers, with human approval required for critical infrastructure actions.',
      },
      {
        q: 'How should AI security monitoring be reported to the board?',
        a: 'Three figures and one narrative: mean time to contain, estate coverage, incidents requiring critical-action approval, and what changed this quarter. Alert counts and rules deployed do not belong in a board pack.',
      },
      {
        q: 'Why report detection precision per threat vector?',
        a: 'Aggregate precision lets a strong vector hide a failing one. Per-vector reporting shows exactly where analyst trust is being spent, and where detection needs work.',
      },
    ],
    related: [
      { label: 'CyberShield', url: '/CyberShield' },
      { label: 'AI SOC Automation', url: '/insights/ai-soc-automation' },
      { label: 'Explainable AI in Security', url: '/insights/explainable-ai-security' },
    ],
  },
];