export function shuffled(items, random = Math.random) {
  const next = [...items];
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

export function hasPositionDependentOptions(question) {
  const text = [question.prompt, ...question.options.map(option => option.text)].join("\n");
  return /вышеперечислен|вышеуказан|перечисленн(?:ое|ые|ых|ого)|все\s+(?:варианты|ответы)|(?:предыдущ|следующ|перв(?:ый|ые|ых)|последн)\w*\s+(?:вариант|ответ)|(?:вариант|ответ|пункт)\S*\s*(?:№\s*)?[0-9а-яa-z](?=[\s,.;:)\/]|$)|(?:^|[\s(])(?:\d+|[а-яa-z])\s*(?:,|и|или|\+|\/|&)\s*(?:\d+|[а-яa-z])(?=[\s,.;:)]|$)|all of the above|none of the above|both [a-z] and [a-z]/iu.test(text);
}

export function prepareAttempt(questions, shuffleAnswers, random = Math.random) {
  return questions.map(question => {
    if (!shuffleAnswers || !["single_choice","multiple_choice","true_false"].includes(question.type) || question.options.length < 2 || hasPositionDependentOptions(question)) {
      return { ...question, answerOptionsShuffled: false, options: [...question.options] };
    }
    return { ...question, answerOptionsShuffled: true, options: shuffled(question.options, random) };
  });
}

export function displayOptionLabel(question, option) {
  if (!question.answerOptionsShuffled) return option.label;
  const index = question.options.findIndex(item => item.id === option.id);
  return "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ"[index] ?? String(index + 1);
}

export function feedbackOptionLabel(question, option) {
  const label = displayOptionLabel(question, option);
  return question.answerOptionsShuffled ? `${label} (в источнике: ${option.label})` : label;
}
