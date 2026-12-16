(()=>{const b=document.body,lang=b.dataset.lang||'de',page=b.dataset.page||'home',root=b.dataset.root||'../',de=lang==='de',url=p=>root+lang+'/'+(p==='home'?'':p+'/'),t=de?{enterprise:'Enterprise',managed:'Managed Services',company:'Company',products:'Products',work:'Selected Work',method:'Engineering Method',insights:'Insights & Research',contact:'Projekt besprechen',imprint:'Impressum',privacy:'Datenschutz',explore:'Enterprise entdecken',more:'Mehr erfahren',case:'Projekt ansehen',cta:'Ihr Projekt. Unser Engineering.',ctas:'Lassen Sie uns über Ihre Herausforderung sprechen.',title:'Engineering what matters.',lead:'Software. Systems. Cloud.',desc:'Wir helfen Teams, KI im Betrieb einzusetzen und die Infrastruktur für ihre KI-Workloads aufzubauen.'}:{enterprise:'Enterprise',managed:'Managed Services',company:'Company',products:'Products',work:'Selected Work',method:'Engineering Method',insights:'Insights & Research',contact:'Discuss a project',imprint:'Imprint',privacy:'Privacy',explore:'Explore Enterprise',more:'Learn more',case:'Explore project',cta:'Your challenge. Our engineering.',ctas:"Let's discuss what matters.",title:'Engineering what matters.',lead:'Software. Systems. Cloud.',desc:'We help teams apply AI to operations and build the infrastructure their AI workloads need.'};const bookingUrl='https://calendly.com/cloudssky/30min'; // Official Clouds Sky booking page, supplied by the team
const a=(p,label,c='text-link')=>'<a class="'+c+'" href="'+url(p)+'">'+label+' <span aria-hidden="true">↗</span></a>';const label=s=>'<span class="eyebrow">'+s+'</span>';const sectionTitle=(s,h,p='')=>'<div class="section-title">'+label(s)+'<h2>'+h+'</h2>'+(p?'<p>'+p+'</p>':'')+'</div>';const caps=[['Software Architecture & Engineering','Enterprise applications, APIs, distributed systems.','Enterprise-Anwendungen, APIs, verteilte Systeme.'],['Systems Integration & Event-Driven Architecture','Messaging, reactive systems and industrial IoT.','Messaging, Reactive Systems und industrielles IoT.'],['Cloud & Platform Engineering','Public, private and hybrid cloud, GitOps, operations.','Public, Private und Hybrid Cloud, GitOps, Betrieb.'],['Data & AI Engineering','Enterprise data integration and applied AI.','Enterprise-Datenintegration und angewandte KI.']];const principles=['Architecture before implementation.','Quality is engineered.','Interoperability by design.','Security as a foundation.','Built for longevity.'];const fieldIcons=["<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M24 4 6 14l18 10 18-10L24 4ZM6 23l18 10 18-10M6 32l18 10 18-10\"/></svg>","<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"24\" r=\"5\"/><circle cx=\"37\" cy=\"9\" r=\"5\"/><circle cx=\"37\" cy=\"39\" r=\"5\"/><path d=\"m14 21 18-10m-18 16 18 10M37 14v20\"/></svg>","<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path d=\"M13 37a10 10 0 0 1-3-19 14 14 0 0 1 27-1 10 10 0 0 1 0 20H13Z\"/></svg>","<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><rect x=\"6\" y=\"25\" width=\"6\" height=\"15\" rx=\"1\"/><rect x=\"17\" y=\"18\" width=\"6\" height=\"22\" rx=\"1\"/><rect x=\"28\" y=\"11\" width=\"6\" height=\"29\" rx=\"1\"/><rect x=\"39\" y=\"5\" width=\"5\" height=\"35\" rx=\"1\"/></svg>"];const capHtml='<div class="four">'+caps.map((c,i)=>'<article class="field"><span class="field-icon">'+fieldIcons[i]+'</span><h3>'+c[0]+'</h3><p>'+c[de?2:1]+'</p></article>').join('')+'</div>';const priHtml='<ol class="principles">'+principles.map((s,i)=>'<li><small>0'+(i+1)+'</small>'+s+'</li>').join('')+'</ol>';const techIcon=(slug,alt)=>slug==='go'?'<span class="tech-language-name" aria-label="'+alt+'">Golang</span>':['kubernetes','aws','googlecloud','terraform','pulumi','openstack','apachekafka','vmware'].includes(slug)?'<img class="tech-mark" src="'+root+'public/technology/'+slug+'.svg" alt="'+alt+'" width="36" height="36" loading="lazy">':'<span class="tech-mark tech-text-mark" role="img" aria-label="'+alt+'">'+({aws:'AWS',googlecloud:'GCP',terraform:'TF',pulumi:'P',openstack:'OS',apachekafka:'K',vmware:'VM',go:'Golang'}[slug]||alt)+'</span>';const timeline='<div class="timeline"><div><b class="timeline-heading">Kops / AWS</b><span class="tech-logo-shell tech-logo-stack">'+techIcon('aws','Amazon Web Services')+techIcon('go','Go language — custom Kops extensions')+'</span></div><span class="timeline-arrow" aria-hidden="true">→</span><div><b>AWS / EKS</b><span class="tech-pair tech-aws-pair">'+techIcon('aws','Amazon Web Services')+techIcon('kubernetes','Kubernetes')+'</span><small>Terraform</small></div><span class="timeline-arrow" aria-hidden="true">→</span><div><b>GCP / GKE</b><span class="tech-pair">'+techIcon('googlecloud','Google Cloud')+techIcon('kubernetes','Kubernetes')+'</span><small>Pulumi</small></div></div><div class="tech-stack"><span>Apps: Go, Node, Python</span><span>IaC: Terraform · Pulumi</span><span>Platform: Kubernetes</span></div>';const project='<section class="section selected-project-section"><div class="wrap"><div class="dark project-grid"><div>'+label(de?'Selected Work / Cloud Engineering':'Selected Work / Cloud Engineering')+'<h2>Engineering across cloud generations.</h2><p>'+(de?'Plattformarchitektur, Cloud-Modernisierung und Software Engineering für anspruchsvolle Unternehmensumgebungen. Unsere Beispiele beschreiben Fähigkeiten, keine kundenspezifischen Architekturen.':'Platform architecture, cloud modernization and software engineering for complex enterprise environments. These examples illustrate capabilities rather than customer-specific architectures.')+'</p>'+a('work',de?'Engineering-Erfahrung entdecken':'Explore engineering experience','button secondary')+'</div><div class="project-capabilities" aria-label="Engineering capabilities"><span>Kubernetes</span><span>Cloud & Platform Engineering</span><span>GitOps</span><span>Systems Integration</span></div></div></div></section>';const dna='<section class="section alt"><div class="wrap grid2"><div>'+label('Our DNA')+'<h2>Our Engineering Principles.</h2><p>'+(de?'Architekturentscheidungen, die sich in realen Systemen bewähren.':'Architecture decisions grounded in working systems.')+'</p>'+a('method',t.more)+'</div>'+priHtml+'</div></section>';const cta='<section class="section"><div class="wrap"><div class="cta"><div><h2>'+t.cta+'</h2><p>'+t.ctas+'</p></div>'+a('contact',t.contact,'button')+'</div></div></section>';const clientNames=de?['Automobilindustrie','Industrie & Produktion','Life Sciences','Mobilität & Energie','Finanzdienstleistungen','Logistik','Enterprise Software']:['Automotive','Industrial Manufacturing','Life Sciences','Mobility & Energy','Financial Services','Logistics','Enterprise Software'];const group=clientNames.map(c=>'<span class="client client-name"><span>'+c+'</span></span>').join('');const clients='<div class="client-strip"><div class="wrap"><div class="client-strip-row"><div class="client-rail"><div class="client-inner" aria-label="'+(de?'Branchenkompetenz':'Industry experience')+'"><div class="client-track">'+group+'</div><div class="client-track" aria-hidden="true">'+group+'</div></div></div><div class="client-end"><p class="client-note">'+(de?'Engineering-Erfahrung aus unterschiedlichen Branchen und Projektkonstellationen.':'Engineering experience across industries and project engagements.')+'</p><button type="button" class="rail-pause" data-rail-pause aria-pressed="false" aria-label="'+(de?'Branchenlaufband pausieren':'Pause industry strip')+'">Ⅱ</button></div></div></div></div>';const cards=['Architecture Decisions in Practice.','Event-Driven Architecture: Beyond Messaging.','AI & Data Engineering.'].map((s,i)=>'<div class="card"><div class="card-visual visual-'+(i+1)+'" aria-hidden="true"><span class="visual-art visual-art-'+(i+1)+'"></span></div><article>'+label('Engineering Perspectives')+'<h3>'+s+'</h3><p>'+[de?'Entscheidungen und ADRs nachvollziehbar gestalten.':'Making decisions and ADRs traceable.',de?'Mehr als Messaging: Contracts und Fehlertoleranz.':'Beyond messaging: contracts and fault tolerance.',de?'Von Datenplattformen zu anwendbarer KI.':'From data platforms to applied AI.'][i]+'</p>'+a(i===0?'architecture-decisions':i===1?'event-driven-architecture':'insights',i===2?(de?'Themen entdecken':'Explore topics'):(de?'Artikel lesen':'Read article'))+'</article></div>').join('');/* The two initiatives are distinct: OpenKubes is an open-source ecosystem operated by Kubernauts GmbH;
   Clouds Sky participates as an engineering supporter. Kubernautic is a separate product initiative. */
const kubernautic=de?{
  type:'PRODUKTINITIATIVE',
  headline:'Ihr Kubernetes. Jede Infrastruktur. Eine Plattform.',
  summary:'Kubernautic entwickelt eine KI-Plattform für anbieterunabhängigen Kubernetes-Betrieb. Die geschützte Vorschau zeigt, wie KI-gestützte Analysen Betriebsteams bei Entscheidungen unterstützen können.',
  earlyAccess:'https://kubernautic.com/de/early-access/',
  earlyAccessLabel:'Early Access für Kubernautic (öffnet in einem neuen Tab)',
  callout:'Entdecken Sie in der geschützten Vorschau, wie Kubernautic den Kubernetes-Betrieb mit KI unterstützen will. Clouds Sky vereinbart seine Managed-Kubernetes-Leistungen eigenständig.'
}:{
  type:'PRODUCT INITIATIVE',
  headline:'Your Kubernetes. Any Infrastructure. One Platform.',
  summary:'Kubernautic is developing an AI platform for provider-independent Kubernetes operations. The protected preview illustrates how AI-assisted investigations could help operations teams make decisions.',
  earlyAccess:'https://kubernautic.com/early-access/',
  earlyAccessLabel:'Early Access for Kubernautic (opens in a new tab)',
  callout:'Explore Kubernautic’s protected preview for AI-assisted Kubernetes operations. Clouds Sky scopes its Managed Kubernetes services independently.'
};
const earlyAccessButton='<a class="button kubernautic-early-access" href="'+kubernautic.earlyAccess+'" target="_blank" rel="noopener noreferrer" aria-label="'+kubernautic.earlyAccessLabel+'">Early Access <span aria-hidden="true">↗</span></a>';
const productCards='<div class="product-grid">'+[
  ['openkubes','OpenKubes','OPEN-SOURCE FRAMEWORK',
    de?'Eigene Kubernetes-Distributionen entwickeln.':'Build your own Kubernetes distribution.',
    de?'Souveränes Kubernetes-Meta-Framework. Offen und deklarativ by Design. Betrieben von der Kubernauts GmbH; Clouds Sky unterstützt das Projekt als Engineering Contributor.':'Sovereign Kubernetes meta-framework. Open by default, declarative by design, owned and operated by Kubernauts GmbH. Clouds Sky contributes as a project supporter.',
    'https://openkubes.org/'],
  ['kubernautic','Kubernautic',kubernautic.type,kubernautic.headline,kubernautic.summary,'https://kubernautic.com/']
].map(([slug,name,kind,title,description,link])=>{
  const discovery='<a class="product-external" href="'+link+'" target="_blank" rel="noopener noreferrer">'+(de?'Projekt entdecken':'Explore project')+' <span aria-hidden="true">↗</span></a>';
  const actions=slug==='kubernautic'?'<div class="product-card-actions">'+earlyAccessButton+discovery+'</div>':discovery;
  return '<article class="product-card product-'+slug+'"><div class="product-card-top"><span class="product-signet" aria-hidden="true"><img src="'+root+'public/brand/'+(slug==='openkubes'?'openkubes-cube-v2.svg':'kubernautic-mark-v2.svg')+'" alt="" width="44" height="44" loading="lazy"></span><span class="product-name product-wordmark product-wordmark-'+slug+'" role="img" aria-label="'+name+'">'+name+'</span></div><span class="product-type">'+kind+'</span><h3>'+title+'</h3><p>'+description+'</p>'+actions+'</article>';
}).join('')+'</div>';
const productsSection='<section class="section products-section"><div class="wrap"><div class="products-intro"><span class="eyebrow">CLOUDS SKY / PRODUCTS & PLATFORMS</span><h2>Engineering the future. Building our own.</h2><p>'+(de?'Über Kundenprojekte hinaus: Wir entwickeln und unterstützen offene Infrastruktur und intelligente Operations-Technologien.':'Beyond client work: we build and support open infrastructure and intelligent operations technology.')+'</p></div>'+productCards+(page==='products'?'':'<div class="products-more">'+a('products',de?'Produkte & Plattformen kennenlernen':'Explore products & platforms')+'</div>')+'</div></section>';
const intro=(tag,title,copy)=>'<section class="page-intro"><div class="wrap">'+label(tag)+'<h1>'+title+'</h1><p>'+copy+'</p></div></section>';const listing=rows=>'<ol class="listing">'+rows.map((r,i)=>'<li><span style="font-weight:800;color:#316d97">0'+(i+1)+'</span><div><h3>'+r[0]+'</h3><p>'+r[1]+'</p></div></li>').join('')+'</ol>';const articles=[['Architecture Decisions in Practice.','Architecture Decision Records, Contracts und langlebige Systemgrenzen.'],['Event-Driven Architecture: Beyond Messaging.','Events, Idempotency, Ordering, Delivery Semantics und Fehlerbehandlung.'],['Reactive & Proactive Engineering.','Responsive, resilient, elastic, message-driven — und eine vorausschauende Engineering-Kultur.'],['AI & Quantum Research','Oracle/Data Lakes, Qiskit, Rigetti, D-Wave und erste AWS-Experimente. Forschung, kein produktives Leistungsversprechen.']];const managedServiceIds=["managed-kubernetes","managed-sovereign-cloud","security-resilience","observability-sre","applications-integration","ai-infrastructure"],managedServiceNames=["Managed Kubernetes","Managed Sovereign Cloud","Security & Resilience","Observability & SRE","Applications & Integration","AI Infrastructure"];
let html='';const cloudMarkup="<svg class=\"hero-cloud-stage\" role=\"group\" aria-label=\"Interaktive Wolken: mit der Maus ziehen oder mit Pfeiltasten verschieben\" preserveAspectRatio=\"none\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 630\" fill=\"none\">\n<defs>\n  <linearGradient id=\"cloudWhite\" x1=\"0\" y1=\"0\" x2=\"0.22\" y2=\"1\">\n    <stop stop-color=\"#FFFFFF\" stop-opacity=\".98\"/>\n    <stop offset=\".67\" stop-color=\"#F6FBFF\" stop-opacity=\".93\"/>\n    <stop offset=\"1\" stop-color=\"#D9EEFC\" stop-opacity=\".80\"/>\n  </linearGradient>\n  <linearGradient id=\"cloudBlue\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n    <stop stop-color=\"#F6FCFF\" stop-opacity=\".90\"/>\n    <stop offset=\"1\" stop-color=\"#9AC9E8\" stop-opacity=\".75\"/>\n  </linearGradient>\n  <filter id=\"shadow\" x=\"-40%\" y=\"-70%\" width=\"180%\" height=\"230%\">\n    <feGaussianBlur stdDeviation=\"15\"/>\n  </filter>\n  <filter id=\"soften\" x=\"-20%\" y=\"-30%\" width=\"140%\" height=\"160%\">\n    <feGaussianBlur stdDeviation=\"3.5\"/>\n  </filter>\n</defs>\n<!-- Distinct cumulus profiles, placed on the open right side of the hero. -->\n<g class=\"cloud-grab\" tabindex=\"0\" role=\"button\" aria-label=\"Große Wolke verschieben\" data-cloud=\"1\"><g class=\"cloud-float cloud-float-1\"><g opacity=\".88\">\n <path d=\"M610 257c0-24 20-45 46-45 9-40 43-67 84-64 27-43 89-50 126-15 30-14 70-3 88 24 43-8 79 22 81 61 24 10 34 23 34 39 0 26-21 47-48 47H665c-34 0-55-17-55-47Z\" fill=\"#397DB0\" opacity=\".20\" filter=\"url(#shadow)\" transform=\"translate(11 17)\"/>\n <path d=\"M610 257c0-24 20-45 46-45 9-40 43-67 84-64 27-43 89-50 126-15 30-14 70-3 88 24 43-8 79 22 81 61 24 10 34 23 34 39 0 26-21 47-48 47H665c-34 0-55-17-55-47Z\" fill=\"url(#cloudWhite)\" stroke=\"#A4D0EC\" stroke-opacity=\".60\" stroke-width=\"2\" filter=\"url(#soften)\"/>\n \n</g></g></g>\n<g class=\"cloud-grab\" tabindex=\"0\" role=\"button\" aria-label=\"Kleine Wolke verschieben\" data-cloud=\"2\"><g class=\"cloud-float cloud-float-2\"><g opacity=\".74\" transform=\"translate(52 80) scale(.68)\">\n <path d=\"M615 520c-4-31 24-54 54-54 13-32 47-47 80-38 29-42 88-41 115-4 42-10 83 8 92 42 32-5 68 15 68 47 0 23-17 40-42 40H663c-31 0-48-12-48-33Z\" fill=\"#387EAF\" opacity=\".30\" filter=\"url(#shadow)\" transform=\"translate(8 17)\"/>\n <path d=\"M615 520c-4-31 24-54 54-54 13-32 47-47 80-38 29-42 88-41 115-4 42-10 83 8 92 42 32-5 68 15 68 47 0 23-17 40-42 40H663c-31 0-48-12-48-33Z\" fill=\"url(#cloudBlue)\" stroke=\"#A3CBE7\" stroke-opacity=\".55\" stroke-width=\"2\" filter=\"url(#soften)\"/>\n</g></g></g>\n<g class=\"cloud-grab\" tabindex=\"0\" role=\"button\" aria-label=\"Obere Wolke verschieben\" data-cloud=\"3\"><g class=\"cloud-float cloud-float-3\"><g opacity=\".72\" transform=\"translate(212 -57) scale(.70)\">\n <path d=\"M680 284c0-24 18-42 43-42 12-45 57-68 98-51 29-40 94-34 118 12 42-4 78 24 78 61 21 8 30 21 30 34 0 20-18 37-40 37-22 3-43 2-64-4-24 18-57 22-83 10-29 14-63 11-88-2-19 11-43 10-62 0-18 4-34-7-30-55Z\" fill=\"#3E85B8\" opacity=\".25\" filter=\"url(#shadow)\" transform=\"translate(12 18)\"/>\n <path d=\"M680 284c0-24 18-42 43-42 12-45 57-68 98-51 29-40 94-34 118 12 42-4 78 24 78 61 21 8 30 21 30 34 0 20-18 37-40 37-22 3-43 2-64-4-24 18-57 22-83 10-29 14-63 11-88-2-19 11-43 10-62 0-18 4-34-7-30-55Z\" fill=\"url(#cloudWhite)\" stroke=\"#95C4E2\" stroke-opacity=\".57\" stroke-width=\"2\" filter=\"url(#soften)\"/>\n</g></g></g>\n<g class=\"cloud-grab\" tabindex=\"0\" role=\"button\" aria-label=\"Vierte Wolke verschieben\" data-cloud=\"4\"><g class=\"cloud-float cloud-float-4\"><g opacity=\".80\">\n <path d=\"M866 520c-5-21 10-40 31-46 5-32 34-51 66-46 23-35 77-38 107-8 34-11 72 6 83 32 32-3 54 15 58 36 5 25-13 41-40 44-23 8-48 7-69-3-26 16-60 18-86 3-27 10-57 8-81-4-34 10-62 5-69-8Z\" fill=\"#2776AB\" opacity=\".24\" filter=\"url(#shadow)\" transform=\"translate(9 13)\"/>\n <path d=\"M866 520c-5-21 10-40 31-46 5-32 34-51 66-46 23-35 77-38 107-8 34-11 72 6 83 32 32-3 54 15 58 36 5 25-13 41-40 44-23 8-48 7-69-3-26 16-60 18-86 3-27 10-57 8-81-4-34 10-62 5-69-8Z\" fill=\"url(#cloudWhite)\" stroke=\"#A8D3ED\" stroke-opacity=\".48\" stroke-width=\"2\" filter=\"url(#soften)\"/>\n</g></g></g>\n</svg>\n";
const aiEngineering = de ? {
  promise: 'KI für Infrastruktur. Infrastruktur für KI.',
  title: 'Engineering für das KI-native Unternehmen.',
  lead: 'Mit KI entwickeln. Infrastruktur mit KI betreiben. KI überall betreiben.',
  status: 'Individuell vereinbarte Engineering-Leistungen',
  pillars: [
    ['Mit KI entwickeln', 'KI-natives Software Engineering', 'Wir entwerfen und integrieren KI-gestützte Anwendungen in Ihre Unternehmensprozesse. Gemeinsam klären wir, wo Coding Agents, Kontext und automatisierte Tests Ihre Entwicklung unterstützen.', 'applications-integration', 'Applications &amp; Integration entdecken'],
    ['Mit KI betreiben', 'KI für Infrastruktur', 'Wir verbinden Observability, SRE und GitOps, um den Infrastrukturbetrieb zu vereinfachen. Wir prüfen, wo KI Ihre Teams bei Störungsanalysen unterstützen kann.', 'observability-sre', 'Observability &amp; SRE entdecken'],
    ['KI überall betreiben', 'Infrastruktur für KI', 'Wir planen Kubernetes-Umgebungen für private KI, GPU-Workloads und die Bereitstellung von Modellen. Anforderungen an Datenstandort, Sicherheit und Betrieb klären wir mit Ihrem Team.', 'ai-infrastructure', 'AI Infrastructure entdecken'],
  ],
} : {
  promise: 'AI for Infrastructure. Infrastructure for AI.',
  title: 'Engineering the AI-native Enterprise.',
  lead: 'Build with AI. Operate with AI. Run AI anywhere.',
  status: 'Individually scoped engineering services',
  pillars: [
    ['Build with AI', 'AI-native Engineering', 'We design AI-enabled applications and integrate them into enterprise workflows. We assess where coding agents, context and automated tests can support your delivery teams.', 'applications-integration', 'Explore Applications &amp; Integration'],
    ['Operate with AI', 'AI for Infrastructure', 'We combine observability, SRE and GitOps to make infrastructure easier to operate. We assess where AI can help your teams investigate incidents.', 'observability-sre', 'Explore Observability &amp; SRE'],
    ['Run AI anywhere', 'Infrastructure for AI', 'We design Kubernetes environments for private AI, GPU workloads and model serving. We define data residency, security and operating requirements with your team.', 'ai-infrastructure', 'Explore AI Infrastructure'],
  ],
};
const aiSection = '<section class="section home-ai-engineering" aria-labelledby="home-ai-heading"><div class="wrap">' +
  '<div class="home-ai-intro"><p class="eyebrow">' + aiEngineering.status + '</p><h2 id="home-ai-heading">' +
  aiEngineering.title + '</h2><p>' + aiEngineering.lead + '</p></div><div class="home-ai-pillars">' +
  aiEngineering.pillars.map(([title, domain, description, service, link], index) => {
    const [motif, id] = [['build','ai-native-engineering'],['operate','ai-for-infrastructure'],['run','infrastructure-for-ai']][index];
    const art = root + 'assets/ai-capabilities/';
    const signet = motif === 'operate' ? '<img class="ai-motif-signet" src="' + art + 'okai-signet.svg" alt="OKAI" width="32" height="32" loading="lazy" decoding="async">' : '';
    return '<div class="home-ai-pillar"><div class="ai-motif"><div class="ai-motif-frame"><img src="' + art + motif +
      '.svg" width="264" height="188" alt="" loading="lazy" decoding="async">' + signet + '</div></div>' +
      '<article class="managed-card" tabindex="-1" id="' + id + '"><h3>' + title + '</h3><p class="ai-domain">' +
      domain + '</p><p>' + description + '</p>' + a('managed-services/' + service, link) + '</article></div>';
  }).join('') + '</div></div></section>';
const managedHome='<section class="section home-managed-services" aria-labelledby="home-managed-heading"><div class="wrap"><div class="home-managed-intro">'+label('Enterprise Managed Services')+'<h2 id="home-managed-heading">'+(de?'Wir entwickeln nicht nur. Wir betreiben, worauf es ankommt.':"We don’t just build. We operate what matters.")+'</h2><p>'+(de?'Von Kubernetes und souveräner Cloud-Infrastruktur bis zu geschäftskritischen Anwendungen: Wir verbinden Engineering mit individuell vereinbarten Betriebsleistungen.':'From Kubernetes and sovereign cloud infrastructure to business-critical applications, we combine engineering with individually agreed managed services.')+'</p></div><div class="managed-grid home-managed-grid">'+(de?[
 ['Managed Kubernetes','Lifecycle, Support und vereinbarte Betriebsaufgaben.'],
 ['Managed Sovereign Cloud','Private und hybride Infrastruktur nach Prüfung.'],
 ['Security & Resilience','Hardening, Backup und vereinbarte Recovery-Ziele.'],
 ['Observability & SRE','Monitoring, Incident Management und Reliability Engineering.'],
 ['Applications & Integration','Ausgewählte Anwendungen und Messaging-Systeme.'],
 ['AI Infrastructure','Private KI, GPU und MLOps im Rahmen individueller Evaluation.']
 ]:[
 ['Managed Kubernetes','Lifecycle, support and agreed operational tasks.'],
 ['Managed Sovereign Cloud','Private and hybrid infrastructure subject to assessment.'],
 ['Security & Resilience','Hardening, backup and agreed recovery objectives.'],
 ['Observability & SRE','Monitoring, incident management and reliability engineering.'],
 ['Applications & Integration','Selected applications and messaging systems.'],
 ['AI Infrastructure','Private AI, GPU and MLOps through individual evaluation.']
 ]).map((s,i)=>'<article class="managed-card home-managed-card"><span class="eyebrow">'+String(i+1).padStart(2,'0')+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p>'+a('managed-services/'+managedServiceIds[i],de?s[0]+' entdecken':'Explore '+s[0])+'</article>').join('')+'</div><div class="home-managed-actions">'+a('managed-services',de?'Managed Services entdecken':'Explore Managed Services','button')+a('contact',t.contact)+'</div></div></section>';
if(page==='home')html='<section class="hero"><div class="hero-ocean" aria-hidden="true"><div class="hero-ocean-surface"></div><div class="hero-ocean-sunbeams"></div><div class="hero-ocean-shimmer"></div></div><div class="hero-clouds hero-cloud-playground">'+cloudMarkup+'</div><div class="wrap"><div class="hero-brand-lockup"><span class="hero-brand" aria-label="WE DO.">WE DO<span class="hero-brand-dot">.</span></span><span class="hero-brand-note">Even clouds are interactive. Enjoy IT! ☁️🚀</span></div>'+label('Independent Software & Systems Engineering')+'<h1>'+t.title+'</h1><p class="lead">'+t.lead+'</p><p class="hero-ai-promise">'+aiEngineering.promise+'</p><p>'+t.desc+'</p><div class="actions">'+a('enterprise',t.explore,'button')+a('work',t.work)+'</div></div></section>'+clients+'<section class="section home-expertise"><div class="wrap">'+sectionTitle('Our Expertise',de?'Vier Engineering-Disziplinen.':'Four engineering disciplines.')+capHtml+'</div></section>'+aiSection+managedHome+project+productsSection+dna+'<section class="section"><div class="wrap">'+sectionTitle('Insights & Research','Engineering Perspectives.')+'<div class="cards">'+cards+'</div></div></section>'+cta;
if(page==='products')html=intro('Products & Platforms',de?'Open foundations. Intelligent operations.':'Open foundations. Intelligent operations.',de?'Clouds Sky verbindet unabhängiges Engineering mit aktiven Beiträgen zu Open Source und modernen Operations-Technologien.':'Clouds Sky combines independent engineering with active contributions to open source and modern operations technology.')+productsSection+'<section class="section alt"><div class="wrap products-context">'+sectionTitle(de?'Unsere Rolle':'Our role',de?'Klare Marken. Gemeinsame Engineering-Werte.':'Distinct identities. Shared engineering values.')+'<p>'+(de?'OpenKubes ist ein offenes Projekt der Kubernauts GmbH. Clouds Sky ist Project Supporter und Engineering Contributor. Kubernautic entwickelt anbieterunabhängige Kubernetes-Services mit einer eigenständigen Vision für KI-gestützten Betrieb. Die Kubernauts GmbH betreibt die Kubernautic-Website.':'OpenKubes is an open project operated by Kubernauts GmbH. Clouds Sky supports it through engineering contributions. Kubernautic is a separate initiative for provider-independent Kubernetes services with a vision for AI-assisted operations. Kubernauts GmbH operates the Kubernautic website.')+'</p>'+a('contact',t.contact,'button')+'</div></section>';
if(page==='managed-services'){
 const services=de?[
 ['Managed Kubernetes','Lifecycle, Updates, Monitoring und abgestimmter Betrieb von Kubernetes-Plattformen.','Individuell vereinbarter Leistungsumfang'],
 ['Managed Sovereign Cloud','Private und hybride Cloud, Bare Metal und Virtualisierung mit klaren Verantwortlichkeiten.','Infrastruktur und Partnerleistungen nach Prüfung'],
 ['Security & Resilience','Hardening, Backup, Wiederherstellung und technische Sicherheitsmaßnahmen.','Schutzziele und Recovery-Ziele nach Vereinbarung'],
 ['Observability & SRE','Monitoring, Logging, Incident Management und kontinuierliche Verbesserung.','Betriebsumfang nach Vereinbarung'],
 ['Applications & Integration','Betrieb ausgewählter Anwendungen, Messaging und Integrationsplattformen.','Anwendungsgrenzen individuell definieren'],
 ['AI Infrastructure','Engineering für private KI, GPU-Infrastruktur und MLOps.','Evaluation und individuelle Projekte']
 ]:[
 ['Managed Kubernetes','Lifecycle, upgrades, monitoring and agreed operations for Kubernetes platforms.','Individually agreed scope'],
 ['Managed Sovereign Cloud','Private and hybrid cloud, bare metal and virtualization with explicit responsibilities.','Infrastructure and partner services subject to review'],
 ['Security & Resilience','Hardening, backup, recovery and technical security controls.','Protection and recovery objectives to be agreed'],
 ['Observability & SRE','Monitoring, logging, incident management and continuous improvement.','Operational scope to be agreed'],
 ['Applications & Integration','Operations for selected applications, messaging and integration platforms.','Application boundaries defined individually'],
 ['AI Infrastructure','Engineering for private AI, GPU infrastructure and MLOps.','Evaluation and individual projects']
 ];
 html=intro('Enterprise Managed Services',de?'Wir entwickeln nicht nur. Wir betreiben, worauf es ankommt.':"We don’t just build. We operate what matters.",de?'Engineering und individuell vereinbarte Managed Services für komplexe IT-Umgebungen – unabhängig, präzise und mit langfristiger Verantwortung.':'Engineering and individually agreed managed services for complex IT environments — independent, precise and focused on long-term responsibility.')+
 '<section class="section"><div class="wrap">'+sectionTitle('Service Portfolio',de?'Ihre Infrastruktur. Unsere Expertise.':'Your infrastructure. Our expertise.',de?'Wir definieren mit Ihnen den passenden Leistungsumfang und die Schnittstellen zu Ihren Teams und Infrastrukturpartnern.':'We define the right scope with you, including responsibilities across your teams and infrastructure partners.')+'<div class="managed-grid">'+services.map((s,i)=>'<article class="managed-card" id="'+managedServiceIds[i]+'" tabindex="-1"><span class="eyebrow">0'+(i+1)+'</span><h3>'+s[0]+'</h3><p>'+s[1]+'</p><small>'+s[2]+'</small>'+a('managed-services/'+managedServiceIds[i],de?s[0]+' entdecken':'Explore '+s[0])+'</article>').join('')+'</div></div></section>'+
 '<section class="section alt"><div class="wrap">'+sectionTitle('Service Lifecycle',de?'Von der Architektur zum Betrieb.':'From architecture to operations.')+listing(de?[
 ['Discover & Assess','Bestandsaufnahme, Risiken und Betriebsreife.'],['Design & Build','Architektur, Implementierung und Migration.'],['Operate & Protect','Vereinbarte Betriebsaufgaben, Support und Schutzmaßnahmen.'],['Optimize & Evolve','Kontinuierliche Verbesserung und Modernisierung.']
 ]:[
 ['Discover & Assess','Inventory, risks and operational readiness.'],['Design & Build','Architecture, implementation and migration.'],['Operate & Protect','Agreed operational tasks, support and safeguards.'],['Optimize & Evolve','Continuous improvement and modernization.']
 ])+'<p class="muted">'+(de?'Servicezeiten, Verantwortlichkeiten und SLAs werden vor Vertragsabschluss individuell abgestimmt.':'Service hours, responsibilities and SLAs are agreed before contracting.')+'</p></div></section>'+cta;
}
const serviceDetails={"managed-sovereign-cloud":{"name":"Managed Sovereign Cloud","en":["Control your infrastructure. Define your independence.","Private and hybrid cloud engineering and agreed operations, with explicit control over infrastructure, data and responsibilities.","Infrastructure assessment|Inventory, dependencies and placement requirements.","Private & hybrid cloud|Design and integration of customer-controlled environments.","Virtualization & bare metal|Compute, networking and storage integration.","Lifecycle & operations|Agreed maintenance, monitoring and change procedures.","Sovereignty & exit|Data location, access, portability and handover requirements.","Migration & modernization|Assessment, migration planning and controlled transition.","Provider capabilities, jurisdiction, contractual obligations and operational coverage are assessed individually. No hosting location or partner availability is guaranteed."],"de":["Ihre Infrastruktur. Ihre Unabhängigkeit.","Private und hybride Cloud-Architekturen und vereinbarte Betriebsleistungen mit klarer Kontrolle über Infrastruktur, Daten und Verantwortlichkeiten.","Infrastruktur-Assessment|Inventar, Abhängigkeiten und Standortanforderungen.","Private & Hybrid Cloud|Architektur und Integration kundengesteuerter Umgebungen.","Virtualisierung & Bare Metal|Integration von Compute, Netzwerk und Storage.","Lifecycle & Betrieb|Vereinbarte Wartung, Monitoring und Change-Prozesse.","Souveränität & Exit|Datenstandort, Zugriff, Portabilität und Übergabe.","Migration & Modernisierung|Assessment, Migrationsplanung und kontrollierter Übergang.","Providerfähigkeiten, Rechtsraum, Vertragsbedingungen und Betriebsumfang werden individuell geprüft. Keine pauschale Standort- oder Partnerzusage."]},"security-resilience":{"name":"Security & Resilience","en":["Engineer for resilience. Prepare for recovery.","Technical security and recovery engineering for enterprise platforms, aligned with agreed protection objectives.","Security assessment|Review architecture, risks and technical controls.","Platform hardening|Configuration baselines, access and network policies.","Vulnerability management|Assessment, prioritization and agreed remediation.","Backup engineering|Scope, retention and backup responsibilities.","Disaster recovery|Restore procedures, exercises and agreed recovery objectives.","Evidence & governance|Change records, technical evidence and audit assistance.","Recovery objectives, coverage and incident responsibilities require qualification. This is not a certification, SOC or compliance guarantee."],"de":["Resilienz entwickeln. Wiederherstellung vorbereiten.","Technisches Security- und Recovery-Engineering für Enterprise-Plattformen auf Basis vereinbarter Schutzziele.","Security Assessment|Architektur, Risiken und technische Kontrollen prüfen.","Platform Hardening|Konfigurationsbaselines, Zugriffs- und Netzwerkregeln.","Schwachstellenmanagement|Bewertung, Priorisierung und vereinbarte Behebung.","Backup Engineering|Umfang, Aufbewahrung und Verantwortlichkeiten.","Disaster Recovery|Restore-Verfahren, Übungen und vereinbarte Wiederherstellungsziele.","Evidence & Governance|Change-Nachweise und technische Audit-Unterstützung.","Recovery-Ziele, Abdeckung und Incident-Verantwortung sind zu qualifizieren. Keine Zertifizierungs-, SOC- oder Compliance-Garantie."]},"observability-sre":{"name":"Observability & SRE","en":["Understand your systems. Improve reliability.","Observability engineering and individually agreed reliability services for distributed platforms and applications.","Metrics & dashboards|Define meaningful signals and operational views.","Logging & tracing|Integrate logs and traces where supported.","Alerting & escalation|Actionable alerts and agreed escalation paths.","Incident & problem management|Triage, root cause analysis and follow-up.","Reliability engineering|Define service indicators, objectives and capacity reviews.","Operational reporting|Review trends, recurring issues and improvement opportunities.","Coverage, retention, SLOs and support hours are defined per engagement. AI-assisted operations are subject to evaluation."],"de":["Systeme verstehen. Zuverlässigkeit verbessern.","Observability Engineering und individuell vereinbarte Reliability Services für verteilte Plattformen und Anwendungen.","Metriken & Dashboards|Aussagekräftige Signale und Betriebsansichten definieren.","Logging & Tracing|Logs und Traces integrieren, soweit unterstützt.","Alerting & Eskalation|Handlungsrelevante Alarme und vereinbarte Eskalationswege.","Incident & Problem Management|Triage, Ursachenanalyse und Nachverfolgung.","Reliability Engineering|Serviceindikatoren, Ziele und Kapazitätsprüfungen definieren.","Operational Reporting|Trends, wiederkehrende Probleme und Verbesserungen bewerten.","Abdeckung, Aufbewahrung, SLOs und Supportzeiten werden individuell vereinbart. KI-gestützte Betriebsfunktionen bedürfen der Evaluation."]},"applications-integration":{"name":"Applications & Integration","en":["Keep critical systems connected.","Engineering and agreed operations for selected enterprise applications, messaging and integration platforms.","Application assessment|Map dependencies, interfaces and operational boundaries.","Messaging & event streaming|Engineering for Kafka, MQTT and enterprise messaging.","Systems integration|APIs, event contracts and integration workflows.","Application lifecycle|Agreed deployments, updates and configuration changes.","Operational visibility|Health signals, message flows and incident triage.","Modernization|Migration planning, decoupling and controlled transitions.","Application ownership, data correctness, licensing and third-party support remain explicitly scoped. No blanket application uptime commitment."],"de":["Geschäftskritische Systeme verbinden.","Engineering und vereinbarter Betrieb ausgewählter Enterprise-Anwendungen, Messaging- und Integrationsplattformen.","Application Assessment|Abhängigkeiten, Schnittstellen und Betriebsgrenzen erfassen.","Messaging & Event Streaming|Engineering für Kafka, MQTT und Enterprise Messaging.","Systems Integration|APIs, Event Contracts und Integrationsabläufe.","Application Lifecycle|Vereinbarte Deployments, Updates und Konfigurationsänderungen.","Operational Visibility|Health-Signale, Nachrichtenflüsse und Incident-Triage.","Modernisierung|Migrationsplanung, Entkopplung und kontrollierte Übergänge.","Anwendungsverantwortung, Datenkorrektheit, Lizenzen und Drittsupport werden ausdrücklich abgegrenzt. Keine pauschale Verfügbarkeitszusage."]},"ai-infrastructure":{"name":"AI Infrastructure","en":["Build the foundations for sovereign AI.","Engineering and evaluation for private AI, GPU-enabled platforms and MLOps, tailored to enterprise requirements.","AI readiness assessment|Workload, data, compute and governance requirements.","GPU infrastructure|Evaluate accelerators, scheduling and resource isolation.","Private AI platforms|Design customer-controlled inference environments.","MLOps & lifecycle|Evaluate deployment, versioning and operational workflows.","Security & data control|Assess access, isolation and data handling.","Observability & capacity|Evaluate resource usage, performance and reliability.","GPU availability, provider integrations, model support and production operations require qualification. Kubernautic AI capabilities remain preview or roadmap where applicable."],"de":["Das Fundament für souveräne KI.","Engineering und Evaluation für private KI, GPU-Plattformen und MLOps nach Enterprise-Anforderungen.","AI Readiness Assessment|Workloads, Daten, Compute und Governance-Anforderungen.","GPU-Infrastruktur|Beschleuniger, Scheduling und Ressourcenisolation evaluieren.","Private AI Platforms|Kundengesteuerte Inferenzumgebungen entwerfen.","MLOps & Lifecycle|Deployment, Versionierung und Betriebsabläufe evaluieren.","Security & Datenkontrolle|Zugriff, Isolation und Datenverarbeitung bewerten.","Observability & Kapazität|Ressourcennutzung, Performance und Zuverlässigkeit evaluieren.","GPU-Verfügbarkeit, Providerintegrationen, Modellunterstützung und Produktionsbetrieb sind zu qualifizieren. Kubernautic-KI-Funktionen bleiben gegebenenfalls Preview oder Roadmap."]}};
const serviceDetail=serviceDetails[page.split('/')[1]];
if(page.startsWith('managed-services/')&&serviceDetail){
 const d=serviceDetail[lang],modules=d.slice(2,8).map(v=>v.split('|'));
 html=intro(serviceDetail.name,d[0],d[1])+'<section class="section"><div class="wrap">'+a('managed-services',de?'Alle Managed Services':'All Managed Services')+'<div class="kube-hero-actions">'+a('contact',de?'Leistungsumfang besprechen':'Discuss your requirements','button')+'</div>'+sectionTitle('Service Portfolio',de?'Leistungen nach Ihrem Bedarf.':'Services designed around your needs.',de?'Individuell zu qualifizierende Leistungsbausteine.':'Service components subject to individual qualification.')+'<div class="managed-grid service-detail-grid">'+modules.map((m,i)=>'<article class="managed-card"><span class="eyebrow">'+String(i+1).padStart(2,'0')+'</span><h3>'+m[0]+'</h3><p>'+m[1]+'</p></article>').join('')+'</div></div></section><section class="section alt"><div class="wrap">'+sectionTitle(de?'Verantwortung & Leistungsumfang':'Responsibility & scope',de?'Klar vereinbart. Nachvollziehbar umgesetzt.':'Clearly agreed. Transparently delivered.')+'<p class="service-scope-note">'+d[8]+'</p>'+listing(de?[['Discover & Assess','Anforderungen, Risiken und Abhängigkeiten erfassen.'],['Design & Agree','Architektur, Leistungsgrenzen und Abnahmekriterien vereinbaren.'],['Implement & Evolve','Vereinbarte Leistungen umsetzen, prüfen und weiterentwickeln.']]:[['Discover & Assess','Identify requirements, risks and dependencies.'],['Design & Agree','Agree architecture, scope and acceptance criteria.'],['Implement & Evolve','Deliver, verify and evolve the agreed services.']])+'</div></section><section class="section"><div class="wrap">'+sectionTitle('Related Services',de?'Weitere Managed Services.':'Explore related services.')+'<div class="pillset">'+managedServiceNames.map((name,i)=>page==='managed-services/'+managedServiceIds[i]?'':a('managed-services/'+managedServiceIds[i],name,'pill')).join('')+'</div></div></section>'+cta;
}
if(page==='managed-services/managed-kubernetes'){
 const earlyAccessCallout='<aside class="kube-early-access" aria-labelledby="kube-early-access-title"><div><h2 id="kube-early-access-title">Kubernautic Early Access</h2><p>'+kubernautic.callout+'</p></div>'+earlyAccessButton+'</aside>';
 const k=({"de":{"title":"Ihr Kubernetes. Ihre Infrastruktur. Unsere Expertise.","lead":"Enterprise Kubernetes Engineering und individuell vereinbarte Betriebsleistungen für komplexe und geschäftskritische IT-Umgebungen.","modules":[["Cluster Lifecycle","Provisionierung, Konfiguration, Node Lifecycle und Upgrades."],["Infrastruktur & Netzwerk","Compute, CNI, Ingress, Load Balancing und Storage."],["Observability","Metriken, Logs, Alerting und Reporting."],["Security & Hardening","RBAC, Network Policies, Hardening und Schwachstellenmanagement."],["Backup & Recovery","Vereinbarte Backup-Umfänge, Restore-Tests und Recovery-Ziele."],["GitOps & Automation","Infrastructure as Code, deklarative Änderungen und kontrollierte Deployments."],["Incident & Problem Management","Triage, Eskalation und Ursachenanalyse."],["Platform Services","Messaging, Identity, Registry und Zertifikate nach Komponentenvereinbarung."],["Governance","Change Controls, technische Nachweise und Audit-Unterstützung."],["AI-assisted Operations","Governed AI und evidenzbasierte Empfehlungen – Roadmap und Evaluation, kein zugesicherter Produktionsservice."]],"packages":[["Essential","Expert Support","Ihr Team betreibt die Plattform. Wir unterstützen mit Architekturberatung, Troubleshooting und Upgrade-Planung."],["Managed","Managed Operations","Wir übernehmen vertraglich vereinbarte Lifecycle-, Monitoring-, Security- und Betriebsaufgaben."],["Enterprise","Mission Critical","Individuell konzipiertes Betriebsmodell mit Governance, Eskalation und möglichen erweiterten Supportzeiten."]],"rows":[["Expert Support & Upgrade-Planung","Vorgesehen","Vorgesehen","Vorgesehen"],["Lifecycle & Upgrade-Ausführung","Optional (Ausführung)","Vorgesehen","Vorgesehen"],["Monitoring, Security & Backup","Optional","Vereinbarter Umfang","Vereinbarter Umfang"],["Service Reporting","Optional","Vorgesehen","Vorgesehen"],["Dedizierter Service Manager","Nicht vorgesehen","Optional","Vorgesehen"],["24/7 Bereitschaft","Nicht vorgesehen","Nach Qualifizierung","Nach Qualifizierung"],["AI-assisted Operations","Roadmap","Roadmap","Roadmap"]],"steps":[["Discover & Assess","Inventar, Versionen, Abhängigkeiten und Betriebsrisiken erfassen."],["Design & Architect","Zielarchitektur, Verantwortlichkeiten und Abnahmekriterien festlegen."],["Build & Migrate","Implementierung, Migration und kontrollierte Übergabe."],["Operate & Protect","Vereinbarte Betriebsaufgaben, Eskalation und Wiederherstellung."],["Optimize & Evolve","Lifecycle-Risiken, Kapazität und Servicequalität kontinuierlich prüfen."]]},"en":{"title":"Your Kubernetes. Your Infrastructure. Our Expertise.","lead":"Enterprise Kubernetes engineering and individually agreed managed operations for complex and business-critical IT environments.","modules":[["Cluster Lifecycle","Provisioning, configuration, node lifecycle and upgrades."],["Infrastructure & Networking","Compute, CNI, ingress, load balancing and storage."],["Observability","Metrics, logs, alerting and reporting."],["Security & Hardening","RBAC, network policies, hardening and vulnerability management."],["Backup & Recovery","Agreed backup scope, restore tests and recovery objectives."],["GitOps & Automation","Infrastructure as code, declarative changes and controlled deployments."],["Incident & Problem Management","Triage, escalation and root cause analysis."],["Platform Services","Messaging, identity, registry and certificates within agreed component scope."],["Governance","Change controls, technical evidence and audit assistance."],["AI-assisted Operations","Governed AI and evidence-driven recommendations — roadmap and evaluation, not a committed production service."]],"packages":[["Essential","Expert Support","Your team operates the platform. We assist with architecture review, troubleshooting and upgrade planning."],["Managed","Managed Operations","We perform contracted lifecycle, monitoring, security and operational tasks."],["Enterprise","Mission Critical","An individually designed operating model with governance, escalation and potential extended support coverage."]],"rows":[["Expert support & upgrade planning","Proposed","Proposed","Proposed"],["Lifecycle & upgrade execution","Optional (execution)","Proposed","Proposed"],["Monitoring, security & backup","Optional","Agreed scope","Agreed scope"],["Service reporting","Optional","Proposed","Proposed"],["Dedicated service manager","Not proposed","Optional","Proposed"],["24/7 coverage","Not proposed","Subject to qualification","Subject to qualification"],["AI-assisted operations","Roadmap","Roadmap","Roadmap"]],"steps":[["Discover & Assess","Inventory, versions, dependencies and operational risks."],["Design & Architect","Agree architecture, responsibilities and acceptance criteria."],["Build & Migrate","Implementation, migration and controlled handover."],["Operate & Protect","Agreed operational tasks, escalation and recovery."],["Optimize & Evolve","Review lifecycle risks, capacity and service quality continuously."]]}})[lang];
 html=intro('Enterprise Managed Kubernetes',k.title,k.lead)+'<section class="section"><div class="wrap">'+a('managed-services',de?'Alle Managed Services':'All Managed Services')+'<div class="kube-hero-actions">'+a('contact',de?'Kubernetes-Plattform besprechen':'Discuss your Kubernetes platform','button')+'</div>'+sectionTitle('Service Portfolio',de?'Ihr Betrieb. Modular gedacht.':'Operations, designed around your needs.',de?'Die folgenden Module bilden den Rahmen für individuell vereinbarte Leistungen.':'These modules form the basis for individually agreed services.')+'<div class="managed-grid kube-modules">'+k.modules.map((m,i)=>'<article class="managed-card"><span class="eyebrow">'+String(i+1).padStart(2,'0')+'</span><h3>'+m[0]+'</h3><p>'+m[1]+'</p></article>').join('')+'</div>'+earlyAccessCallout+'</div></section>'+
 '<section class="section alt"><div class="wrap">'+sectionTitle('Service Packages',de?'Drei mögliche Betriebsmodelle.':'Three possible operating models.',de?'Orientierung für die gemeinsame Leistungsdefinition, keine verbindliche Paket- oder SLA-Zusage.':'A starting point for defining scope together, not a binding package or SLA commitment.')+'<div class="managed-grid kube-packages">'+k.packages.map(p=>'<article class="managed-card"><span class="eyebrow">'+p[1]+'</span><h3>'+p[0]+'</h3><p>'+p[2]+'</p>'+a('contact',de?'Leistungsumfang besprechen':'Discuss scope')+'</article>').join('')+'</div><div class="kube-table-wrap" tabindex="0" role="region" aria-label="'+(de?'Vergleich der Betriebsmodelle':'Operating model comparison')+'"><table class="kube-table"><caption>'+(de?'Vorgesehene Leistungsbausteine':'Proposed service components')+'</caption><thead><tr><th scope="col">'+(de?'Leistung':'Capability')+'</th><th scope="col">Essential</th><th scope="col">Managed</th><th scope="col">Enterprise</th></tr></thead><tbody>'+k.rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="muted">'+(de?'Servicezeiten, SLAs, Recovery-Ziele und Verantwortlichkeiten werden nach technischer und operativer Qualifizierung vertraglich vereinbart.':'Service hours, SLAs, recovery objectives and responsibilities are contracted after technical and operational qualification.')+'</p></div></section>'+
 '<section class="section"><div class="wrap">'+sectionTitle('Technology & Infrastructure',de?'Ihre Plattform. Ihre Wahl.':'Your platform. Your choice.')+'<div class="pillset">'+['Kubernetes','RKE2','OpenShift','OKD','Bare Metal','VMware','OpenStack','Public / Private Cloud','GitOps','Prometheus','Grafana','Kafka'].map(z=>'<span class="pill">'+z+'</span>').join('')+'</div><p class="muted">'+(de?'Technologien zur individuellen Prüfung; keine pauschale Supportmatrix oder Herstellerpartnerschaft.':'Technologies for individual assessment; not a blanket support matrix or vendor partnership.')+'</p></div></section>'+
 '<section class="section alt"><div class="wrap">'+sectionTitle('Service Lifecycle',de?'Von der Bestandsaufnahme zur Weiterentwicklung.':'From assessment to continuous improvement.')+listing(k.steps)+'</div></section>'+cta;
}
if(page==='enterprise')html=intro('Enterprise Engineering','Enterprise Engineering.',de?'Software, Integration, Cloud und Data Engineering – für komplexe Unternehmensumgebungen.':'Software, integration, cloud and data engineering for complex enterprise environments.')+'<section class="section" id="platform-engineering" tabindex="-1"><div class="wrap">'+sectionTitle('What we engineer',de?'Von Architektur bis Betrieb.':'From architecture to operations.')+capHtml+'</div></section><section class="section alt" id="cloud-transformation" tabindex="-1"><div class="wrap">'+sectionTitle('Technology Expertise',de?'Public. Private. Hybrid.':'Public. Private. Hybrid.')+'<div class="pillset">'+['Java','Kotlin','C#','Go','Rust','Python','Node.js','PostgreSQL','Oracle','Kafka','Strimzi','IBM MQ','KubeMQ','MQTT','Kubernetes','VMware vSphere','OpenStack','AWS','Azure','GCP','Terraform','Pulumi','Ansible','Flux','Argo CD','Prometheus','Grafana'].map(z=>'<span class="pill">'+z+'</span>').join('')+'</div><p class="muted" style="margin-top:22px">'+(de?'Cloud Integration & Operations bleibt auch für Bestandskunden Teil unserer Kompetenz.':'Cloud Integration & Operations remains part of our expertise for existing clients.')+'</p></div></section>'+'<section class="section alt" id="technology-landscape" tabindex="-1"><div class="wrap">'+sectionTitle('Technology Landscape',de?'Plattformen, mit denen wir entwickeln.':'Platforms we engineer.')+'<div class="technology-logos">'+[['aws','AWS'],['kubernetes','Kubernetes'],['googlecloud','Google Cloud'],['terraform','Terraform'],['pulumi','Pulumi'],['openstack','OpenStack'],['apachekafka','Apache Kafka'],['vmware','VMware']].map(z=>'<div class="technology-logo">'+techIcon(z[0],z[1])+'<span>'+z[1]+'</span></div>').join('')+'</div><p class="muted">'+(de?'Die dargestellten Marken bezeichnen Technologieerfahrung, keine Herstellerpartnerschaften.':'Technology marks represent engineering experience, not vendor partnerships.')+'</p></div></section>'+project+cta;
if(page==='company')html=intro('Company / Est. 2010',de?'Menschen. Engineering. Verantwortung.':'People. Engineering. Responsibility.',de?'Unabhängig in technologischen Entscheidungen. Präzise in der Umsetzung.':'Independent in technology decisions. Precise in delivery.')+'<section class="section"><div class="wrap grid2"><div>'+label('Our Story')+'<h2>'+ (de?'Seit 2010.':'Since 2010.')+'</h2></div><div><p>'+(de?'Von Enterprise-Portalen über OpenStack und Kubernetes bis zu Event-Driven Systems und AI: Unsere Arbeit verbindet Technologiegenerationen.':'From enterprise portals to OpenStack, Kubernetes, event-driven systems and AI: our work spans technology generations.')+'</p><p>'+(de?'Unabhängig bedeutet für uns vor allem herstellerneutrale Architekturentscheidungen im Interesse unserer Kunden.':'Independence primarily means vendor-neutral architecture decisions in the client’s interest.')+'</p></div></div></section><section class="section company-people-section"><div class="wrap"><div class="company-people-intro">'+label('Our People')+'<h2>'+ (de?'Erfahrung ist menschlich.':'Experience is human.')+'</h2><p class="company-people-subtitle">'+(de?'Engineering ist das, was wir daraus machen.':'Engineering is what we do with it.')+'</p><div class="company-people-copy"><p>'+(de?'Hinter Clouds Sky stehen Engineers, Architekten und Problemlöser mit langjähriger praktischer Erfahrung in Enterprise Software, Cloud-Plattformen und komplexer Systemintegration.':'Behind Clouds Sky are engineers, architects and problem-solvers with years of hands-on experience in enterprise software, cloud platforms and complex systems integration.')+'</p><p>'+(de?'Von Enterprise-Anwendungen über Cloud Native und Kubernetes bis zu AI: Unsere Expertise wächst mit den Technologien und den Herausforderungen unserer Kunden.':'From enterprise applications to cloud-native platforms, Kubernetes and AI, our expertise evolves with technology and the challenges of our customers.')+'</p><p>'+(de?'Wir verbinden Architekturdenken mit pragmatischem Engineering, hinterfragen Annahmen und übernehmen Verantwortung, bis Systeme in der Praxis funktionieren.':'We combine architectural thinking with practical engineering, challenge assumptions and take responsibility until systems work in the real world.')+'</p></div></div><div class="company-people-capabilities">'+[[de?'Architecture & Engineering':'Architecture & Engineering','Enterprise Software · Cloud · Platforms'],['Systems & Integration','Kubernetes · Event-Driven · Distributed Systems'],['AI & Emerging Technology','AI Engineering · Automation · Research'],['Ownership & Delivery','Independent Thinking · Long-Term Responsibility']].map(r=>'<div class="company-people-capability"><strong>'+r[0]+'</strong><small>'+r[1]+'</small></div>').join('')+'</div><p class="company-people-signature">WE DO.</p></div></section>'+dna+cta;
if(page==='work')html=intro('Selected Work',de?'Engineering in der Praxis.':'Engineering in practice.',de?'Erfahrungen und technische Fähigkeiten aus verschiedenen Branchen – ohne Rückschlüsse auf einzelne Kundenprojekte.':'Engineering experience and technical capabilities across sectors, without revealing individual client engagements.')+'<section class="section"><div class="wrap">'+sectionTitle(de?'Unsere Branchen':'Our industries',de?'Technologien verstehen. Branchen verbinden.':'Technical depth. Cross-industry experience.')+'<div class="case-features"><article class="case-feature"><span class="eyebrow">AUTOMOTIVE · MOBILITY</span><h3>'+(de?'Souveräne Cloud- und Plattformarchitekturen.':'Sovereign cloud and platform architecture.')+'</h3><p>'+(de?'Kubernetes, Cloud-Migration, DevOps und zuverlässige Softwareplattformen für komplexe Entwicklungslandschaften.':'Kubernetes, cloud migration, DevOps and dependable software platforms for complex development environments.')+'</p></article><article class="case-feature"><span class="eyebrow">INDUSTRY · LOGISTICS</span><h3>'+(de?'Integration und Event-Driven Systems.':'Integration and event-driven systems.')+'</h3><p>'+(de?'Messaging, industrielle Schnittstellen, IoT, Observability und Plattformbetrieb als allgemeine Engineering-Kompetenzen.':'Messaging, industrial interfaces, IoT, observability and platform operations as general engineering capabilities.')+'</p></article><article class="case-feature"><span class="eyebrow">LIFE SCIENCES · ENTERPRISE</span><h3>'+(de?'Enterprise-Anwendungen und Integration.':'Enterprise applications and integration.')+'</h3><p>'+(de?'Geschäftsanwendungen, APIs, Datenintegration und langlebige Softwarearchitekturen.':'Business applications, APIs, data integration and durable software architectures.')+'</p></article><article class="case-feature"><span class="eyebrow">FINANCE · ENERGY</span><h3>'+(de?'Verlässliche Systeme für anspruchsvolle Umgebungen.':'Dependable systems for demanding environments.')+'</h3><p>'+(de?'Cloud Native Engineering, Automatisierung und Systemintegration mit Fokus auf Wartbarkeit und langfristige Verantwortung.':'Cloud-native engineering, automation and systems integration focused on maintainability and long-term responsibility.')+'</p></article></div><p class="muted">'+(de?'Die genannten Methoden und Technologien beschreiben unsere allgemeine Expertise; sie sind keine Offenlegung konkreter Kundeninstallationen oder Geschäftsbeziehungen.':'Methods and technologies describe our general expertise, not disclosures about individual customer systems or relationships.')+'</p></div></section>'+cta;
if(page==='method')html=intro('Engineering Method',de?'Architektur beginnt mit Verstehen.':'Architecture starts with understanding.',de?'Requirements, Contracts, ADRs und überprüfbare Engineering-Ergebnisse.':'Requirements, contracts, ADRs and verifiable engineering outcomes.')+'<section class="section"><div class="wrap">'+sectionTitle('Our Process',de?'Vom Verstehen zur Evidenz.':'From understanding to evidence.')+listing((de?[['Understand','Anforderungen und vorhandene Systeme verstehen.'],['Architect','Capabilities, Contracts und ADRs klären.'],['Engineer','Passende Implementierung entwickeln und integrieren.'],['Verify','Tests, Reviews und Observability nutzen.'],['Evolve','Langfristig betreiben und gezielt weiterentwickeln.']]:[['Understand','Explore requirements and existing systems.'],['Architect','Define capabilities, contracts and ADRs.'],['Engineer','Build and integrate the right implementation.'],['Verify','Use tests, reviews and observability.'],['Evolve','Operate and improve over time.']]))+'</div></section>'+'<section class="section"><div class="wrap"><div class="dark">'+label('Evidence')+'<h2>Contracts. ADRs. Evidence.</h2><p>'+(de?'Die öffentlich dokumentierte OpenKubes Platform Engineering Method ist ein konkretes Beispiel dieser Denkweise, nicht die historische Methode jedes früheren Kundenprojekts.':'The public OpenKubes Platform Engineering Method is one example of this approach, not a claim about every historical engagement.')+'</p><div class="method-links"><a class="button secondary" href="'+url('architecture-decisions')+'">'+(de?'ADR-Beispiel lesen':'Read the ADR example')+' ↗</a><a class="button secondary" target="_blank" rel="noopener" href="https://github.com/openkubes/openkubes/blob/main/docs/platform-engineering-method.md">OpenKubes Method ↗</a></div></div></div></section>'+cta;
const autonomyInsightRoute = 'insights/autonomy-in-kubernetes-operations';
const autonomyInsightTitle = de ? "Autonomie braucht Nachweise." : "Autonomy needs evidence.";
const autonomyInsightSummary = de
  ? "Was OpenKubes für L1–L3 demonstriert hat und welche Nachweise eine Betriebsmaßnahme für den Produktionseinsatz braucht."
  : "What OpenKubes demonstrated for L1–L3 and what it takes to qualify a specific operational action for production.";
if (page === autonomyInsightRoute) {
  const perspective = de ? `
    <div class="article-lede"><p>Engineering-Perspektive von Clouds Sky auf <a href="https://openkubes.org/blog/autonomie-wird-nicht-versprochen-sondern-verdient/">Arash Kaffamaneshs OpenKubes-Original „Autonomie wird nicht versprochen, sondern verdient.“</a> vom 16. Dezember 2026.</p></div>
    <p>Kubernetes versucht, den gewünschten Zustand wiederherzustellen. Ein Neustart kann Symptome beseitigen, während die Ursache bestehen bleibt. Für Betriebsteams zählt, welche Belege eine Maßnahme stützen und wer sie unter welchen Bedingungen ausführen darf. Die Architektur trennt Analyse, Autorisierung, Ausführung und Verifikation.</p>
    <h2>Was bereits demonstriert wurde</h2>
    <p><strong>L1 – Empfehlen in einem synthetischen Szenario.</strong> Die öffentliche Ask-OKAI-Demo zeigt eine evidenzgestützte Analyse in einer simulierten Umgebung. Bei fehlenden oder widersprüchlichen Belegen kann das System begründet auf eine Empfehlung verzichten. <a href="https://github.com/openkubes/ok-console/blob/4ef57a4d23075ee5ade5ebe863129a674aef6e35/docs/development/OKAI-QUICKSTART.md#set-up-the-public-mock">Synthetische Ask-OKAI-Demo</a></p>
    <p><strong>L2 – Ausführen nach Einzelfreigabe im Kubernetes-Lab.</strong> Eine deterministische Policy prüft den Reparaturvorschlag. Ein Mensch gibt genau diese Aktion frei. Die Ausführung verwendet eine eigene, eng begrenzte Identität. Die anschließende Verifikation erfolgt lesend. <a href="https://github.com/openkubes/ok-console/blob/main/demos/wjax-2026/TUTORIAL.md">WJAX-Lab-Tutorial</a></p>
    <p><strong>L3 – Vorab begrenzte Ausführungsbefugnis im Forschungsprototyp.</strong> Die Operational Authority Control Plane prüft Aktionen gegen deterministische Policies und eng begrenzte, vorab erteilte Mandate. Eine unabhängige Identität bezeugt das Ergebnis. Menschen setzen Grenzen, überwachen und können eingreifen. Das Team hat den Prototyp in kontrollierten Kubernetes-Tests und Recovery-Szenarien erprobt. <a href="https://github.com/openkubes/openkubes/blob/4dda5d1721bfe8af3be64c72b45b162e38ff5fcc/research/ok-control-plane/README.md">Operational Authority Control Plane</a></p>
    <h2>Was Produktionsqualifikation verlangt</h2>
    <p>Die Nachweise für L1–L3 gelten für die beschriebenen Szenarien. <strong>Die Qualifizierung autonomer Eingriffe für konkrete Produktionsumgebungen von Kunden steht aus.</strong> Das Kubernautic Autonomy Model beschreibt L0–L4 als Architektur- und Qualifikationsmodell. Die Freigabe gilt jeweils für eine Fehlerklasse, eine Maßnahme und einen konkreten Ausführungskontext.</p>
    <img src="${root}assets/insights/kubernautic-autonomy-model-de.svg" width="760" height="384" loading="lazy" decoding="async" style="max-width:100%;height:auto" alt="Kubernautic Autonomy Model mit fünf Stufen von L0 Beobachten bis L4 Parameter anpassen, qualifiziert je Fehlerklasse, Maßnahme und Ausführungskontext.">
    <p>Für einen Produktionseinsatz braucht es insbesondere unabhängige Testfälle und Negativtests, einen definierten Wirkungsradius, einen sicheren Rückweg, überprüfte Serviceziele nach der Ausführung und die auditierbare Freigabe der exakten Regelversion. Im Shadow Mode lässt sich auswerten, was eine Regel empfohlen hätte. Ob die Maßnahme wirkt, zeigen kontrollierte Tests und freigegebene Ausführungen. Schlägt die Verifikation fehl, wird die Ausführungsbefugnis ausgesetzt, bis die Regel erneut qualifiziert ist.</p>
    <h2>Wie die Initiativen zusammenhängen</h2>
    <p>Clouds Sky unterstützt OpenKubes durch Engineering-Beiträge. Kubernautic ist eine eigenständige Produktinitiative. Die Early-Access-Sandbox zeigt kontrollierte, lesende Beobachtung synthetischer Workloads auf realen Kubernetes-Clustern. Managed Dedicated beschreibt ein geplantes Bereitstellungsmodell der Kubernautic-Zielarchitektur.</p>
    <p><a class="text-link" href="https://openkubes.org/blog/autonomie-wird-nicht-versprochen-sondern-verdient/">Den vollständigen Originalbeitrag bei OpenKubes lesen</a></p>
  ` : `
    <div class="article-lede"><p>A Clouds Sky engineering perspective based on <a href="https://openkubes.org/blog/autonomy-is-earned-not-promised/">Arash Kaffamanesh’s OpenKubes original, “Autonomy Is Earned, Not Promised.”</a> of December 16, 2026.</p></div>
    <p>Kubernetes tries to restore the desired state. A restart can clear a symptom while its cause persists. Operations teams need to know what evidence supports an action and who can execute it under which conditions. The architecture separates analysis, authorization, execution and verification.</p>
    <h2>What has been demonstrated</h2>
    <p><strong>L1 – Recommendations in a synthetic scenario.</strong> The public Ask OKAI demo illustrates evidence-backed analysis in a simulated environment. The system can explain why it withholds a recommendation when evidence is missing or contradictory. <a href="https://github.com/openkubes/ok-console/blob/4ef57a4d23075ee5ade5ebe863129a674aef6e35/docs/development/OKAI-QUICKSTART.md#set-up-the-public-mock">Synthetic Ask OKAI demo</a></p>
    <p><strong>L2 – Execution after individual approval in a Kubernetes lab.</strong> A deterministic policy checks the proposed repair. A human approves that specific action. Execution uses a separate, narrowly scoped identity. The subsequent verification is read-only. <a href="https://github.com/openkubes/ok-console/blob/main/demos/wjax-2026/TUTORIAL.md">WJAX lab tutorial</a></p>
    <p><strong>L3 – Pre-authorized, bounded execution authority in a research prototype.</strong> The Operational Authority Control Plane checks actions against deterministic policies and narrowly scoped standing mandates. An independent identity witnesses the result. People set limits, supervise and can intervene. The team tested the prototype in controlled Kubernetes and recovery scenarios. <a href="https://github.com/openkubes/openkubes/blob/4dda5d1721bfe8af3be64c72b45b162e38ff5fcc/research/ok-control-plane/README.md">Operational Authority Control Plane</a></p>
    <h2>What production qualification requires</h2>
    <p>The L1–L3 evidence applies to the scenarios described above. <strong>Qualification of autonomous interventions for specific customer production environments remains pending.</strong> The Kubernautic Autonomy Model uses L0–L4 as an architecture and qualification model. Each approval applies to a failure class, an action and a specific execution context.</p>
    <img src="${root}assets/insights/kubernautic-autonomy-model-en.svg" width="760" height="384" loading="lazy" decoding="async" style="max-width:100%;height:auto" alt="Kubernautic Autonomy Model with five levels from L0 Observe to L4 Tune parameters, qualified per failure class, action and execution context.">
    <p>Production use calls for independent test cases and negative tests, a defined blast radius, a safe rollback, verification of service objectives after execution, and auditable approval of the exact rule version. Shadow mode captures what a rule would have recommended. Controlled tests and approved executions establish whether an intervention works. If verification fails, execution authority is suspended until the rule is requalified.</p>
    <h2>How the initiatives relate</h2>
    <p>Clouds Sky supports OpenKubes through engineering contributions. Kubernautic is a separate product initiative. Its Early Access Sandbox demonstrates controlled, read-only observation of synthetic workloads on real Kubernetes clusters. Managed Dedicated describes a planned deployment model in Kubernautic’s target architecture.</p>
    <p><a class="text-link" href="https://openkubes.org/blog/autonomy-is-earned-not-promised/">Read the complete original on OpenKubes</a></p>
  `;
  html = intro('Insights / Platform Engineering', autonomyInsightTitle, autonomyInsightSummary)
    + '<section class="section"><article class="wrap insight-article">' + perspective
    + a('insights', de ? 'Alle Insights' : 'All Insights') + '</article></section>';
}
if (page === 'insights') {
  const visual = '<div class="autonomy-visual-track"><span></span><span></span><span></span><span></span></div>';
  const insightCards = [
    {
      topic: 'PLATFORM ENGINEERING', title: autonomyInsightTitle, description: autonomyInsightSummary,
      route: autonomyInsightRoute, visualClass: 'visual-autonomy', visual,
    },
    {
      topic: 'ARCHITECTURE', title: 'Architecture Decisions in Practice.',
      description: de ? 'ADRs, Contracts und Engineering Evidence an einem konkreten Beispiel.' : 'ADRs, contracts and engineering evidence through a practical example.',
      route: 'architecture-decisions', visualClass: 'visual-2',
    },
    {
      topic: 'INTEGRATION', title: 'Event-Driven Architecture: Beyond Messaging.',
      description: de ? 'Delivery Semantics, Idempotenz, Replay und Fault Handling.' : 'Delivery semantics, idempotency, replay and fault handling.',
      route: 'event-driven-architecture', visualClass: 'visual-3',
    },
  ];
  const cards = insightCards.map(card => '<article><div class="card-visual ' + card.visualClass
    + '" aria-hidden="true">' + (card.visual ?? '') + '</div><div class="insight-card-copy">'
    + label(card.topic) + '<h2>' + card.title + '</h2><p>' + card.description + '</p>'
    + a(card.route, de ? 'Artikel lesen' : 'Read article') + '</div></article>').join('');
  html = intro('Insights & Research', 'Engineering Perspectives.', de ? 'Wenige Themen. Technische Tiefe.' : 'Fewer topics. Real technical depth.')
    + '<section class="section"><div class="wrap"><div class="article-list">' + cards + '</div><div class="insight-future"><h3>'
    + (de ? 'Weitere Forschungsthemen' : 'Further research areas') + '</h3>' + listing(articles.slice(2))
    + '<p class="muted">' + (de ? 'Diese Themen sind in Vorbereitung und noch keine veröffentlichten Fachartikel.'
      : 'These topics are in preparation and are not yet published long-form articles.') + '</p></div></div></section>' + cta;
}
if(page==='architecture-decisions')html=intro('Insights / Architecture','Architecture Decisions in Practice.',de?'Wie Requirements, Contracts, ADRs und überprüfbare Ergebnisse die Architektur komplexer Systeme langfristig tragfähig machen.':'How requirements, contracts, ADRs and verifiable outcomes create architecture that remains maintainable over time.')+'<section class="section"><div class="wrap insight-article"><div class="article-lede"><span class="eyebrow">ENGINEERING PERSPECTIVE · ARCHITECTURE</span><p>'+(de?'Eine Architekturentscheidung ist erst dann hilfreich, wenn Teams wissen, warum sie getroffen wurde, was sie begrenzt und wie ihre Wirkung geprüft wird.':'An architecture decision is useful only when teams know why it was made, what it constrains and how its impact is verified.')+'</p></div><h2>'+(de?'Entscheidungen statt Diagramme verwalten.':'Manage decisions, not just diagrams.')+'</h2><p>'+(de?'Architekturdiagramme zeigen, wie ein System aussieht. Sie erklären selten, warum eine bestimmte Integrationsform, Cloud-Grenze oder Sicherheitskontrolle gewählt wurde. Genau hier setzen Architecture Decision Records (ADRs) an: Sie dokumentieren Kontext, Alternativen, Entscheidung und Konsequenzen in einer nachvollziehbaren Form.':'Architecture diagrams show system structure but rarely explain why a particular integration pattern, cloud boundary or security control was chosen. Architecture Decision Records (ADRs) capture context, alternatives, decisions and consequences in a traceable format.')+'</p><h2>'+(de?'Die Kette von Bedarf zu Evidenz.':'From requirement to evidence.')+'</h2><div class="method-steps"><div>01 <b>Requirements</b><small>'+(de?'Geschäftliche und technische Ziele, Randbedingungen, Failure Modes.':'Business and technical goals, constraints and failure modes.')+'</small></div><div>02 <b>Capabilities</b><small>'+(de?'Welche Fähigkeit wird benötigt, wer trägt Verantwortung?':'What capability is required and who owns it?')+'</small></div><div>03 <b>Contracts & ADRs</b><small>'+(de?'Schnittstellen, Sicherheitsgrenzen und dokumentierte Trade-offs.':'Interfaces, security boundaries and documented trade-offs.')+'</small></div><div>04 <b>Implementation</b><small>'+(de?'Code und Infrastruktur setzen den vereinbarten Vertrag um.':'Software and infrastructure implement the agreed contract.')+'</small></div><div>05 <b>Evidence</b><small>'+(de?'Tests, Deployments und Telemetrie zeigen, ob er eingehalten wird.':'Tests, deployments and telemetry establish whether the contract holds.')+'</small></div></div><h2>'+(de?'Ein vereinfachtes ADR-Beispiel.':'An illustrative ADR.')+'</h2><div class="article-example"><strong>ADR-014 — Event Integration via explicit contracts</strong><p>'+(de?'Kontext: Mehrere Systeme benötigen dieselben Geschäftsvorgänge. Direkte Punkt-zu-Punkt-Aufrufe erhöhen die Kopplung. Entscheidung: Ereignisverträge mit versionierten Schemas, eindeutigem Ownership und definierten Retry- und Fehlerregeln verwenden. Konsequenz: Zusätzliche Schema- und Observability-Governance, dafür klarere Integrationsgrenzen.':'Context: Several systems consume the same business events. Point-to-point calls create coupling. Decision: introduce versioned event contracts with clear ownership and defined retry and failure policies. Consequence: stronger schema and observability governance, but clearer system boundaries.')+'</p><small>'+(de?'Didaktisches Beispiel, kein kundenspezifisches Original-ADR.':'Illustrative example, not a real customer ADR.')+'</small></div><h2>'+(de?'Fünf Leitfragen für jedes Architekturreview.':'Five questions for every architecture review.')+'</h2><p>'+(de?'Wer besitzt den Contract? Was geschieht beim Ausfall einer Abhängigkeit? Welche Annahmen sind messbar? Wie lassen sich Entscheidungen rückgängig machen? Welcher Nachweis bestätigt die gewünschte Qualität?':'Who owns the contract? What happens when a dependency fails? Which assumptions are measurable? How can a decision be reversed? What evidence demonstrates the expected quality?')+'</p><p>'+(de?'Die OpenKubes Platform Engineering Method ist ein veröffentlichtes Beispiel einer solchen Vorgehensweise.':'The public OpenKubes Platform Engineering Method is one example of this approach.')+'</p><a class="text-link" href="https://github.com/openkubes/openkubes/blob/main/docs/platform-engineering-method.md" target="_blank" rel="noopener noreferrer">Platform Engineering Method ↗</a></div></section>'+cta;
if(page==='event-driven-architecture')html=intro('Insights / Integration','Event-Driven Architecture: Beyond Messaging.',de?'Ein Message Broker macht noch keine resiliente Architektur. Entscheidend sind Verträge, Fehlerszenarien und das Verhalten unter Last.':'A message broker alone does not create a resilient architecture. Contracts, failure scenarios and load behavior matter more.')+'<section class="section"><div class="wrap insight-article"><div class="article-lede"><span class="eyebrow">ENGINEERING PERSPECTIVE · INTEGRATION</span><p>'+(de?'Kafka, MQTT und Enterprise Messaging helfen beim Austausch von Daten. Zuverlässige Integration entsteht aber erst durch definierte Semantik von Produzenten, Konsumenten und Betriebsprozessen.':'Kafka, MQTT and enterprise messaging transport data. Reliable integration emerges from explicitly defined producer, consumer and operational semantics.')+'</p></div><h2>'+(de?'Ein Event ist ein Vertrag.':'An event is a contract.')+'</h2><p>'+(de?'Ein gutes Ereignis beschreibt einen abgeschlossenen Sachverhalt und besitzt ein klares Schema, einen fachlichen Owner und Versionierungsregeln. Konsumenten sollten unabhängig arbeiten können, ohne versteckte Synchronisationsannahmen.':'A well-designed event represents a completed fact with a clear schema, business owner and versioning policy. Consumers should operate independently without hidden synchronous assumptions.')+'</p><h2>'+(de?'Delivery Semantics bewusst gestalten.':'Design delivery semantics deliberately.')+'</h2><div class="method-steps"><div><b>Ordering</b><small>'+(de?'Reihenfolge ist oft nur innerhalb eines Schlüssels oder einer Partition garantiert.':'Ordering is often guaranteed only within a key or partition.')+'</small></div><div><b>Idempotency</b><small>'+(de?'Wiederholte Zustellung darf Geschäftsprozesse nicht doppelt ausführen.':'Repeated delivery must not duplicate business effects.')+'</small></div><div><b>Retries & DLQ</b><small>'+(de?'Backoff, Quarantäne und Replay müssen fachlich nachvollziehbar sein.':'Backoff, quarantine and replay must be operationally understood.')+'</small></div><div><b>Observability</b><small>'+(de?'Lag, Durchsatz, Fehlerquoten und End-to-End-Korrelation prüfen.':'Monitor lag, throughput, failures and end-to-end correlation.')+'</small></div><div><b>Security</b><small>'+(de?'Identität, Berechtigungen und Verschlüsselung end-to-end planen.':'Plan identity, permissions and encryption end to end.')+'</small></div></div><h2>'+(de?'Broker-Wahl folgt dem Use Case.':'Choose the broker for the workload.')+'</h2><p>'+(de?'Kafka eignet sich für verteilte Event-Streams, Replay und mehrere unabhängige Konsumenten. MQTT adressiert leichtgewichtige Publish/Subscribe-Kommunikation, etwa im industriellen IoT. Klassische Enterprise-Messaging-Systeme unterstützen bestehende Transaktions- und Integrationsmuster. Eine Plattform kann mehrere dieser Protokolle benötigen; ein universeller Broker ist selten die Architekturantwort.':'Kafka supports distributed event streams, replay and independent consumers. MQTT serves lightweight publish/subscribe use cases such as industrial IoT. Enterprise messaging remains relevant for existing transaction and integration patterns. A platform can require more than one protocol; one universal broker is rarely the architectural answer.')+'</p><h2>'+(de?'Failure-first Engineering.':'Engineer for failure first.')+'</h2><div class="article-example"><strong>'+(de?'Prüfszenario: Consumer-Neustart während einer Wiederzustellung':'Test scenario: consumer restart during redelivery')+'</strong><p>'+(de?'Ein Consumer verarbeitet ein Event und stürzt vor der Bestätigung ab. Beim Neustart wird dieselbe Nachricht erneut geliefert. Erst ein idempotenter Verarbeitungspfad, korrekte Commit-Grenzen und nachvollziehbare Telemetrie verhindern unbeabsichtigte Seiteneffekte.':'A consumer processes an event but crashes before acknowledging it. The message is delivered again after restart. Idempotent handling, correct commit boundaries and observable processing are needed to prevent unintended side effects.')+'</p></div><p>'+(de?'Diese Prinzipien prägen unsere Arbeit mit Kafka, Strimzi, IBM MQ, KubeMQ und MQTT-Systemen. Die konkrete Zielarchitektur wird stets aus Anforderungen und Betriebsbedingungen abgeleitet.':'These principles inform our engineering with Kafka, Strimzi, IBM MQ, KubeMQ and MQTT. Each architecture must be derived from its requirements and operating conditions.')+'</p></div></section>'+cta;
if(page==='contact')html=intro(t.contact,t.cta,t.ctas)+'<section class="section"><div class="wrap contact contact-direct"><div><h2>'+(de?'Sprechen wir.':'Let’s talk.')+'</h2><p>'+(de?'Schreiben Sie uns direkt oder vereinbaren Sie ein persönliches Gespräch.':'Write to us directly or schedule a conversation.')+'</p><p><strong>Clouds Sky GmbH</strong><br>Im Mediapark 4c<br>50670 Köln</p><p><a href="tel:+4922137990680">+49 221 379 90 680</a><br><a href="mailto:support@cloudssky.com">support@cloudssky.com</a></p><a class="button" href="mailto:support@cloudssky.com?subject='+encodeURIComponent(de?'Projektanfrage':'Project inquiry')+'">'+(de?'E-Mail schreiben':'Send an email')+' ↗</a></div>'+(bookingUrl?'<div class="booking-option"><span class="eyebrow">'+(de?'Direkt ins Gespräch':'Let’s connect')+'</span><h2>'+(de?'Gesprächstermin buchen.':'Book a conversation.')+'</h2><p>'+(de?'Wählen Sie einen freien Termin über unseren externen Kalender. Calendly wird erst geöffnet, wenn Sie auf den Link klicken.':'Select a convenient time via our external calendar. Calendly opens only after you click the link.')+'</p><a class="button secondary" href="'+bookingUrl+'" target="_blank" rel="noopener noreferrer">'+(de?'Gesprächstermin buchen':'Book a call')+' ↗</a></div>':'')+'</div></section>';
if(page==='imprint')html=intro('Editorial Information',t.imprint,'Clouds Sky GmbH')+(de?"<section class=\"section\"><div class=\"wrap legal\"><span class=\"eyebrow\">Editorial Information</span><h2>Verantwortlich für den Inhalt dieser Webseite</h2><p><strong>Angaben gemäß § 5 DDG</strong></p><h3>Betreiber und Kontakt</h3><p><strong>Clouds Sky GmbH</strong><br>Im Mediapark 4c<br>50670 Köln<br>Deutschland<br>Tel.: <a href=\"tel:+4922137990680\">+49 221 379 90 680</a><br><a href=\"mailto:support@cloudssky.com\">support@cloudssky.com</a></p><h3>Geschäftsführer</h3><p>Stephan Hartmann<br>Arash Kaffamanesh F.v.G.u.v.S</p><h3>Handelsregister und Steuerdaten</h3><p>Registergericht: Amtsgericht Köln<br>Registernummer: <strong>HRB 70999</strong><br>USt-IdNr.: <strong>DE815247371</strong><br>Steuernummer: <strong>215/5808/2975</strong></p><h3>Urheberrecht und Marken</h3><p>Die auf dieser Website veröffentlichten Inhalte unterliegen den jeweils geltenden Urheber- und Kennzeichenrechten. Die Rechte an genannten Marken liegen bei ihren jeweiligen Inhabern.</p><h3>Externe Links</h3><p>Unsere Website enthält Links auf externe Angebote. Für deren Inhalte sind die jeweiligen Anbieter verantwortlich. Gesetzliche Rechte und Pflichten bleiben unberührt.</p><h3>Datenschutz</h3><p>Informationen über die Verarbeitung personenbezogener Daten finden Sie in unserer <a href=\"../privacy/\">Datenschutzerklärung</a>.</p></div></section>":"<section class=\"section\"><div class=\"wrap legal\"><span class=\"eyebrow\">Editorial Information</span><h2>Operator and contact details</h2><p><strong>Information under Section 5 of the German Digital Services Act (DDG)</strong></p><h3>Operator</h3><p><strong>Clouds Sky GmbH</strong><br>Im Mediapark 4c<br>50670 Köln, Germany<br>Phone: <a href=\"tel:+4922137990680\">+49 221 379 90 680</a><br><a href=\"mailto:support@cloudssky.com\">support@cloudssky.com</a></p><h3>Managing directors</h3><p>Stephan Hartmann<br>Arash Kaffamanesh F.v.G.u.v.S</p><h3>Commercial register and tax identifiers</h3><p>Registration court: Amtsgericht Köln<br>Commercial register: <strong>HRB 70999</strong><br>VAT ID: <strong>DE815247371</strong><br>Tax number: <strong>215/5808/2975</strong></p><h3>Copyright and trademarks</h3><p>Materials on this website are subject to applicable intellectual property and trademark rights. Trademarks mentioned belong to their respective owners.</p><h3>External links</h3><p>This site links to third-party sites operated by their respective providers. Applicable statutory rights and obligations remain unaffected.</p><h3>Privacy</h3><p>For information about how personal data is handled, please see our <a href=\"../privacy/\">Privacy Notice</a>.</p></div></section>");
if(page==='privacy')html=intro('Legal',t.privacy,'Clouds Sky GmbH')+(de?"<section class=\"section\"><div class=\"wrap legal privacy-content\"><p class=\"legal-intro\">Informationen gemäß Art. 13 DSGVO über die Datenverarbeitung auf dieser Website.</div><h2>1. Verantwortliche Stelle</h2><div class=\"privacy-body\">Verantwortlich für die Verarbeitung personenbezogener Daten im Zusammenhang mit dieser Website ist:<p><strong>Clouds Sky GmbH</strong><br>Im Mediapark 4c<br>50670 Köln, Deutschland<br><a href=\"mailto:support@cloudssky.com\">support@cloudssky.com</a><br><a href=\"tel:+4922137990680\">+49 221 379 90 680</a></p>Datenschutzanfragen können Sie an die genannte E-Mail-Adresse richten.</div><h2>2. Hosting, technische Zugriffsdaten und Cloudflare</h2><div class=\"privacy-body\">Unsere Website wird über <strong>GitHub Pages</strong> (GitHub, Inc.) bereitgestellt. Beim Aufruf der Seite werden technisch erforderliche Zugriffsdaten verarbeitet, insbesondere IP-Adresse, Zeitstempel, angeforderte Datei, HTTP-Status und gegebenenfalls Browser- und Geräteinformationen. GitHub dokumentiert ausdrücklich, dass Besucher-IP-Adressen zu Sicherheitszwecken protokolliert werden. Die Verarbeitung erfolgt zur Bereitstellung der Website sowie zur Gewährleistung von Sicherheit und Stabilität (Art. 6 Abs. 1 lit. f DSGVO; berechtigtes Interesse am sicheren und funktionsfähigen Onlineangebot). Weitere Angaben: <a href=\"https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Pages</a> und <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub-Datenschutzhinweise</a>.<p>Für die Domainverwaltung wird <strong>Cloudflare</strong> eingesetzt. Bei einer Konfiguration als „Nur DNS“ beantwortet Cloudflare DNS-Anfragen, während der eigentliche Website-Aufruf unmittelbar an GitHub Pages erfolgt. Sollte für die Website später der Cloudflare-Proxy aktiviert werden, kann Cloudflare auch HTTP-Verbindungsdaten als zwischengeschalteter Dienst verarbeiten. Eine solche Umstellung wird in dieser Erklärung berücksichtigt. Siehe <a href=\"https://developers.cloudflare.com/dns/proxy-status/\" target=\"_blank\" rel=\"noopener noreferrer\">Cloudflare Proxy-Status</a>.</p></div><h2>3. Kontakt über E-Mail</h2><div class=\"privacy-body\">Es gibt auf dieser Website <strong>kein Kontaktformular</strong>. Bei einem Klick auf einen E-Mail-Link öffnet sich Ihr lokal eingerichtetes E-Mail-Programm. Erst wenn Sie eine Nachricht versenden, werden die darin enthaltenen Daten – beispielsweise Name, E-Mail-Adresse und Inhalt – verarbeitet. Wir verwenden diese Daten zur Bearbeitung Ihrer Anfrage, zur Kommunikation und gegebenenfalls zur Anbahnung oder Durchführung einer Geschäftsbeziehung. Rechtsgrundlage ist je nach Inhalt Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche oder vertragliche Maßnahmen) oder Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung geschäftlicher Anfragen). Für die E-Mail-Kommunikation nutzen wir Google Workspace. Die Daten werden entsprechend den technischen und vertraglichen Bedingungen des E-Mail-Dienstes verarbeitet.</div><h2>4. Externe Terminbuchung über Calendly</h2><div class=\"privacy-body\">Auf dieser Website ist ein <strong>externer Link</strong> zu <a href=\"https://calendly.com/cloudssky\" target=\"_blank\" rel=\"noopener noreferrer\">Calendly</a> (Calendly, LLC) enthalten. Es wird auf unserer Website kein Calendly-Widget eingebettet. Erst wenn Sie den Link anklicken, verlassen Sie unsere Website und rufen Calendly auf. Dort können Daten für die Terminbuchung verarbeitet werden; insbesondere eingegebene Kontakt- und Termindaten. Wenn Sie einen Termin mit uns buchen, verwenden wir die übermittelten Buchungsinformationen zur Terminorganisation und Kommunikation, regelmäßig auf Grundlage von Art. 6 Abs. 1 lit. b oder lit. f DSGVO. Weitere Informationen zur Verarbeitung durch Calendly: <a href=\"https://calendly.com/legal/privacy-notice\" target=\"_blank\" rel=\"noopener noreferrer\">Calendly-Datenschutzhinweise</a>.</div><h2>5. Lokale Speicherung, Cookies und Analyse</h2><div class=\"privacy-body\">Die Website setzt nach dem derzeitigen Implementierungsstand <strong>keine eigenen Marketing- oder Analyse-Cookies</strong> ein. Wir verwenden auch keine eingebetteten Drittanbieter-Tracker oder extern geladenen Webfonts. Um die Bestätigung des Datenschutzhinweises zu merken, wird ausschließlich der Eintrag <code>csg-privacy-notice-v1</code> mit dem Wert <code>acknowledged</code> im lokalen Browser-Speicher (<code>localStorage</code>) abgelegt. Dieser dient nur der von Ihnen ausgelösten Speicherung der Hinweisbestätigung. Sie können den Eintrag jederzeit in den Einstellungen Ihres Browsers löschen. Die Speicherung ist für diese Komfortfunktion vorgesehen und dient dem berechtigten Interesse an einer nutzerfreundlichen Darstellung (Art. 6 Abs. 1 lit. f DSGVO).</div><h2>6. Empfänger, Speicherfristen und Übermittlungen in Drittländer</h2><div class=\"privacy-body\">Personenbezogene Daten können im Rahmen der jeweiligen Leistung an technische Dienstleister gelangen: insbesondere GitHub für Website-Hosting, Cloudflare für DNS, Google Workspace für geschäftliche E-Mail sowie – nach einer Buchung – Calendly für Terminorganisation. Wir bewahren Anfragen nur so lange auf, wie dies für die Bearbeitung, eine anschließende Geschäftsbeziehung oder gesetzliche Dokumentations- und Aufbewahrungspflichten erforderlich ist. Daten ohne fortbestehenden Zweck oder gesetzliche Aufbewahrungspflicht werden gelöscht. Für technische Zugriffsprotokolle gelten auch die von den jeweiligen Anbietern festgelegten und dokumentierten Aufbewahrungsregeln.<p>Bei US-amerikanischen Anbietern können personenbezogene Daten in Ländern außerhalb des Europäischen Wirtschaftsraums verarbeitet werden. Die Anbieter erläutern hierfür ihre Rechtsgrundlagen und gegebenenfalls das EU-US Data Privacy Framework oder EU-Standardvertragsklauseln in ihren Datenschutzhinweisen. Informationen zu den konkret eingesetzten Garantien können Sie unter <a href=\"mailto:support@cloudssky.com\">support@cloudssky.com</a> anfordern. Ein bestimmtes Vertrags- oder Zertifizierungsverhältnis wird hiermit nicht zugesichert.</p></div><h2>7. Rechte betroffener Personen</h2><div class=\"privacy-body\">Sie haben im gesetzlichen Umfang Rechte auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen eine Verarbeitung aufgrund berechtigter Interessen (Art. 21). Soweit eine Verarbeitung auf einer Einwilligung beruht, kann diese für die Zukunft widerrufen werden. Zur Wahrnehmung Ihrer Rechte kontaktieren Sie uns bitte unter <a href=\"mailto:support@cloudssky.com\">support@cloudssky.com</a>. Sie haben zudem das Recht auf Beschwerde bei einer Datenschutzaufsichtsbehörde, beispielsweise der <a href=\"https://www.ldi.nrw.de\" target=\"_blank\" rel=\"noopener noreferrer\">Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen</a>.</div><h2>8. Änderungen dieser Erklärung</h2><div class=\"privacy-body\">Wir aktualisieren diese Informationen, wenn sich technische Dienste, Zwecke, Empfänger oder rechtliche Anforderungen wesentlich ändern. Stand: <strong>10. November 2026</strong>.</div></div></section>":"<section class=\"section\"><div class=\"wrap legal privacy-content\"><p class=\"legal-intro\">Information under Article 13 GDPR about processing personal data on this website.</div><h2>1. Data controller</h2><div class=\"privacy-body\">The controller responsible for processing personal data in connection with this website is:<p><strong>Clouds Sky GmbH</strong><br>Im Mediapark 4c<br>50670 Köln, Germany<br><a href=\"mailto:support@cloudssky.com\">support@cloudssky.com</a><br><a href=\"tel:+4922137990680\">+49 221 379 90 680</a></p>Please address privacy requests to the email address above.</div><h2>2. Hosting, technical access data and Cloudflare</h2><div class=\"privacy-body\">The website is delivered through <strong>GitHub Pages</strong> (GitHub, Inc.). When a visitor accesses the site, technically necessary information may be processed, including IP address, access time, requested resources, HTTP status and potentially browser and device details. GitHub explicitly states that visitor IP addresses are logged for security. The purpose is reliable website delivery and operational security, based on legitimate interests under Article 6(1)(f) GDPR. See <a href=\"https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Pages documentation</a> and the <a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\" target=\"_blank\" rel=\"noopener noreferrer\">GitHub Privacy Statement</a>.<p>We use <strong>Cloudflare</strong> for domain DNS management. With DNS-only routing, Cloudflare answers DNS queries while website HTTP requests go directly to GitHub Pages. If Cloudflare proxying is enabled for the website at a later stage, Cloudflare may additionally process HTTP connection data as an intermediary and this notice will be updated accordingly. See <a href=\"https://developers.cloudflare.com/dns/proxy-status/\" target=\"_blank\" rel=\"noopener noreferrer\">Cloudflare proxy status documentation</a>.</p></div><h2>3. Email inquiries</h2><div class=\"privacy-body\">This website has <strong>no contact form</strong>. Clicking an email link opens your own configured email application; we only receive and process message data after you send the email. This may include your name, email address and message content. We use the information to respond, communicate and, where applicable, establish or perform a business relationship. Depending on the context, the legal basis is GDPR Article 6(1)(b) (contractual or pre-contractual steps) or Article 6(1)(f) (legitimate interests in responding to business inquiries). We use Google Workspace for business email, subject to the service provider’s applicable technical and contractual processing arrangements.</div><h2>4. External scheduling through Calendly</h2><div class=\"privacy-body\">The website provides an <strong>external link</strong> to <a href=\"https://calendly.com/cloudssky\" target=\"_blank\" rel=\"noopener noreferrer\">Calendly</a> (Calendly, LLC). No Calendly widget is embedded on our site. Only when you follow the link do you leave our site and visit Calendly, where information necessary for scheduling may be processed, including the contact and booking details you provide. If you book a meeting, we use the details to arrange and communicate about it, generally under Article 6(1)(b) or Article 6(1)(f) GDPR. See the <a href=\"https://calendly.com/legal/privacy-notice\" target=\"_blank\" rel=\"noopener noreferrer\">Calendly Privacy Notice</a>.</div><h2>5. Local storage, cookies and analytics</h2><div class=\"privacy-body\">The current website implementation sets <strong>no first-party marketing or analytics cookies</strong>, embeds no third-party tracking scripts and loads no external web fonts. To remember your dismissal of the privacy notice, your browser stores <code>csg-privacy-notice-v1</code> with value <code>acknowledged</code> in <code>localStorage</code>. It is used only to remember your requested notice preference. You can remove it through your browser settings at any time. The legitimate-interest basis for this convenience feature is GDPR Article 6(1)(f).</div><h2>6. Recipients, retention and international transfers</h2><div class=\"privacy-body\">Data may be handled by service providers as part of providing their services: particularly GitHub for website hosting, Cloudflare for DNS, Google Workspace for business email, and Calendly when you book a meeting. We retain inquiries only while needed to respond, manage any subsequent business relationship or meet applicable legal record-keeping obligations. Information is deleted when neither a purpose nor a legal retention obligation remains. Technical access logs are also subject to the providers’ applicable documented retention rules.<p>US-based providers may process personal data outside the European Economic Area. Their notices describe relevant transfer frameworks, which may include the EU-U.S. Data Privacy Framework or EU standard contractual clauses. You may request information about safeguards actually applied to our services at <a href=\"mailto:support@cloudssky.com\">support@cloudssky.com</a>. We do not assert that a specific agreement or certification has been verified merely by referring to a provider.</p></div><h2>7. Your data protection rights</h2><div class=\"privacy-body\">Subject to applicable conditions, you may request access (Article 15 GDPR), rectification (Article 16), erasure (Article 17), restriction (Article 18), portability (Article 20) and object to legitimate-interest processing (Article 21). Where processing relies on consent, it may be withdrawn for the future. Contact <a href=\"mailto:support@cloudssky.com\">support@cloudssky.com</a> to exercise your rights. You may also complain to a competent supervisory authority, such as the <a href=\"https://www.ldi.nrw.de\" target=\"_blank\" rel=\"noopener noreferrer\">North Rhine-Westphalia Commissioner for Data Protection and Freedom of Information</a>.</div><h2>8. Updates</h2><div class=\"privacy-body\">We update this notice if relevant technical services, processing purposes, recipients or legal requirements change. Last updated: <strong>10 November 2026</strong>.</div></div></section>");
// Links are shared by both navigation layouts. Titles and descriptions are [EN, DE].
const earlyAccessNavTitle = ['Kubernautic Early Access', 'Kubernautic Early Access'];
const navigationGroups = [
  {
    id: 'solutions', title: ['Solutions', 'Lösungen'],
    featured: [
      [kubernautic.earlyAccess, earlyAccessNavTitle,
        ['Kubernetes Anywhere. One AI Platform.', 'Kubernetes überall. Eine KI-Plattform.'], 'okai'],
      ['enterprise', ['Enterprise Engineering', 'Enterprise Engineering'],
        ['Design and build software, systems and platforms for complex enterprise environments.',
          'Software, Systeme und Plattformen für komplexe Unternehmensumgebungen entwickeln.'], 'layers'],
      ['enterprise#cloud-transformation', ['Cloud Transformation', 'Cloud-Transformation'],
        ['Explore our engineering approach to public, private and hybrid cloud.',
          'Unseren Engineering-Ansatz für Public, Private und Hybrid Cloud kennenlernen.'], 'cloud'],
    ],
    groups: [
      { title: ['AI Engineering', 'KI-Engineering'], links: [
        ['home#ai-for-infrastructure', ['AI for Infrastructure', 'KI für Infrastruktur']],
        ['home#infrastructure-for-ai', ['Infrastructure for AI', 'Infrastruktur für KI']],
      ] },
      { title: ['Cloud & platform', 'Cloud & Plattform'], links: [
        ['enterprise#platform-engineering', ['Cloud & Platform Engineering', 'Cloud & Platform Engineering']],
        ['managed-services#managed-sovereign-cloud', ['Sovereign Cloud', 'Souveräne Cloud']],
      ] },
    ],
  },
  {
    id: 'services', title: ['Services', 'Leistungen'],
    featured: [
      ['managed-services', ['Managed Services', 'Managed Services'],
        ['Individually agreed operations for critical infrastructure and applications.',
          'Individuell vereinbarter Betrieb für kritische Infrastruktur und Anwendungen.'], 'operations'],
      ['managed-services/managed-kubernetes', ['Managed Kubernetes', 'Managed Kubernetes'],
        ['Kubernetes engineering, lifecycle management and scoped enterprise operations.',
          'Kubernetes-Engineering, Lifecycle-Management und vereinbarte Betriebsleistungen.'], 'layers'],
    ],
    groups: [
      { title: ['Infrastructure', 'Infrastruktur'], links: [
        ['managed-services/managed-sovereign-cloud', ['Managed Sovereign Cloud', 'Managed Sovereign Cloud']],
        ['managed-services/ai-infrastructure', ['AI Infrastructure', 'KI-Infrastruktur']],
      ] },
      { title: ['Operations & integration', 'Betrieb & Integration'], links: [
        ['managed-services/security-resilience', ['Security & Resilience', 'Sicherheit & Resilienz']],
        ['managed-services/observability-sre', ['Observability & SRE', 'Observability & SRE']],
        ['managed-services/applications-integration', ['Applications & Integration', 'Anwendungen & Integration']],
      ] },
    ],
  },
  {
    id: 'technologies', title: ['Technologies', 'Technologien'],
    featured: [
      ['enterprise#technology-landscape', ['Technology Landscape', 'Technologielandschaft'],
        ['See the cloud platforms, Kubernetes and infrastructure tools we engineer with.',
          'Cloud-Plattformen, Kubernetes und Infrastrukturwerkzeuge aus unserer Engineering-Praxis entdecken.'], 'grid'],
      ['products', ['Products & Platforms', 'Produkte & Plattformen'],
        ['Explore OpenKubes and Kubernautic, two distinct Kubernetes initiatives.',
          'OpenKubes und Kubernautic kennenlernen, zwei eigenständige Kubernetes-Initiativen.'], 'layers'],
    ],
    groups: [{ title: ['Product websites', 'Produktwebsites'], links: [
      ['https://openkubes.org/', ['OpenKubes', 'OpenKubes']],
      ['https://kubernautic.com/', ['Kubernautic', 'Kubernautic']],
      [kubernautic.earlyAccess, earlyAccessNavTitle],
    ] }],
  },
  {
    id: 'insights', title: ['Insights', 'Insights'],
    featured: [
      ['insights', ['Insights & Research', 'Insights & Forschung'],
        ['Engineering perspectives on architecture, integration, data and AI.',
          'Engineering-Perspektiven zu Architektur, Integration, Daten und KI.'], 'book'],
      ['architecture-decisions', ['Architecture Decisions', 'Architekturentscheidungen'],
        ['Make design choices traceable through records, contracts and evidence.',
          'Entwurfsentscheidungen mit ADRs, Verträgen und Belegen nachvollziehbar machen.'], 'document'],
    ],
    groups: [{ title: ['Articles', 'Artikel'], links: [
      [autonomyInsightRoute, ['Autonomy needs evidence.', 'Autonomie braucht Nachweise.']],
      ['event-driven-architecture', ['Event-Driven Architecture', 'Event-Driven Architecture']],
    ] }],
  },
  {
    id: 'company', title: ['Company', 'Unternehmen'],
    featured: [
      ['company', ['About Clouds Sky', 'Über Clouds Sky'],
        ['Meet the independent engineering company behind WE DO.',
          'Das unabhängige Engineering-Unternehmen hinter WE DO. kennenlernen.'], 'company'],
      ['work', ['Industries & Experience', 'Branchen & Erfahrung'],
        ['Explore our experience across industries and enterprise systems.',
          'Unsere Engineering-Erfahrung in verschiedenen Branchen und Unternehmenssystemen kennenlernen.'], 'grid'],
    ],
    groups: [{ title: ['Work with us', 'Zusammenarbeit'], links: [
      ['method', ['Engineering Method', 'Engineering-Methode']],
      ['contact', ['Contact', 'Kontakt']],
    ] }],
  },
];

const navigationIcons = {
  layers: 'M12 3 2 8l10 5 10-5-10-5z M2 12l10 5 10-5 M2 16l10 5 10-5',
  cloud: 'M6 17a4 4 0 0 1-.7-7.9 6.5 6.5 0 0 1 12.5-.8A4.4 4.4 0 0 1 18 17H6z',
  operations: 'M3 12h4l3-7 4 14 3-7h4',
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  book: 'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z M12 6v14',
  document: 'M5 3h9l5 5v13H5z M14 3v5h5 M8 12h8 M8 16h8',
  company: 'M4 21V8l8-5 8 5v13 M2 21h20 M10 21v-5h4v5 M8 10h1 M15 10h1',
};

function navigationText(text) {
  return text[de ? 1 : 0].replaceAll('&', '&amp;');
}

function navigationLink([destination, title, description, icon], group) {
  const external = destination.startsWith('https://');
  const [route, hash] = destination.split('#');
  const href = external ? destination : url(route) + (hash ? '#' + hash : '');
  const attributes = external ? ' target="_blank" rel="noopener noreferrer"' :
    (!hash && page === route ? ' aria-current="page"' : '');
  const serviceLink = group === 'services' ? ' data-service-nav-link' : '';
  const arrow = '<span class="mega-arrow" aria-hidden="true">' + (external ? '↗' : '→') + '</span>';
  if (!icon) return '<a class="mega-link" href="' + href + '"' + attributes + serviceLink + '>' +
    '<span>' + navigationText(title) + '</span>' + (external ? arrow : '') + '</a>';

  const isEarlyAccess = icon === 'okai';
  const iconContent = isEarlyAccess
    ? '<img src="' + root + 'assets/ai-capabilities/okai-signet.svg" alt="" width="24" height="24">'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' +
      navigationIcons[icon] + '"/></svg>';
  return '<a class="mega-feature' + (isEarlyAccess ? ' mega-early-access' : '') + '" href="' + href + '"' +
    attributes + serviceLink + '><span class="mega-icon">' + iconContent + '</span><strong>' +
    navigationText(title) + arrow + '</strong><span class="mega-description">' + navigationText(description) + '</span></a>';
}

function renderMegaMenus(variant) {
  return navigationGroups.map(({ id, title, featured, groups }) => {
    const panelId = variant + '-mega-' + id;
    const active = featured.concat(...groups.map(group => group.links)).some(([destination]) => destination === page);
    const secondary = groups.map((group, index) => {
      const heading = panelId + '-group-' + index;
      return '<div class="mega-group"><p class="mega-group-title" id="' + heading + '">' +
        navigationText(group.title) + '</p><ul aria-labelledby="' + heading + '">' +
        group.links.map(link => '<li>' + navigationLink(link, id) + '</li>').join('') + '</ul></div>';
    }).join('');
    return '<details class="mega-menu" data-mega-menu="' + id + '" name="' + variant + '-site-menus"' +
      (active ? ' data-current-section' : '') + '><summary class="mega-trigger" aria-controls="' + panelId + '">' +
      navigationText(title) + '<span class="mega-chevron" aria-hidden="true"></span></summary>' +
      '<div class="mega-panel" id="' + panelId + '"><div class="mega-featured">' +
      featured.map(link => navigationLink(link, id)).join('') + '</div><div class="mega-groups">' +
      secondary + '</div></div></details>';
  }).join('');
}

function renderSiteHeader() {
  const navLabel = de ? 'Hauptnavigation' : 'Primary navigation';
  const booking = '<a class="button header-booking" href="' + bookingUrl +
    '" target="_blank" rel="noopener noreferrer">' + t.contact + ' <span aria-hidden="true">↗</span></a>';
  const language = '<details class="language-menu" data-language-menu><summary aria-label="' +
    (de ? 'Sprache wählen' : 'Choose language') + '" aria-controls="header-language-options">' +
    '<span class="language-globe" aria-hidden="true">🌐</span>' + lang.toUpperCase() +
    '<span class="mega-chevron" aria-hidden="true"></span></summary>' +
    '<div class="language-options" id="header-language-options">' +
    [['en', 'English'], ['de', 'Deutsch']].map(([locale, name]) =>
      '<a href="' + root + locale + '/' + (page === 'home' ? '' : page + '/') +
      '" lang="' + locale + '" hreflang="' + locale + '"' + (lang === locale ? ' aria-current="page"' : '') +
      '>' + name + (lang === locale ? '<span aria-hidden="true">✓</span>' : '') + '</a>'
    ).join('') + '</div></details>';

  return '<header class="header" data-site-navigation><div class="wrap">' +
    '<a href="' + url('home') + '" class="logo"><img src="' + root +
    'branding/logo/exports/csg-signature-v3-header-light-1200.png" alt="CSG CLOUDS SKY — WE DO." width="176" height="74"></a>' +
    '<nav class="desktop-nav" aria-label="' + navLabel + '">' + renderMegaMenus('desktop') + '</nav>' +
    '<div class="header-actions">' + booking + language +
    '<details class="mobile-menu" data-mobile-menu><summary class="mega-toggle" aria-label="' + navLabel +
    '" aria-controls="mobile-nav"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path class="mega-toggle-bars" d="M3 6h18M3 12h18M3 18h18"/>' +
    '<path class="mega-toggle-close" d="m6 6 12 12M18 6 6 18"/></svg></summary>' +
    '<nav class="mobile-nav" id="mobile-nav" aria-label="' + navLabel + '">' +
    renderMegaMenus('mobile') + '</nav></details></div></div></header>';
}

const cookieNotice='<aside class="privacy-notice" data-privacy-notice aria-label="'+(de?'Datenschutzhinweis':'Privacy notice')+'"><div class="privacy-notice-text"><strong>'+(de?'Datenschutz & Cookies':'Privacy & cookies')+'</strong><p>'+(de?'Wir setzen derzeit keine Analyse- oder Marketing-Cookies ein. Für das Merken dieses Hinweises speichern wir lediglich Ihre Auswahl lokal im Browser.':'We currently use no analytics or marketing cookies. Your acknowledgement of this notice is saved locally in your browser.')+' <a href="'+url('privacy')+'">'+t.privacy+'</a></p></div><button type="button" class="button privacy-notice-dismiss" data-dismiss-privacy>'+(de?'Verstanden':'Got it')+'</button></aside>';
const footer='<footer class="footer"><div class="wrap"><div class="footer-top"><div><b>CLOUDS SKY</b><br><small>WE DO. · Est. 2010</small></div><div>'+['enterprise','managed-services','products','company','work','method','insights','contact','imprint','privacy'].map(n=>'<a href="'+url(n)+'">'+(n==='managed-services'?t.managed:t[n])+'</a>').join('')+'</div></div><div class="footer-bottom">© 2026 Clouds Sky GmbH · Im Mediapark 4c · 50670 Köln</div></div></footer>';
if(!document.getElementById('main'))b.innerHTML='<a class="skip" href="#main">'+(de?'Zum Inhalt springen':'Skip to main content')+'</a>'+renderSiteHeader()+'<main id="main">'+html+'</main>'+footer+cookieNotice;
const notice=document.querySelector('[data-privacy-notice]');if(notice){try{if(localStorage.getItem('csg-privacy-notice-v1')==='acknowledged')notice.hidden=true;}catch(e){}const dismiss=notice.querySelector('[data-dismiss-privacy]');if(dismiss)dismiss.addEventListener('click',()=>{notice.hidden=true;try{localStorage.setItem('csg-privacy-notice-v1','acknowledged')}catch(e){}})}
const cloudStage=document.querySelector('.hero-cloud-stage');
if(cloudStage){
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
  const cloudItems=cloudStage.querySelectorAll('[data-cloud]');
  let held=null;
  function position(cloud,x,y){
    const nx=clamp(x,-230,230),ny=clamp(y,-130,130);
    cloud.dataset.x=String(nx);cloud.dataset.y=String(ny);
    cloud.style.transform='translate('+nx+'px,'+ny+'px)';
  }
  cloudItems.forEach(cloud=>{
    cloud.addEventListener('pointerdown',e=>{
      if(held || (e.pointerType==='mouse' && e.button!==0))return;
      const rect=cloudStage.getBoundingClientRect();
      held={cloud,id:e.pointerId,x:e.clientX,y:e.clientY,
        baseX:Number(cloud.dataset.x||0),baseY:Number(cloud.dataset.y||0),
        scaleX:1200/Math.max(rect.width,1),scaleY:630/Math.max(rect.height,1)};
      cloud.classList.add('is-dragging');
      cloud.setPointerCapture?.(e.pointerId);
      if(e.pointerType==='mouse')e.preventDefault();
    });
    cloud.addEventListener('pointermove',e=>{
      if(!held||held.cloud!==cloud||held.id!==e.pointerId)return;
      position(cloud,held.baseX+(e.clientX-held.x)*held.scaleX,
        held.baseY+(e.clientY-held.y)*held.scaleY);
    });
    const finish=e=>{
      if(!held||held.cloud!==cloud||held.id!==e.pointerId)return;
      cloud.classList.remove('is-dragging');
      held=null;
    };
    cloud.addEventListener('pointerup',finish);
    cloud.addEventListener('pointercancel',finish);
    cloud.addEventListener('lostpointercapture',finish);
    cloud.addEventListener('keydown',e=>{
      const arrows={ArrowLeft:[-14,0],ArrowRight:[14,0],ArrowUp:[0,-14],ArrowDown:[0,14]};
      if(arrows[e.key]){
        e.preventDefault();
        const delta=arrows[e.key];
        position(cloud,Number(cloud.dataset.x||0)+delta[0],
          Number(cloud.dataset.y||0)+delta[1]);
      }else if(e.key==='Home'){
        e.preventDefault();position(cloud,0,0);
      }
    });
  });
}
const pause=document.querySelector('[data-rail-pause]');if(pause)pause.addEventListener('click',()=>{const rail=document.querySelector('.client-rail');const paused=rail.classList.toggle('paused');pause.setAttribute('aria-pressed',String(paused));pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?(de?'Kundenlaufband fortsetzen':'Resume client strip'):(de?'Kundenlaufband pausieren':'Pause client strip'))});// Keep the fragment, selected service card and both navigation layouts in sync.
if(page==='managed-services' && typeof window!=='undefined'){
 const links=[...document.querySelectorAll('[data-service-nav-link]')];
 const cards=managedServiceIds.map(id=>document.getElementById(id)).filter(Boolean);
 const selectedCard=()=>cards.find(card=>'#'+card.id===window.location.hash);
 function syncManagedSelection({scroll=false,focus=false}={}){
   const card=selectedCard();
   cards.forEach(item=>item.classList.toggle('is-managed-target',item===card));
   links.forEach(link=>{
     const destination=new URL(link.href,window.location.href);
     const current=destination.pathname===window.location.pathname &&
       (card?destination.hash==='#'+card.id:!window.location.hash&&!destination.hash) || !!card&&destination.pathname===window.location.pathname+card.id+'/';
     if(current)link.setAttribute('aria-current',card?'location':'page');
     else link.removeAttribute('aria-current');
   });
   if(card&&scroll){
     // Cards in a desktop grid share a row; center the selected card and mark it visually.
     card.scrollIntoView({block:'center',inline:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
     if(focus)card.focus({preventScroll:true});
   }
 }
 syncManagedSelection({scroll:!!selectedCard()});
 window.addEventListener('hashchange',()=>syncManagedSelection({scroll:true}));
 document.addEventListener('click',event=>{
   const link=event.target.closest('[data-service-nav-link]');
   if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const destination=new URL(link.href,window.location.href);
   if(destination.pathname!==window.location.pathname||destination.origin!==window.location.origin)return;
   if(destination.hash&&!cards.some(card=>'#'+card.id===destination.hash))return;
   event.preventDefault();
   if(window.location.hash!==destination.hash)window.history.pushState(null,'',destination.pathname+destination.search+destination.hash);
   syncManagedSelection({scroll:!!destination.hash,focus:!!destination.hash});
   if(!destination.hash)window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
   document.querySelectorAll('[data-mega-menu][open], [data-mobile-menu][open]').forEach(menu=>menu.open=false);
 });
}
const openDelay = 120;
const closeDelay = 250;

/** @param {HTMLElement} desktop
 * @param {() => boolean} [prepareOpen]
 */
function installDesktopHover(desktop, prepareOpen = () => true) {
  const capability = matchMedia('(min-width: 1051px) and (any-hover: hover) and (any-pointer: fine)');
  const mouse = event => capability.matches && event.pointerType === 'mouse';
  const currentMenu = () => desktop.querySelector('details[data-mega-menu][open]');
  const ownsFocus = menu => {
    const focused = document.activeElement;
    return focused && menu?.contains(focused) &&
      (focused.matches(':focus-visible') || focused.closest('.mega-panel'));
  };
  let opening;
  let closing;

  const cancel = () => {
    clearTimeout(opening);
    clearTimeout(closing);
  };

  desktop.addEventListener('pointerenter', event => {
    if (mouse(event)) clearTimeout(closing);
  });
  desktop.addEventListener('pointerleave', event => {
    if (!mouse(event)) return;
    cancel();
    closing = setTimeout(() => {
      const current = currentMenu();
      if (current && !ownsFocus(current)) current.open = false;
    }, closeDelay);
  });

  for (const menu of desktop.querySelectorAll('details[data-mega-menu]')) {
    const trigger = menu.querySelector('.mega-trigger');
    trigger.addEventListener('pointerenter', event => {
      if (!mouse(event) || event.buttons) return;
      cancel();
      if (menu.open) return;
      opening = setTimeout(() => {
        if (!ownsFocus(currentMenu()) && prepareOpen()) menu.open = true;
      }, openDelay);
    });
    trigger.addEventListener('pointerleave', event => {
      if (mouse(event)) clearTimeout(opening);
    });
    menu.querySelector('.mega-panel').addEventListener('pointerenter', event => {
      if (mouse(event)) cancel();
    });
  }

  // Native summary activation owns clicks, touch and keyboard. A physical mouse
  // must enter a trigger again after dismissal to schedule another opening.
  document.addEventListener('pointerdown', cancel);
  document.addEventListener('keydown', event => {
    clearTimeout(opening);
    if (event.key !== 'Escape') return;
    cancel();
    if (event.defaultPrevented || desktop.contains(document.activeElement)) return;
    const current = currentMenu();
    if (current) {
      current.open = false;
      event.preventDefault();
    }
  });
  capability.addEventListener('change', cancel);
}

const navigation = document.querySelector('[data-site-navigation]');
if (navigation) {
  const desktop = navigation.querySelector('.desktop-nav');
  const mobile = navigation.querySelector('[data-mobile-menu]');
  const language = navigation.querySelector('[data-language-menu]');
  const desktopMenus = desktop.querySelectorAll('[data-mega-menu]');
  const mobileMenus = mobile.querySelectorAll('[data-mega-menu]');
  const closeMenus = menus => menus.forEach(menu => menu.open = false);
  const closeMobile = () => {
    mobile.open = false;
    closeMenus(mobileMenus);
  };
  const closeAll = () => {
    closeMenus(desktopMenus);
    closeMobile();
    language.open = false;
  };

  function closeOutside(target) {
    if (!desktop.contains(target)) closeMenus(desktopMenus);
    if (!mobile.contains(target)) closeMobile();
    if (!language.contains(target)) language.open = false;
  }

  document.addEventListener('pointerdown', event => closeOutside(event.target));
  document.addEventListener('focusin', event => closeOutside(event.target));
  mobile.addEventListener('toggle', () => {
    if (!mobile.open) closeMenus(mobileMenus);
  });

  navigation.addEventListener('keydown', event => {
    const target = event.target;
    if (event.key === 'Escape') {
      const open = target.closest('details[open]') ||
        (desktop.contains(target) && desktop.querySelector('details[open]'));
      if (!open) return;
      event.preventDefault();
      open.open = false;
      open.querySelector('summary').focus();
    } else if (event.key === 'ArrowDown' && target.matches('.mega-trigger')) {
      event.preventDefault();
      const menu = target.parentElement;
      menu.open = true;
      menu.querySelector('.mega-panel a').focus();
    }
  });

  navigation.addEventListener('click', event => {
    const link = event.target.closest('.mega-panel a');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!link.hash || link.origin !== location.origin || link.pathname !== location.pathname) return;
    closeAll();
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  });

  matchMedia('(max-width: 1050px)').addEventListener('change', closeAll);
  installDesktopHover(desktop, () => {
    const focused = document.activeElement;
    if (language.open && language.contains(focused) && focused.matches(':focus-visible')) return false;
    language.open = false;
    return true;
  });
}

})();