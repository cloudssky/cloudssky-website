import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { autonomyInsightRoute, openKubesOriginals } from './insight-canonicals.mjs';

const meta = {
  de:{
    'managed-services/managed-sovereign-cloud':["Managed Sovereign Cloud | Clouds Sky","Private und hybride Cloud-Architekturen und vereinbarte Betriebsleistungen mit klarer Kontrolle über Infrastruktur, Daten und Verantwortlichkeiten."],
    'managed-services/security-resilience':["Security & Resilience | Clouds Sky","Technisches Security- und Recovery-Engineering für Enterprise-Plattformen auf Basis vereinbarter Schutzziele."],
    'managed-services/observability-sre':["Observability & SRE | Clouds Sky","Observability Engineering und individuell vereinbarte Reliability Services für verteilte Plattformen und Anwendungen."],
    'managed-services/applications-integration':["Applications & Integration | Clouds Sky","Engineering und vereinbarter Betrieb ausgewählter Enterprise-Anwendungen, Messaging- und Integrationsplattformen."],
    'managed-services/ai-infrastructure':["AI Infrastructure | Clouds Sky","Engineering und Evaluation für private KI, GPU-Plattformen und MLOps nach Enterprise-Anforderungen."],
    'managed-services/managed-kubernetes':['Managed Kubernetes Services | Clouds Sky','Kubernetes Engineering, Lifecycle, Support und individuell vereinbarter Enterprise-Betrieb.'],
    'managed-services':['Enterprise Managed Services | Clouds Sky','Individuell vereinbarte Managed Services für Kubernetes, souveräne Cloud, Security und IT-Betrieb.'],
    home:["Clouds Sky | Engineering & Managed Services","Unabhängiges Engineering und individuell vereinbarte Managed Services. Wir prüfen den KI-Einsatz im Infrastrukturbetrieb und planen Plattformen für KI-Workloads."],
    products:['Products & Platforms | Clouds Sky','Entdecken Sie das offene Kubernetes-Framework OpenKubes und den Early Access für die anbieterunabhängige Kubernetes-Vision von Kubernautic.'],
    enterprise:['Enterprise Engineering | Clouds Sky','Software Engineering, Event-Driven Integration, Cloud Engineering und Data & AI. Von vSphere und OpenStack bis AWS und GCP.'],
    company:['Company & Engineering DNA | Clouds Sky','Clouds Sky GmbH: unabhängig im Engineering seit 2010. Unsere Menschen, Architekturprinzipien und langfristige Verantwortung.'],
    work:['Selected Work | Clouds Sky','Branchenübergreifende Erfahrung in Software Engineering, Kubernetes-Plattformen, Systemintegration und Cloud-Modernisierung.'],

    method:['Engineering Method | Clouds Sky','Von Requirements zu Contracts, ADRs und Engineering Evidence: nachvollziehbare Architekturentscheidungen in der Praxis.'],
    insights:['Insights & Research | Clouds Sky','Fachliche Perspektiven auf Event-Driven Architecture, Softwarearchitektur, AI Engineering und Quantum Research.'],
    [autonomyInsightRoute]:['Autonomie braucht Nachweise. | Clouds Sky','Was OpenKubes für L1–L3 demonstriert hat und welche Nachweise eine Betriebsmaßnahme für den Produktionseinsatz braucht.'],
    'architecture-decisions':['Architecture Decisions in Practice | Clouds Sky','ADRs, Architecture Contracts und überprüfbare Engineering-Ergebnisse für langlebige Systeme.'],
    'event-driven-architecture':['Event-Driven Architecture | Clouds Sky','Event Contracts, Delivery Semantics, Idempotenz und resilienter Betrieb von Messaging-Systemen.'],
    contact:['Projekt besprechen | Clouds Sky','Sprechen Sie mit Clouds Sky über Software Engineering, Systems Integration, Cloud und Data Engineering.'],
    imprint:['Impressum | Clouds Sky','Anbieterinformationen und Kontaktdaten der Clouds Sky GmbH.'],
    privacy:['Datenschutz | Clouds Sky','Informationen zum Datenschutz auf der Website der Clouds Sky GmbH.']
  },
  en:{
    'managed-services/managed-sovereign-cloud':["Managed Sovereign Cloud | Clouds Sky","Private and hybrid cloud engineering and agreed operations, with explicit control over infrastructure, data and responsibilities."],
    'managed-services/security-resilience':["Security & Resilience | Clouds Sky","Technical security and recovery engineering for enterprise platforms, aligned with agreed protection objectives."],
    'managed-services/observability-sre':["Observability & SRE | Clouds Sky","Observability engineering and individually agreed reliability services for distributed platforms and applications."],
    'managed-services/applications-integration':["Applications & Integration | Clouds Sky","Engineering and agreed operations for selected enterprise applications, messaging and integration platforms."],
    'managed-services/ai-infrastructure':["AI Infrastructure | Clouds Sky","Engineering and evaluation for private AI, GPU-enabled platforms and MLOps, tailored to enterprise requirements."],
    'managed-services/managed-kubernetes':['Managed Kubernetes Services | Clouds Sky','Enterprise Kubernetes engineering, lifecycle management, support and individually scoped operations.'],
    'managed-services':['Enterprise Managed Services | Clouds Sky','Individually scoped managed services for Kubernetes, sovereign cloud, security and IT operations.'],
    home:["Clouds Sky | Engineering & Managed Services","Independent engineering and individually scoped managed services. We assess AI for infrastructure operations and design platforms for AI workloads."],
    products:['Products & Platforms | Clouds Sky','Explore OpenKubes, the open-source Kubernetes framework, and Early Access for Kubernautic’s provider-independent Kubernetes vision.'],
    enterprise:['Enterprise Engineering | Clouds Sky','Software engineering, event-driven integration, cloud engineering, and data and AI from OpenStack to public cloud.'],
    company:['Company & Engineering DNA | Clouds Sky','Meet the people and engineering principles behind Clouds Sky, an independent software and systems engineering company.'],
    work:['Selected Work | Clouds Sky','Cross-industry experience in software engineering, cloud platforms, Kubernetes and enterprise systems integration.'],

    method:['Engineering Method | Clouds Sky','Engineering from requirements and contracts to architecture decisions, implementation and evidence.'],
    insights:['Insights & Research | Clouds Sky','Engineering perspectives on event-driven architecture, software design, AI engineering and quantum research.'],
    [autonomyInsightRoute]:['Autonomy needs evidence. | Clouds Sky','What OpenKubes demonstrated for L1–L3 and what it takes to qualify a specific operational action for production.'],
    'architecture-decisions':['Architecture Decisions in Practice | Clouds Sky','Architecture Decision Records, explicit contracts and engineering evidence for durable software systems.'],
    'event-driven-architecture':['Event-Driven Architecture | Clouds Sky','Event contracts, delivery semantics, idempotency and resilient messaging operations.'],
    contact:['Discuss a Project | Clouds Sky','Connect with Clouds Sky for software architecture, systems integration, cloud and data engineering.'],
    imprint:['Imprint | Clouds Sky','Corporate contact and provider details for Clouds Sky GmbH.'],
    privacy:['Privacy | Clouds Sky','Privacy information for the Clouds Sky GmbH website.']
  }
};
const escapeHtml = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');

const source = fs.readFileSync('assets/site.js', 'utf8');
const pages = ['home','enterprise','managed-services','managed-services/managed-kubernetes','managed-services/managed-sovereign-cloud','managed-services/security-resilience','managed-services/observability-sre','managed-services/applications-integration','managed-services/ai-infrastructure','products','company','work','method','insights',autonomyInsightRoute,'architecture-decisions','event-driven-architecture','contact','imprint','privacy'];
let written = 0;
for (const lang of ['de','en']) {
  for (const page of pages) {
    const file = path.join(lang, page === 'home' ? '' : page, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    const root = '../'.repeat(page === 'home' ? 1 : page.split('/').length + 1);
    let output = '';
    const body = {
      dataset: {lang, page, root},
      set innerHTML(value) { output = value; },
      get innerHTML() { return output; }
    };
    const document = {
      body,
      getElementById() { return null; },
      querySelector() { return null; },
      addEventListener() {}
    };
    vm.runInNewContext(source, { document, location: {href:''}, console }, {filename:'assets/site.js',timeout:3000});
    if (!output.includes('<main id="main">') || !output.includes('</footer>')) {
      throw new Error('Invalid rendered page: ' + file);
    }
    if (page === 'home' && !output.includes('Engineering what matters.')) {
      throw new Error('Home content missing: ' + file);
    }
    const marker = '<script src="' + root + 'assets/site.js" defer></script>';
    if (!html.includes(marker)) throw new Error('Render marker missing: ' + file);
    const [title,description]=meta[lang][page];
    const originals = page === autonomyInsightRoute ? openKubesOriginals : undefined;
    const canonical=originals?.[lang] ?? 'https://cloudssky.com/'+lang+'/'+(page==='home'?'':page+'/');
    let documentHtml=html.replace(marker, output + marker);
    documentHtml=documentHtml.replace(/<title>[^<]*<\/title>/,'<title>'+escapeHtml(title)+'</title>');
    documentHtml=documentHtml.replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="'+escapeHtml(description)+'">');
    // Normalize social tags rather than appending duplicates to existing homepage metadata.
    const social=[['property','og:type',originals ? 'article' : 'website'],['property','og:site_name','Clouds Sky'],['property','og:locale',lang==='de'?'de_DE':'en_US'],['property','og:title',title],['property','og:description',description],['property','og:url',canonical],['property','og:image','https://cloudssky.com/og-image.png'],['property','og:image:alt','Clouds Sky — WE DO.'],['name','twitter:card','summary_large_image'],['name','twitter:title',title],['name','twitter:description',description],['name','twitter:image','https://cloudssky.com/og-image.png']];
    for(const [attr,key,value] of social){
      const tag='<meta '+attr+'="'+key+'" content="'+escapeHtml(value)+'">';
      const existing=new RegExp('<meta '+attr+'="'+key+'"[^>]*>','g');
      documentHtml=documentHtml.replace(existing,'').replace('</head>',tag+'</head>');
    }
    const route=page==='home'?'':page+'/';
    documentHtml=documentHtml.replace(/<link rel="alternate" hreflang="(?:de|en)"[^>]*>/g,'');
    for(const locale of ['de','en']){
      const alternate = originals?.[locale] ?? 'https://cloudssky.com/'+locale+'/'+route;
      documentHtml=documentHtml.replace('</head>','<link rel="alternate" hreflang="'+locale+'" href="'+alternate+'"></head>');
    }
    fs.writeFileSync(file, documentHtml);
    written++;
  }
}
console.log('Pre-rendered ' + written + ' localized pages to static HTML');
