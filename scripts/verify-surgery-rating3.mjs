import { readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const sourceHashes = {
  "wounds": "91b152a4 263d9b6a 5dfc9539 02d0e3a6 1fc19964 d4b738d8 d1c025e9 bdb64177 2f0e828b 01fe7c67 95f2dd7a 8ff8b320 7164894b 7164894b 52beb9dc 404ea036 5b43c30a 282bf936 26388d01 339d4e42 6e04e5ec ad584def fb02da60 d723dc52 aed295ff a7d17bd8 fa51f3c0 b7861505",
  "wound-treatment": "93c29f36 8aa878de 04f7cdd5 55a1b22c 621a8b17 2b199d87 f1220c33 15735dd9 9ec5c90b a3f30997 d92cca47 79ef47e7 f9e24bd4 e205823d 8818f50a 0ee82f5e debf71c7 58b8e35c e31935d4 081b5040 5212de2b bd68ee54 4492348c 0d999788",
  "burns": "82c4d658 464f82a0 2315b612 547832fb 6b21584b f83db9ce bb3c533a c4d36c85 ee58e429 df435a96 d0aa731f 3343046d b6b26e53 09fe855a 21152cbe 8de3f3a5 5c087775 96490cec 03ad49fc 6c0a1884 2d68205d 817dab48 727b717e 0f3ea870 a23ecb56 afdc34f5 996e5c37 e5e34f36 ad7f6531 7dffa14b 14ce75f3 c68b8c0c a0e7547c afb68f64",
  "electrical-cold-injury": "6fb9bf8d 8dd1b917 5ba75f4e e603aaa5 f0d35eb9 32301ec8 cec46a6a 2fd9523d bfe4af8b 3df7b41e b9b32a16 8cb2c465 f8acb082 7f38ada9 9faec99b 6ec5d30d 33ab01cc 5cb16eb1 2801374a dfc5661b 084688a4 64b154c5 b0c40dff 4a451c3e 4afc3101 406bf81c fb4c5fc9 2ee0c36f 9f602074 220ed01d ab016a6b 55bfcdbb dba830c2 df8cac35 171778b6 dd239b93 52022ba5 42cc85a2 67b12995 2dc8bb50 7e2f4961 b9b9b06a bb9d52ff ba65b9a0 7400d5b2"
};
const sourceKeys = {
  "wounds": "4 2.3.5 1.3.5 1.3.4.6 1.5.6 1.3.4 1.3.5 2.3 2.3.4.6.7 1.4.6 2.4.5 2.5.6 1 2 2 1 2 2 1.3.4.5 2.3.4.5 1.3.4 1 3.4 5 3 1.3 2.3.6.7.8 4",
  "wound-treatment": "3 1 1 1 1.5.6 3 4 4 1 3 2 1 4.5 5 2.3 1 2 2 1 2 3 1.2 2 3",
  "burns": "1.2.3.4 3 3 1.3 1.3 2.4 4.5 1.5 3.4 4 1.2.3 2.5 2.4.6.7 1.5 2.3 3.4.5.6 2 1 2 1.2.3.4 4.5 3.4 1.2.4.5.6 1.2.3.5.6 2.4.5 2.4.6.7 2.3 2 1 2.4 1.2 2 1.3.5 2.3",
  "electrical-cold-injury": "1.2.3.5 1 2 3 4 1.2 1.3.4 2 2.3 2.3.5 2.3.5.8 2.4.5 1 2.4 1.4 2.3 3 1.2 3.4 6 1.4 3.5 2 1.2 1.3.4.6 1.2.3.4 1.2 2 3.5.6.7 1.2.4.5.7.8 4 3 1.2.3 2.4.6 1.4.7.11.12 2.5.8.11.13 3.6.9.10.14 2.3.5.6.7 1 1 1.2.4.5 2 1 1.2 2"
};
const figures = {
  "wounds-001": {
    "sha": "63d6af01a413d32b7a5ea196cef8060b91f5b9f0",
    "page": 1
  },
  "wounds-013": {
    "sha": "abed8e3c85f2a5664aaf4106a55c2ec14418cac3",
    "page": 2
  },
  "wounds-014": {
    "sha": "894157c8b27a6848b31234f69cdb1a917d28d704",
    "page": 3
  },
  "wound-treatment-024": {
    "sha": "19a5775c8109a4a9b4e40ade3314a0cd3286bcaf",
    "page": 7
  }
};
const expectedClinical = {
  "general-surgery.wounds.009": "2.3.4.6.7",
  "general-surgery.wounds.015": "2",
  "general-surgery.wounds.018": "2",
  "general-surgery.wounds.023": "3.4",
  "general-surgery.wound-treatment.001": "3",
  "general-surgery.wound-treatment.003": "1",
  "general-surgery.wound-treatment.004": "1",
  "general-surgery.wound-treatment.005": "1.2.3.5",
  "general-surgery.wound-treatment.016": "1",
  "general-surgery.wound-treatment.023": "2",
  "general-surgery.burns.002": "3",
  "general-surgery.burns.005": "1.3",
  "general-surgery.burns.006": "2.4",
  "general-surgery.burns.007": "4.5",
  "general-surgery.burns.008": "1.3.4.5",
  "general-surgery.burns.009": "2.3.4",
  "general-surgery.burns.010": "4",
  "general-surgery.burns.012": "3.5",
  "general-surgery.burns.014": "1.5",
  "general-surgery.burns.015": "2.3",
  "general-surgery.burns.019": "2",
  "general-surgery.burns.020": "1.2.3.4",
  "general-surgery.burns.021": "4.5",
  "general-surgery.burns.022": "3.4",
  "general-surgery.burns.023": "1.2.4.5.6",
  "general-surgery.burns.024": "1.2.3.5.6",
  "general-surgery.burns.026": "2.4.5.6.7",
  "general-surgery.burns.031": "1.2",
  "general-surgery.burns.032": "2",
  "general-surgery.burns.033": "1.5",
  "general-surgery.burns.034": "3",
  "general-surgery.electrical-cold-injury.008": "2",
  "general-surgery.electrical-cold-injury.010": "1.2.3.5",
  "general-surgery.electrical-cold-injury.011": "5.7",
  "general-surgery.electrical-cold-injury.012": "2.4.5",
  "general-surgery.electrical-cold-injury.021": "1.4",
  "general-surgery.electrical-cold-injury.029": "3.6",
  "general-surgery.electrical-cold-injury.030": "1.2.4.5.7.8",
  "general-surgery.electrical-cold-injury.031": "4",
  "general-surgery.electrical-cold-injury.034": "2.4.6",
  "general-surgery.electrical-cold-injury.035": "1.4.7.11.12",
  "general-surgery.electrical-cold-injury.036": "2.5.8.11.13",
  "general-surgery.electrical-cold-injury.037": "3.6.9.10.14",
  "general-surgery.electrical-cold-injury.038": "5.6",
  "general-surgery.electrical-cold-injury.039": "1",
  "general-surgery.electrical-cold-injury.040": "1",
  "general-surgery.electrical-cold-injury.041": "1.2.4.5"
};
const norm=s=>s.replace(/\s+/g," ").trim();
function hash(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.codePointAt(0),16777619)>>>0;return h.toString(16).padStart(8,"0")}
const manifest=JSON.parse(await readFile("public/content/manifest.json","utf8"));
let total=0, illustrated=0, corrected=0;
for(const [n,hashes] of Object.entries(sourceHashes)){
 const m=manifest.packages.find(x=>x.id==="general-surgery-"+n);
 assert.ok(m && m.version>=2,n);
 const p=JSON.parse(await readFile("public"+m.path,"utf8"));
 const hs=hashes.split(" "),ks=sourceKeys[n].split(" ");
 assert.equal(p.questions.length,hs.length,n);assert.equal(m.questionCount,hs.length,n);
 assert.equal(p.sections[0].id,["wounds","wound-treatment"].includes(n)?"wounds-infection":"thermal-injury",n);
 for(let i=0;i<hs.length;i++){
  const q=p.questions[i],num=i+1,name=n+"-"+String(num).padStart(3,"0");
  assert.equal(q.sourceQuestionNumber,num,name);assert.equal(q.id,"general-surgery."+n+"."+String(num).padStart(3,"0"),name);
  assert.equal(hash([q.prompt,...q.options.map(o=>o.text)].map(norm).join("|")),hs[i],name+" source text");
  assert.equal(q.sourceKey.join("."),ks[i],name+" PDF key");
  const actual=q.options.filter(o=>o.correct).map(o=>String(o.label)).join(".");
  assert.equal(actual,expectedClinical[q.id]??ks[i],name+" grading");
  if(actual!==ks[i]){corrected++;assert.ok(q.clinicalReview?.rationale && q.clinicalReview.references.length,name);}
  const f=figures[name];
  if(f){const pathname="public/content/images/general-surgery/rating3/"+name+".webp";
   assert.ok(q.image?.src?.endsWith("/"+pathname)&&!q.image.crop,name+" figure reference");
   const bytes=await readFile(pathname);
   assert.equal(bytes.subarray(0,4).toString(),"RIFF",name);assert.equal(bytes.subarray(8,12).toString(),"WEBP",name);
   assert.equal(createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),f.sha,name+" source image bytes");illustrated++;
  }else assert.ok(!q.image,name+" unexpected image");
  total++;
 }
}
assert.equal(total,131);assert.equal(illustrated,4);assert.equal(corrected,11);
console.log("[surgery-rating3] OK: "+total+" original questions, "+illustrated+" verified photos, "+corrected+" documented answer-key overrides");
