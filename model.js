/* The same pure scoring functions work in the browser and in Node tests. */
const StudyModel = (() => {
  const criteria = [
    {id:'logic', label:'Решать логические задачи', hint:'Алгоритмы, модели, вычисления'},
    {id:'people', label:'Работать с людьми', hint:'Общение, обучение, совместная работа'},
    {id:'design', label:'Создавать визуальные решения', hint:'Композиция, интерфейсы, прототипы'},
    {id:'nature', label:'Изучать природные процессы', hint:'Эксперименты, наблюдения, биология'},
    {id:'business', label:'Анализировать экономику', hint:'Ресурсы, рынки, планирование'}
  ];
  const directions = [
    {name:'Прикладная информатика', profile:[5,3,3,2,3], next:'Попробуйте написать небольшую программу и описать её требования.'},
    {name:'Психология', profile:[3,5,2,3,2], next:'Изучите основы общей психологии и методы наблюдения.'},
    {name:'Дизайн', profile:[3,3,5,2,3], next:'Создайте прототип интерфейса и объясните выбор композиции.'},
    {name:'Биология', profile:[4,3,2,5,2], next:'Разберите пример биологического эксперимента и его результаты.'},
    {name:'Экономика', profile:[5,3,2,2,5], next:'Составьте простой бюджет и сравните варианты распределения ресурсов.'},
    {name:'Педагогика', profile:[3,5,3,2,2], next:'Подготовьте короткий учебный план для выбранной темы.'}
  ];
  function rank(values) {
    if (!Array.isArray(values) || values.length !== criteria.length ||
        values.some(v => !Number.isInteger(v) || v < 1 || v > 5)) {
      throw new RangeError('Нужны пять целых значений от 1 до 5');
    }
    return directions.map(d => {
      const distance = d.profile.reduce((sum, v, i) => sum + Math.abs(v-values[i]), 0);
      return {...d, score:Math.round(100 * (1-distance/(4*criteria.length)))};
    }).sort((a,b) => b.score-a.score || a.name.localeCompare(b.name,'ru'));
  }
  return {criteria, directions, rank};
})();
if (typeof module !== 'undefined' && module.exports) module.exports = StudyModel;
