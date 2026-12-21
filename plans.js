"use strict";
const goals=["General fitness","Weight management","Build strength","Build muscle","Improve endurance","Improve flexibility","Weight gain"];
const diets=["No preference","Vegetarian","Vegan","Eggetarian","Non-vegetarian"];
const exercise={
 warm:["Warm-up","5 min","March gently, roll shoulders and move joints within a comfortable range."],
 squat:["Chair sit-to-stand","8–10 reps","Sit back toward a stable chair, keep feet planted and stand slowly."],
 push:["Wall push-up","8–10 reps","Hands on a solid wall, body straight; bend elbows and push away."],
 bridge:["Glute bridge","8–10 reps","Lie with knees bent; lift hips gently without arching your back."],
 bird:["Bird dog","6 reps each side","On hands and knees, extend opposite arm and leg only as far as you can control."],
 row:["Supported dumbbell row","8–10 reps each side","Support yourself on a stable bench; draw a light weight toward your hip without twisting."],
 press:["Seated light dumbbell press","8 reps","Use light weights, stay upright and avoid painful ranges of motion."],
 gym:["Light leg press","8–10 reps","Ask a gym trainer to set the machine; move slowly within a comfortable range."],
 walk:["Comfortable brisk walk","10 min","Choose a flat route and a pace at which you can still speak comfortably."],
 cycle:["Easy cycling","10 min","Choose low resistance and a steady pace; slow down before you feel exhausted."],
 mobility:["Gentle mobility","5 min","Try shoulder circles, ankle circles and comfortable hip movements."],
 stretch:["Easy stretching","5 min","Stretch gently, never bounce or force the range."],
 balance:["Supported balance","5 reps each side","Stand near a stable support and shift your weight slowly."],
 cool:["Cool-down","5 min","Slow your movement, breathe comfortably and gently stretch if you wish."]
};
function item(k,sets=1){const [name,dose,form]=exercise[k];return {name,dose,sets,form,rest:sets>1?60:0};}
function plan(p, recent=[]){
 if(!p?.completed) return null;
 const restricted=p.limitations!=="No" || p.age<18;
 if(restricted){
   return {restricted:true,goal:p.goal,reason:p.age<18?"This is a youth profile. A trusted adult and qualified instructor should guide age-appropriate activity; no weight-focused or calorie-targeted plan is generated.":"You indicated a health concern or uncertainty. Ask a qualified healthcare professional or trainer about suitable activities before following a structured plan.",week:[],meals:[],nutritionNote:"Regular varied meals and comfortable hydration; discuss personal dietary needs with a qualified professional.",tip:"Rest is part of staying active."};
 }
 const level=p.experience==="Beginner"||p.activity_level==="Sedentary"?1:2;
 const last=recent[0];
 const easy=last&&["Too hard","Pain / discomfort"].includes(last.effort);
 if(last?.effort==="Pain / discomfort")return {restricted:true,goal:p.goal,reason:"Your latest check-in reported pain or discomfort. Pause the structured plan and seek qualified guidance before restarting.",week:[],meals:[],nutritionNote:"Keep your usual balanced meals.",tip:"Do not train through pain."};
 const sets=easy?1:level;
 const strength=[item("squat",sets),item("push",sets),item("bridge",sets),item("bird",sets)];
 if(p.location==="Gym" && p.equipment!=="Bodyweight only"){strength[0]=item("gym",sets);strength[2]=item("row",sets);}
 else if(p.equipment==="Dumbbells"){strength[2]=item("row",sets);}
 const cardio=[item("walk"),item("mobility")];
 const mobility=[item("mobility"),item("balance"),item("stretch")];
 const endurance=p.location==="Gym"&&p.equipment!=="Bodyweight only"?[item("cycle"),item("walk")]:[item("walk"),item("mobility")];
 const templates={
 "General fitness":[["Full body",strength],["Easy cardio",cardio],["Mobility & balance",mobility],["Full body",strength],["Easy cardio",cardio]],
 "Weight management":[["Comfortable cardio",cardio],["Full-body strength",strength],["Mobility",mobility],["Easy cardio",cardio],["Full-body strength",strength]],
 "Build strength":[["Full-body strength",strength],["Mobility & balance",mobility],["Full-body strength",strength],["Easy cardio",cardio],["Full-body strength",strength]],
 "Build muscle":[["Full-body resistance",strength],["Mobility & balance",mobility],["Full-body resistance",strength],["Easy cardio",cardio],["Full-body resistance",strength]],
 "Improve endurance":[["Easy endurance",endurance],["Full-body basics",strength],["Easy endurance",endurance],["Mobility",mobility],["Easy endurance",endurance]],
 "Improve flexibility":[["Mobility & balance",mobility],["Easy walk",cardio],["Gentle mobility",mobility],["Full-body basics",strength],["Mobility & balance",mobility]],
 "Weight gain":[["Full-body strength",strength],["Mobility & recovery",mobility],["Full-body strength",strength],["Easy walk",cardio],["Full-body strength",strength]]
 };
 const daySlots={2:[0,3],3:[0,2,4],4:[0,1,3,5],5:[0,1,2,4,5]}[p.days]||[0,2,4];
 const available=Math.min(p.minutes, easy?20:(level===1?30:45));
 const week=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map((day,i)=>{
   const ix=daySlots.indexOf(i);
   if(ix<0)return {day,title:"Rest & recovery",minutes:0,exercises:[]};
   const t=templates[p.goal]||templates["General fitness"];
   // Alternate strength and recovery/cardio. Do not compensate for missed days.
   const [title,all]=t[ix%t.length];
   const main=all.slice(0,available<=20?2:4).map(e=>available<=20?{...e,sets:1,dose:e.dose==="10 min"?"5 min":e.dose==="5 min"?"3 min":e.dose,rest:0}:e);
   const warm=item("warm"),cool=item("cool");if(available<=20){warm.dose="3 min";cool.dose="3 min";}
   return {day,title,minutes:available,exercises:[warm,...main,cool]};
 });
 const vegan=p.diet_preference==="Vegan";
 const vegetarian=vegan||p.diet_preference==="Vegetarian";
 const eggs=!vegetarian;
 let meals=[
  {type:"Breakfast",idea:vegan?"Idli with sambar and fruit":"Idli, sambar, fruit and plain curd"},
  {type:"Lunch",idea:vegan?"Rice or millet, dal, cooked vegetables and chickpeas":"Rice or millet, dal, vegetables and curd"},
  {type:"Snack",idea:"Fruit and roasted chana, if tolerated"},
  {type:"Dinner",idea:vegan?"Chapati, tofu or beans, and vegetables":vegetarian?"Chapati, paneer or beans, and vegetables":p.diet_preference==="Eggetarian"?"Chapati or rice, egg or dal, and vegetables":eggs?"Chapati or rice, egg or fish/chicken or dal, and vegetables":"Chapati, beans and vegetables"}
 ];
 if(p.allergies?.trim()){
   meals=[];
 }
 const notes={
  "Build muscle":"Include a protein-rich food with regular meals and allow recovery between resistance sessions.",
  "Build strength":"Regular meals, protein-rich foods and rest support training.",
  "Weight gain":"Choose regular satisfying meals and snacks, including protein foods, grains and varied vegetables.",
  "Weight management":"Focus on regular balanced meals, enjoyable movement and sustainable habits, not restriction or a target rate of weight change.",
  "Improve endurance":"Include grains, fruits and protein-rich foods; drink according to thirst and conditions.",
  "Improve flexibility":"A varied eating pattern and comfortable hydration support general wellbeing."
 };
 return {restricted:false,goal:p.goal,week,meals,nutritionNote:p.allergies?.trim()?"Food allergies or restrictions were entered. Specific meal ideas are paused; ask a dietitian for safe substitutions.":notes[p.goal]||"Choose varied, regular meals with grains, protein foods and vegetables.",tip:easy?"Your recent session felt hard. Choose easier movement or a rest day; do not increase intensity.":"Move comfortably and gradually. Take extra rest whenever needed.",trainingNote:"Illustrative routine for a generally healthy adult. Stop for pain, dizziness or unusual symptoms. A trainer can check your form. Time is an estimate; do not rush sets."};
}
module.exports={plan,goals,diets};
