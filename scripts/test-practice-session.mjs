import test from "node:test";
import assert from "node:assert/strict";
import { prepareAttempt, displayOptionLabel, feedbackOptionLabel } from "../src/lib/practice-session.mjs";
import { EMPTY_QUESTION_DRAFT, isDraftCorrect, toStoredAnswer } from "../src/lib/question-evaluator.ts";

const question = { id:"q1", revisionId:"r1", subjectId:"general-surgery", topicId:"wounds", subject:"Общая хирургия", topic:"Раны", type:"multiple_choice", prompt:"Укажите признаки:", explanation:"Ключ PDF: 1, 3.", sourceKey:["1","3"], options:[{id:"a",label:"1",text:"Отёк",correct:true},{id:"b",label:"2",text:"Гиперемия",correct:false},{id:"c",label:"3",text:"Боль",correct:true}] };
const correctDraft = { ...EMPTY_QUESTION_DRAFT, selectedOptionIds:["a","c"] };
test("shuffle changes positions but not the PDF key, answer IDs or scoring", () => {
  const before=JSON.stringify(question);
  const [q]=prepareAttempt([question],true,()=>0);
  assert.deepEqual(q.options.map(o=>o.id),["b","c","a"]);
  assert.deepEqual(q.sourceKey,["1","3"]);
  assert.equal(displayOptionLabel(q,q.options[0]),"А");
  assert.equal(feedbackOptionLabel(q,q.options[0]),"А (в источнике: 2)");
  assert.equal(isDraftCorrect(q,correctDraft),true);
  assert.equal(isDraftCorrect(q,{...correctDraft,selectedOptionIds:["b"]}),false);
  assert.deepEqual(toStoredAnswer(q,correctDraft,true,"2026-12-02T00:00:00Z","exam").selectedOptionIds,["a","c"]);
  assert.equal(JSON.stringify(question),before);
});
test("repeat uses exactly the same questions in the same order, creates fresh option orders", () => {
  const second={...question,id:"q2"};
  const selection=[second,question];
  const a=prepareAttempt(selection,true,()=>0);
  const b=prepareAttempt(selection,true,()=>0.99);
  assert.deepEqual(a.map(q=>q.id),["q2","q1"]);
  assert.deepEqual(b.map(q=>q.id),["q2","q1"]);
  assert.notDeepEqual(a[0].options.map(o=>o.id),b[0].options.map(o=>o.id));
});
test("disabled shuffle preserves exact labels and order",()=>{
  const [q]=prepareAttempt([question],false);
  assert.deepEqual(q.options,question.options);
  assert.equal(displayOptionLabel(q,q.options[0]),"1");
});
test("position-dependent options and non-choice tasks stay in source order",()=>{
  for(const text of ["Все вышеперечисленное","1 и 2","Ответы А и Б","All of the above"]){
    const original={...question,options:[...question.options,{id:"d",label:"4",text,correct:false}]};
    const [q]=prepareAttempt([original],true,()=>0);
    assert.deepEqual(q.options,original.options);
    assert.equal(q.answerOptionsShuffled,false);
  }
  const task={...question,type:"matching",options:[],matchingPairs:[{id:"m",left:"А",right:"Б"}]};
  assert.equal(prepareAttempt([task],true)[0].answerOptionsShuffled,false);
});
test("single-choice and true/false retain scoring",()=>{
  for(const type of ["single_choice","true_false"]){
    const original={...question,type,options:question.options.slice(0,2)};
    const [q]=prepareAttempt([original],true,()=>0);
    assert.equal(isDraftCorrect(q,{...EMPTY_QUESTION_DRAFT,selectedOptionIds:["a"]}),true);
    assert.equal(isDraftCorrect(q,{...EMPTY_QUESTION_DRAFT,selectedOptionIds:["b"]}),false);
  }
});
