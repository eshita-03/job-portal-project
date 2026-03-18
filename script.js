const apiKey="cbe96946d0msh9ae27bd6972ed47p1c536djsn3c8efc85b0dd";

async function fetchJobs(query="developer",location=""){
 try{
  let url=`https://jsearch.p.rapidapi.com/search?query=${query}%20jobs%20in%20${location}&num_pages=1`;

  const res=await fetch(url,{
   method:"GET",
   headers:{
    "X-RapidAPI-Key":apiKey,
    "X-RapidAPI-Host":"jsearch.p.rapidapi.com"
   }
  });

  const data=await res.json();
  displayJobs(data.data||[]);
  showApplied();
  showSaved();

 }catch{
  document.getElementById("jobs").innerHTML="Error loading jobs";
 }
}

function displayJobs(jobs){
 let applied=JSON.parse(localStorage.getItem("applied"))||[];
 let saved=JSON.parse(localStorage.getItem("saved"))||[];

 const div=document.getElementById("jobs");
 div.innerHTML="";

 jobs.forEach(job=>{
  const isApplied=applied.includes(job.job_id);
  const isSaved=saved.includes(job.job_id);

  div.innerHTML+=`
  <div class="job">
   <h3>${job.job_title}</h3>
   <p>${job.employer_name}</p>
   <p>${job.job_city}, ${job.job_country}</p>

   <button class="apply" onclick="applyJob('${job.job_id}','${job.job_apply_link}')">
    ${isApplied?"Applied":"Apply"}
   </button>

   <button class="save" onclick="saveJob('${job.job_id}')">
    ${isSaved?"Saved":"Save"}
   </button>

  </div>`;
 });
}

function applyJob(id,link){
 let data=JSON.parse(localStorage.getItem("applied"))||[];
 if(!data.includes(id)){
  data.push(id);
  localStorage.setItem("applied",JSON.stringify(data));
 }
 window.open(link,"_blank"); // 🔥 opens real job link
 fetchJobs();
}

function saveJob(id){
 let data=JSON.parse(localStorage.getItem("saved"))||[];
 if(!data.includes(id)){
  data.push(id);
  localStorage.setItem("saved",JSON.stringify(data));
 }
 fetchJobs();
}

function showApplied(){
 let data=JSON.parse(localStorage.getItem("applied"))||[];
 let div=document.getElementById("applied");
 div.innerHTML="";
 data.forEach(id=>{
  div.innerHTML+=`<div class="job">Applied ID: ${id}</div>`;
 });
}

function showSaved(){
 let data=JSON.parse(localStorage.getItem("saved"))||[];
 let div=document.getElementById("saved");
 div.innerHTML="";
 data.forEach(id=>{
  div.innerHTML+=`<div class="job">Saved ID: ${id}</div>`;
 });
}

function searchJobs(){
 let role=document.getElementById("role").value;
 let location=document.getElementById("location").value;
 fetchJobs(role,location);
}

fetchJobs();
