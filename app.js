const root = document.documentElement;
const theme = document.querySelector('#theme');
function labelTheme(){
  theme.title = root.classList.contains('dark') ? 'Switch to Liquid Glass' : 'Switch to Midnight Analytics';
  theme.setAttribute('aria-label',theme.title);
}
labelTheme();
theme.onclick = () => {
  const dark = root.classList.toggle('dark');
  labelTheme();
  try { localStorage.setItem('appearance',dark?'dark':'light'); } catch {}
};
const menu = document.querySelector('#menu');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',open);
  document.querySelector('nav').classList.toggle('open',open);
}
document.addEventListener('click',e=>toggleMenu(menu.contains(e.target)&&menu.getAttribute('aria-expanded')==='false'));
document.addEventListener('keydown',e=>{if(e.key==='Escape') toggleMenu(false)});

const stories = [
  ['How much demand should the team plan for?',
   'I automated a sales forecasting workflow with ARIMA and Prophet. ARIMA uses relationships between past observations, while Prophet models trends and recurring seasonal patterns.',
   'The forecasts give the planning team a way to compare expected demand with recent sales before deciding how much capacity to set aside.'],
  ['Which customers should Spillmate reach out to first?',
   'I used Pandas and NumPy to turn transaction histories and patterns of customer activity into features for a classification model in Scikit-learn.',
   'The model flags customers at risk of leaving so the retention team can prioritise outreach. A high score is a reason to check in with a customer, not a prediction that they will definitely leave.'],
  ['How is customer feedback changing over time?',
   'I split comments into tokens and used TF-IDF to weight terms that distinguished one comment from another. A Naive Bayes classifier grouped the feedback into positive, neutral and negative responses.',
   'I brought the results into Power BI so teams could track changes in sentiment and see when a shift in feedback warranted a closer look.']
];
const modal = document.querySelector('dialog');
document.querySelectorAll('.cards button').forEach((card,i)=>{
  card.onclick=()=>{
    const [question,method,use]=stories[i];
    modal.querySelector('small').textContent=card.lastChild.textContent;
    modal.querySelector('h2').textContent=card.querySelector('strong').textContent.replace(' ↗','');
    modal.querySelector('h3').textContent=question;
    modal.querySelector('p').textContent=method;
    modal.querySelector('p:last-child').textContent=use;
    modal.showModal();
  };
});
const charts = document.querySelectorAll('.chart');
const curve = 'M0 114 C30 108 39 57 73 76 S120 108 157 65 S208 90 241 48 S275 42 320 6';
charts[0].innerHTML = '<svg viewBox="0 0 320 135" preserveAspectRatio="none"><defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".5"/><stop offset="1" stop-color="currentColor" stop-opacity=".02"/></linearGradient></defs><path d="'+curve+' V135 H0Z" fill="url(#fill)"/><path d="'+curve+'" stroke="currentColor" stroke-width="3" fill="none"/></svg>';
for(const height of [28,43,36,61,52,81,68,95]){
  const bar=document.createElement('em');
  bar.style.height=height+'%';
  charts[1].append(bar);
}

// Fictional examples only. No customer data or database connection.
const examples = [
  [82, 'Repeated cancellations and unanswered calls.', 'Call first to confirm the time slot.'],
  [54, 'A previous reschedule and an unverified address.', 'Confirm the address and preferred time.'],
  [18, 'Recent visits completed and address verified.', 'Send the usual appointment reminder.']
];
const bands = document.querySelectorAll('.bands button');
bands.forEach((button,index)=>{
  button.onclick=()=>{
    const [score,reason,action]=examples[index];
    bands.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    document.querySelector('#score').textContent=score;
    document.querySelector('.track div').style.width=score+'%';
    document.querySelector('#reason').textContent=reason;
    document.querySelector('#action').textContent=action;
  };
});
