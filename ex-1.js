//Sol1
{
  let isOver18;
  let hasCriminalBlacklist;

  let isAllow;

  // Start coding here
  isOver18 = 18;
  hasCriminalBlacklist = false;
  isAllow = isOver18 > 18 && !hasCriminalBlacklist;

  console.log(isAllow);
}
//sol2 : ว่างครับ ทำเล่นฆ่าเวลา
{
    function Person(isOver18,hasCriminalBlacklist){
        this.isOver18=isOver18;
        this.hasCriminalBlacklist=hasCriminalBlacklist;
        this.isAllow=() => {
            return (isOver18 > 18 && !hasCriminalBlacklist);
        }
    }
    const James = new Person(18,false);
    console.log(James.isAllow());
}