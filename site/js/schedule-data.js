const PIN='<svg viewBox="0 0 10 12" fill="currentColor" aria-hidden="true"><path d="M7.78454 1.33567C6.92323 0.474371 5.77809 0 4.56011 0C3.34212 0 2.19698 0.474371 1.33567 1.33567C0.474371 2.19698 0 3.34212 0 4.56011C0 7.32943 2.77173 10.5081 3.96353 11.7463C4.1211 11.91 4.33285 12 4.55995 12H4.56011C4.78721 12 4.99911 11.9097 5.15668 11.746C5.52826 11.3596 6.09459 10.7406 6.68259 9.98558C6.68364 9.98422 6.68469 9.98287 6.68575 9.98151L7.214 9.27086C7.21505 9.26951 7.2161 9.268 7.21716 9.2665C8.47984 7.48023 9.12021 5.89668 9.12021 4.56011C9.12021 3.34212 8.64584 2.19698 7.78454 1.33567ZM4.56011 5.98984C3.77179 5.98984 3.13037 5.34842 3.13037 4.56011C3.13037 3.77179 3.77179 3.13037 4.56011 3.13037C5.34842 3.13037 5.98984 3.77179 5.98984 4.56011C5.98984 5.34842 5.34842 5.98984 4.56011 5.98984Z"/></svg>';
const MEMBERS=[["John Varga","University of Michigan Medical School"],["J\u00f6rg H. W. Distler","Heinrich Heine University D\u00fcsseldorf, Faculty of Medicine"],["Shervin Assassi","McGovern Medical School, UTHealth Houston"],["Christopher Denton","University College London, Faculty of Medical Sciences / Royal Free Hospital"],["Zsuzsanna H. McMahan","McGovern Medical School, UTHealth Houston"],["Carol Feghali-Bostwick","Medical University of South Carolina, College of Medicine"],["David Abraham","University College London, Faculty of Medical Sciences"],["Marlene Rabinovitch","Stanford University School of Medicine"],["Masataka Kuwana","Nippon Medical School"],["Michael L. Whitfield","Geisel School of Medicine at Dartmouth"],["Luc Mouthon","Universit\u00e9 Paris Cit\u00e9, Faculty of Health, School of Medicine / H\u00f4pital Cochin"],["Thomas Krieg","University of Cologne, Faculty of Medicine (Emeritus)"],["Armando Gabrielli","Universit\u00e0 Politecnica delle Marche, Faculty of Medicine and Surgery"],["Andreea M. Bujor (Anda)","Boston University Chobanian & Avedisian School of Medicine"]];
const DAYS=[
 {date:"July 24",sessions:[
  {n:"",title:"Registration and Welcome",groups:[
   {talks:[
    {time:"16:00",title:"Registration"},
    {time:"18:00",title:"Welcome and introduction, thanks for sponsors",speaker:"Carol Black, Robert Lafyatis"},
    {time:"18:15",title:"Opening keynote lecture",speaker:"Speaker TBD"},
    {time:"19:00",title:"Opening reception"}]}]}]},
 {date:"July 25",sessions:[
  {n:"",title:"Registration and Welcome",groups:[
   {talks:[
    {time:"08:00",title:"Registration"},
    {time:"08:20",title:"Welcome and introduction"}]}]},
  {n:"S1",title:"Pulmonary hypertension",groups:[
   {talks:[
    {time:"08:30",title:"Introduction"},
    {time:"08:35",title:"Title TBD",speaker:"Stephen Chan"},
    {time:"09:00",title:"PAH \u2013 sotatercept",speaker:"Christophe Guignabert"},
    {time:"09:25",title:"BMPs and other soluble mediators of PAH",speaker:"Paul Yu"},
    {time:"09:50",title:"Discussion"},
    {time:"10:00",title:"Morning coffee"}]}]},
  {n:"S14",title:"Artificial intelligence and computational approaches",groups:[
   {talks:[
    {time:"10:30",title:"Introduction"},
    {time:"10:35",title:"Pharmacogenomics",speaker:"Marylyn Ritchie"},
    {time:"10:55",title:"Computational approaches to genomic analyses",speaker:"Harinder Singh"},
    {time:"11:15",title:"Discussion"},
    {time:"11:35",title:"Open slot \u2014 to be chosen from pending candidates"},
    {time:"11:55",title:"Discussion"},
    {time:"12:00",title:"Lunch"}]}]},
  {n:"S3",title:"Models of disease",groups:[
   {talks:[
    {time:"13:15",title:"Introduction"},
    {time:"13:20",title:"Blood vessels in organ development, disease and regeneration",speaker:"Mingxia Gu"},
    {time:"13:45",title:"3D-printed tissue models and therapeutic development",speaker:"Marc Ferrer"},
    {time:"14:10",title:"On-chip models combining bone marrow organoids and organoids of different organs",speaker:"Rebekka Schneider"},
    {time:"14:35",title:"Discussion"},
    {time:"14:45",title:"Afternoon tea"}]}]},
  {n:"S4",title:"Metabolism in aging and disease",groups:[
   {talks:[
    {time:"15:15",title:"Introduction"},
    {time:"15:20",title:"Metabolism of aging and fibrosis",speaker:"Eduardo Chini"},
    {time:"15:45",title:"Nerve-to-cancer transfer of mitochondria during metastasis",speaker:"Gustavo Ayala"},
    {time:"16:10",title:"Metabolism in lung fibrosis",speaker:"Rachel Chambers"},
    {time:"16:35",title:"Discussion"},
    {time:"16:45",title:"Poster viewing"},
    {time:"19:30",title:"Scleroderma film evening \u2014 Angel Applicant (Ken Myers); venue TBD"}]}]}]},
 {date:"July 26",sessions:[
  {n:"S5",title:"Fibrotic lung disease",groups:[
   {talks:[
    {time:"08:30",title:"Introduction"},
    {time:"08:35",title:"Nerve\u2013fibroblast axis in pulmonary fibrosis",speaker:"Erica Herzog"},
    {time:"08:55",title:"Novel insights into the mechanobiology of fibrosis",speaker:"Dan Tschumperlin"},
    {time:"09:15",title:"Title TBD",speaker:"Elizabeth Redente"},
    {time:"09:35",title:"Open slot \u2014 to be chosen from pending candidates"},
    {time:"09:55",title:"Discussion"},
    {time:"10:00",title:"Morning coffee"}]}]},
  {n:"S6",title:"Short abstract presentations",groups:[
   {talks:[
    {time:"10:30",title:"Introduction"},
    {time:"10:35",title:"Award abstracts \u2014 3 \u00d7 10 min; awardees TBD"},
    {time:"11:05",title:"Changeover"},
    {time:"11:10",title:"Rapid abstract presentations \u2014 15 \u00d7 2 min (each 2 min plus ~1 min changeover); presenters TBD"},
    {time:"11:55",title:"Announcement of abstract and poster prizes"},
    {time:"12:00",title:"Lunch"}]}]},
  {n:"S7",title:"Synthetic biology and novel therapeutic approaches",groups:[
   {talks:[
    {time:"13:15",title:"Introduction"},
    {time:"13:20",title:"Allogeneic cell therapy, bispecific antibodies, CAR-NK",speaker:"Katy Rezvani"},
    {time:"13:40",title:"Innovative antifibrotic antibodies",speaker:"Bas van der Woning"},
    {time:"14:00",title:"CAR-T",speaker:"TBN speaker"},
    {time:"14:20",title:"TBN speaker"},
    {time:"14:40",title:"Discussion"},
    {time:"14:45",title:"Afternoon tea"}]}]},
  {n:"S8",title:"Microbiome and GI disease",groups:[
   {talks:[
    {time:"15:15",title:"Introduction"},
    {time:"15:20",title:"Enteric nervous system and its response in inflammation",speaker:"Ramnik Xavier"},
    {time:"15:45",title:"Microbiome in RA",speaker:"Kristi Kuhn"},
    {time:"16:10",title:"Open slot"},
    {time:"16:35",title:"Discussion"},
    {time:"16:45",title:"Free time / society and consortium meetings"},
    {time:"19:00",title:"Banquet \u2014 banquet speaker TBD"}]}]}]},
 {date:"July 27",sessions:[
  {n:"S9",title:"B cell biology and autoantibodies",groups:[
   {talks:[
    {time:"08:30",title:"Introduction"},
    {time:"08:35",title:"B cells in autoimmunity",speaker:"Ignacio Sanz"},
    {time:"08:55",title:"Autoantibodies in SSc",speaker:"Joe DeRisi"},
    {time:"09:15",title:"Pathogenic Scl-70 autoantibodies",speaker:"Bent Winding Deleuran"},
    {time:"09:55",title:"Discussion"},
    {time:"10:00",title:"Morning coffee"}]}]},
  {n:"S10",title:"Scleroderma Clinical Trials Consortium (SCTC) \u2013 I",groups:[
   {talks:[
    {time:"10:30",title:"Introduction"},
    {time:"11:45",title:"Discussion"},
    {time:"12:00",title:"Lunch"}]}]},
  {n:"S11",title:"Innate immunity",groups:[
   {talks:[
    {time:"13:15",title:"Introduction"},
    {time:"13:20",title:"STING and fibrosis",speaker:"Katherine Fitzgerald"},
    {time:"13:40",title:"Title TBD",speaker:"Shannon Turley"},
    {time:"14:00",title:"TBN"},
    {time:"14:40",title:"Discussion"},
    {time:"14:45",title:"Afternoon tea"}]}]},
  {n:"S12",title:"Scleroderma Clinical Trials Consortium (SCTC) \u2013 II",groups:[
   {talks:[
    {time:"15:15",title:"Introduction"},
    {time:"15:55",title:"TBN speakers and topics to be determined"},
    {time:"16:30",title:"Discussion / SCTC business"},
    {time:"16:45",title:"Special lecture \u2014 Women's Initiative and autoimmunity",speaker:"Vicky Shanmugam"},
    {time:"17:10",title:"Poster session \u00b7 evening open (optional group outing, e.g. Red Sox \u2014 TBD)"}]}]}]},
 {date:"July 28",sessions:[
  {n:"S13",title:"Fibroblasts, tissue regeneration and cardiac fibrosis",groups:[
   {talks:[
    {time:"08:30",title:"Introduction"},
    {time:"08:35",title:"Title TBD",speaker:"Darrell Kotton"},
    {time:"08:55",title:"Therapy for cardiac fibrosis",speaker:"Hao Zhang"},
    {time:"09:15",title:"Macrophages and fibrosis in heart failure",speaker:"Kory Lavine"},
    {time:"09:55",title:"Discussion"},
    {time:"10:00",title:"Morning coffee"}]}]},
  {n:"S2",title:"Genetics",groups:[
   {talks:[
    {time:"10:30",title:"Introduction"},
    {time:"10:35",title:"Human genetics, multi-omics, autoimmune disease GWAS",speaker:"Yukinori Okada"},
    {time:"10:55",title:"Genetic and epigenetic mechanisms in lupus and Sj\u00f6gren's",speaker:"Lindsey Criswell"},
    {time:"11:55",title:"Discussion"},
    {time:"12:00",title:"Lunch"}]}]},
  {n:"S15",title:"Nervous system\u2013tissue links and emerging technologies",groups:[
   {talks:[
    {time:"13:15",title:"TBN"},
    {time:"13:20",title:"TBN"},
    {time:"13:45",title:"Discussion"},
    {time:"14:10",title:"Closing remarks"},
    {time:"14:35",title:"End of workshop"}]}]}]}
];
